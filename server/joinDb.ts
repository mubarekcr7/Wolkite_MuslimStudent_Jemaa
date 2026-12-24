import { desc, eq } from "drizzle-orm";
import { joinRequests, type InsertJoinRequest } from "../drizzle/schema";
import { getDb } from "./db";

export async function createJoinRequest(input: Omit<InsertJoinRequest, "status">) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(joinRequests).values({ ...input, status: "pending" });
  const rows = await db.select().from(joinRequests).where(eq(joinRequests.studentId, input.studentId)).orderBy(desc(joinRequests.id)).limit(1);
  return rows[0];
}

export async function listJoinRequests() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(joinRequests).orderBy(desc(joinRequests.createdAt), desc(joinRequests.id));
}

export async function updateJoinRequestStatus(id: number, status: "pending" | "approved" | "contacted" | "declined") {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(joinRequests).set({ status }).where(eq(joinRequests.id, id));
  const rows = await db.select().from(joinRequests).where(eq(joinRequests.id, id)).limit(1);
  return rows[0];
}

export async function deleteJoinRequest(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(joinRequests).where(eq(joinRequests.id, id));
  return { success: true } as const;
}
