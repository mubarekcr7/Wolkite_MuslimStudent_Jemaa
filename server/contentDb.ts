import { asc, desc, eq, lt } from "drizzle-orm";
import { getDb } from "./db";
import { InsertProgramSuggestion, InsertSiteGallery, InsertSiteNews, InsertSiteProgram, programSuggestions, siteGallery, siteNews, sitePrograms } from "../drizzle/schema";

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

async function pruneExpiredNews() {
  const db = await getDb();
  if (!db) return;
  const cutoff = new Date(Date.now() - ONE_WEEK_MS);
  await db.delete(siteNews).where(lt(siteNews.publishedAt, cutoff));
}

export async function listPublishedNews(limit = 6) {
  const db = await getDb();
  if (!db) return [];
  await pruneExpiredNews();
  return db.select().from(siteNews).where(eq(siteNews.isPublished, true)).orderBy(desc(siteNews.publishedAt)).limit(limit);
}

export async function listPublishedPrograms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(sitePrograms).where(eq(sitePrograms.isPublished, true)).orderBy(asc(sitePrograms.sortOrder), asc(sitePrograms.id));
}

export async function listAllNews() {
  const db = await getDb();
  if (!db) return [];
  await pruneExpiredNews();
  return db.select().from(siteNews).orderBy(desc(siteNews.updatedAt), desc(siteNews.id));
}

export async function listAllPrograms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(sitePrograms).orderBy(asc(sitePrograms.sortOrder), asc(sitePrograms.id));
}

export async function createNews(input: InsertSiteNews) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(siteNews).values(input);
  const rows = await db.select().from(siteNews).where(eq(siteNews.slug, input.slug)).limit(1);
  return rows[0];
}

export async function updateNews(id: number, input: Partial<InsertSiteNews>) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(siteNews).set(input).where(eq(siteNews.id, id));
  const rows = await db.select().from(siteNews).where(eq(siteNews.id, id)).limit(1);
  return rows[0];
}

export async function deleteNews(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(siteNews).where(eq(siteNews.id, id));
  return { success: true } as const;
}

export async function createProgram(input: InsertSiteProgram) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(sitePrograms).values(input);
  const rows = await db.select().from(sitePrograms).where(eq(sitePrograms.slug, input.slug)).limit(1);
  return rows[0];
}

export async function updateProgram(id: number, input: Partial<InsertSiteProgram>) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(sitePrograms).set(input).where(eq(sitePrograms.id, id));
  const rows = await db.select().from(sitePrograms).where(eq(sitePrograms.id, id)).limit(1);
  return rows[0];
}

export async function deleteProgram(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(sitePrograms).where(eq(sitePrograms.id, id));
  return { success: true } as const;
}

export async function listPublishedGallery() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteGallery).where(eq(siteGallery.isPublished, true)).orderBy(asc(siteGallery.sortOrder), desc(siteGallery.createdAt));
}

export async function listAllGallery() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteGallery).orderBy(asc(siteGallery.sortOrder), desc(siteGallery.updatedAt), desc(siteGallery.id));
}

export async function createGallery(input: InsertSiteGallery) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(siteGallery).values(input);
  const rows = await db.select().from(siteGallery).where(eq(siteGallery.slug, input.slug)).limit(1);
  return rows[0];
}

export async function updateGallery(id: number, input: Partial<InsertSiteGallery>) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(siteGallery).set(input).where(eq(siteGallery.id, id));
  const rows = await db.select().from(siteGallery).where(eq(siteGallery.id, id)).limit(1);
  return rows[0];
}

export async function deleteGallery(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(siteGallery).where(eq(siteGallery.id, id));
  return { success: true } as const;
}

export async function createProgramSuggestion(input: InsertProgramSuggestion) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(programSuggestions).values(input);
  const rows = await db.select().from(programSuggestions).orderBy(desc(programSuggestions.id)).limit(1);
  return rows[0];
}

export async function listProgramSuggestions() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(programSuggestions).orderBy(desc(programSuggestions.createdAt), desc(programSuggestions.id));
}

export async function updateProgramSuggestionStatus(id: number, status: "pending" | "approved" | "rejected") {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(programSuggestions).set({ status }).where(eq(programSuggestions.id, id));
  const rows = await db.select().from(programSuggestions).where(eq(programSuggestions.id, id)).limit(1);
  const suggestion = rows[0];
  if (suggestion && status === "approved") {
    const baseSlug = suggestion.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 140) || "suggested-program";
    const slug = `${baseSlug}-${suggestion.id}`;
    const existing = await db.select().from(sitePrograms).where(eq(sitePrograms.slug, slug)).limit(1);
    if (!existing.length) {
      await db.insert(sitePrograms).values({
        slug,
        title: suggestion.title,
        category: suggestion.category,
        description: suggestion.description,
        schedule: suggestion.schedule,
        location: suggestion.location,
        icon: "book-open",
        sortOrder: 0,
        isPublished: true,
      });
    }
  }
  return suggestion;
}
