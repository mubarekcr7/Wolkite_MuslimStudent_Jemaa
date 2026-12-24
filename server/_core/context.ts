import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { getAdminFromRequest, type AdminIdentity } from "../adminAuth";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
  adminAccount: AdminIdentity | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;
  let adminAccount: AdminIdentity | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  try {
    adminAccount = await getAdminFromRequest(opts.req);
  } catch (error) {
    console.warn("[Admin auth] Could not read admin session:", error);
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
    adminAccount,
  };
}
