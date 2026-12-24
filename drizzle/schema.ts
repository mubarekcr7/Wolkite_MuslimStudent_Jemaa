import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const siteNews = mysqlTable("site_news", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  titleAmharic: varchar("titleAmharic", { length: 255 }),
  titleOromo: varchar("titleOromo", { length: 255 }),
  titleArabic: varchar("titleArabic", { length: 255 }),
  excerpt: text("excerpt").notNull(),
  excerptAmharic: text("excerptAmharic"),
  excerptOromo: text("excerptOromo"),
  excerptArabic: text("excerptArabic"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  dateLabel: varchar("dateLabel", { length: 80 }).notNull(),
  publishedAt: timestamp("publishedAt").defaultNow().notNull(),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteNews = typeof siteNews.$inferSelect;
export type InsertSiteNews = typeof siteNews.$inferInsert;

export const sitePrograms = mysqlTable("site_programs", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  titleAmharic: varchar("titleAmharic", { length: 255 }),
  titleOromo: varchar("titleOromo", { length: 255 }),
  titleArabic: varchar("titleArabic", { length: 255 }),
  imageUrl: varchar("imageUrl", { length: 500 }),
  category: varchar("category", { length: 120 }).notNull(),
  categoryAmharic: varchar("categoryAmharic", { length: 120 }),
  categoryOromo: varchar("categoryOromo", { length: 120 }),
  categoryArabic: varchar("categoryArabic", { length: 120 }),
  description: text("description").notNull(),
  descriptionAmharic: text("descriptionAmharic"),
  descriptionOromo: text("descriptionOromo"),
  descriptionArabic: text("descriptionArabic"),
  schedule: varchar("schedule", { length: 180 }).notNull(),
  scheduleAmharic: varchar("scheduleAmharic", { length: 180 }),
  scheduleOromo: varchar("scheduleOromo", { length: 180 }),
  scheduleArabic: varchar("scheduleArabic", { length: 180 }),
  location: varchar("location", { length: 180 }).notNull(),
  locationAmharic: varchar("locationAmharic", { length: 180 }),
  locationOromo: varchar("locationOromo", { length: 180 }),
  locationArabic: varchar("locationArabic", { length: 180 }),
  icon: varchar("icon", { length: 60 }).default("book-open").notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteProgram = typeof sitePrograms.$inferSelect;
export type InsertSiteProgram = typeof sitePrograms.$inferInsert;

export const galleryMediaType = mysqlEnum("galleryMediaType", ["image", "video", "memory"]);

export const siteGallery = mysqlTable("site_gallery", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  titleAmharic: varchar("titleAmharic", { length: 255 }),
  titleOromo: varchar("titleOromo", { length: 255 }),
  titleArabic: varchar("titleArabic", { length: 255 }),
  mediaType: galleryMediaType.default("image").notNull(),
  mediaUrl: varchar("mediaUrl", { length: 500 }),
  thumbnailUrl: varchar("thumbnailUrl", { length: 500 }),
  description: text("description").notNull(),
  descriptionAmharic: text("descriptionAmharic"),
  descriptionOromo: text("descriptionOromo"),
  descriptionArabic: text("descriptionArabic"),
  dateLabel: varchar("dateLabel", { length: 80 }).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  isPublished: boolean("isPublished").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteGallery = typeof siteGallery.$inferSelect;
export type InsertSiteGallery = typeof siteGallery.$inferInsert;

export const joinRequestStatus = mysqlEnum("joinRequestStatus", ["pending", "approved", "contacted", "declined"]);

export const joinRequests = mysqlTable("join_requests", {
  id: int("id").autoincrement().primaryKey(),
  fullName: varchar("fullName", { length: 120 }).notNull(),
  studentId: varchar("studentId", { length: 64 }).notNull(),
  department: varchar("department", { length: 160 }).notNull(),
  year: varchar("year", { length: 40 }).notNull(),
  status: joinRequestStatus.default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JoinRequest = typeof joinRequests.$inferSelect;
export type InsertJoinRequest = typeof joinRequests.$inferInsert;

export const programSuggestionStatus = mysqlEnum("programSuggestionStatus", ["pending", "approved", "rejected"]);

export const programSuggestions = mysqlTable("program_suggestions", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  description: text("description").notNull(),
  schedule: varchar("schedule", { length: 180 }).notNull(),
  location: varchar("location", { length: 180 }).notNull(),
  proposerName: varchar("proposerName", { length: 160 }).notNull(),
  proposerContact: varchar("proposerContact", { length: 160 }).notNull(),
  status: programSuggestionStatus.default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProgramSuggestion = typeof programSuggestions.$inferSelect;
export type InsertProgramSuggestion = typeof programSuggestions.$inferInsert;

export const adminAccounts = mysqlTable("admin_accounts", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 64 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  mustChangePassword: boolean("mustChangePassword").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AdminAccount = typeof adminAccounts.$inferSelect;
export type InsertAdminAccount = typeof adminAccounts.$inferInsert;

export const adminSessions = mysqlTable("admin_sessions", {
  id: int("id").autoincrement().primaryKey(),
  adminId: int("adminId").notNull(),
  tokenHash: varchar("tokenHash", { length: 64 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AdminSession = typeof adminSessions.$inferSelect;
export type InsertAdminSession = typeof adminSessions.$inferInsert;
