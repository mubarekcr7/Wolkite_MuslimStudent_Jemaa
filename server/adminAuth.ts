import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { and, eq, gt, lt } from "drizzle-orm";
import { parse } from "cookie";
import type { Request, Response } from "express";
import { adminAccounts, adminSessions, type AdminAccount } from "../drizzle/schema";
import { ADMIN_SESSION_COOKIE } from "@shared/const";
import { getDb } from "./db";

const scrypt = promisify(scryptCallback);
const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7;

export type AdminIdentity = Pick<AdminAccount, "id" | "username" | "mustChangePassword">;

function normalizeUsername(username: string) {
  return username.trim().toLowerCase();
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
  const [, salt, storedKey] = storedHash.split("$");
  if (!salt || !storedKey) return false;
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  const expectedKey = Buffer.from(storedKey, "hex");
  return expectedKey.length === derivedKey.length && timingSafeEqual(expectedKey, derivedKey);
}

function publicAdmin(account: AdminAccount): AdminIdentity {
  return { id: account.id, username: account.username, mustChangePassword: account.mustChangePassword };
}

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function ensureDefaultAdmin() {
  const db = await getDb();
  if (!db) return;
  const existing = await db.select({ id: adminAccounts.id }).from(adminAccounts).limit(1);
  if (existing.length > 0) return;
  await db.insert(adminAccounts).values({
    username: "admin",
    passwordHash: await hashPassword("1234"),
    mustChangePassword: true,
  });
}

export async function getAdminFromRequest(req: Request) {
  const token = req.headers.cookie ? parse(req.headers.cookie)[ADMIN_SESSION_COOKIE] : undefined;
  if (!token) return null;
  const db = await getDb();
  if (!db) return null;
  const rows = await db
    .select({ account: adminAccounts })
    .from(adminSessions)
    .innerJoin(adminAccounts, eq(adminSessions.adminId, adminAccounts.id))
    .where(and(eq(adminSessions.tokenHash, hashSessionToken(token)), gt(adminSessions.expiresAt, new Date())))
    .limit(1);
  return rows[0]?.account ? publicAdmin(rows[0].account) : null;
}

export async function loginAdmin(username: string, password: string, res: Response) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const normalizedUsername = normalizeUsername(username);
  const rows = await db.select().from(adminAccounts).where(eq(adminAccounts.username, normalizedUsername)).limit(1);
  const account = rows[0];
  if (!account || !(await verifyPassword(password, account.passwordHash))) return null;

  const token = randomBytes(32).toString("hex");
  await db.delete(adminSessions).where(lt(adminSessions.expiresAt, new Date()));
  await db.insert(adminSessions).values({
    adminId: account.id,
    tokenHash: hashSessionToken(token),
    expiresAt: new Date(Date.now() + SESSION_MAX_AGE_MS),
  });
  res.cookie(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: SESSION_MAX_AGE_MS,
  });
  return publicAdmin(account);
}

export async function logoutAdmin(req: Request, res: Response) {
  const token = req.headers.cookie ? parse(req.headers.cookie)[ADMIN_SESSION_COOKIE] : undefined;
  const db = await getDb();
  if (db && token) await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashSessionToken(token)));
  res.clearCookie(ADMIN_SESSION_COOKIE, { httpOnly: true, path: "/", sameSite: "none", secure: true, maxAge: -1 });
  return { success: true } as const;
}

export async function updateAdminCredentials(adminId: number, currentPassword: string, username: string, newPassword: string) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const rows = await db.select().from(adminAccounts).where(eq(adminAccounts.id, adminId)).limit(1);
  const account = rows[0];
  if (!account || !(await verifyPassword(currentPassword, account.passwordHash))) return null;
  const normalizedUsername = normalizeUsername(username);
  const existing = await db.select({ id: adminAccounts.id }).from(adminAccounts).where(eq(adminAccounts.username, normalizedUsername)).limit(1);
  if (existing[0] && existing[0].id !== adminId) throw new Error("That username is already in use");
  await db.update(adminAccounts).set({
    username: normalizedUsername,
    passwordHash: await hashPassword(newPassword),
    mustChangePassword: false,
  }).where(eq(adminAccounts.id, adminId));
  const updated = await db.select().from(adminAccounts).where(eq(adminAccounts.id, adminId)).limit(1);
  return updated[0] ? publicAdmin(updated[0]) : null;
}
