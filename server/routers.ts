import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { ensureDefaultAdmin, loginAdmin, logoutAdmin, updateAdminCredentials } from "./adminAuth";
import { createGallery, createNews, createProgram, createProgramSuggestion, deleteGallery, deleteNews, deleteProgram, listAllGallery, listAllNews, listAllPrograms, listProgramSuggestions, listPublishedGallery, listPublishedNews, listPublishedPrograms, updateGallery, updateNews, updateProgram, updateProgramSuggestionStatus } from "./contentDb";
import { createJoinRequest, deleteJoinRequest, listJoinRequests, updateJoinRequestStatus } from "./joinDb";
import { storagePutPublic } from "./storage";

const newsInput = z.object({ slug: z.string().min(1).max(180), title: z.string().min(1).max(255), titleAmharic: z.string().max(255).optional(), titleOromo: z.string().max(255).optional(), titleArabic: z.string().max(255).optional(), excerpt: z.string().min(1), excerptAmharic: z.string().optional(), excerptOromo: z.string().optional(), excerptArabic: z.string().optional(), imageUrl: z.string().max(500).optional(), dateLabel: z.string().min(1).max(80), isPublished: z.boolean().default(true) });
const programInput = z.object({ slug: z.string().min(1).max(180), title: z.string().min(1).max(255), titleAmharic: z.string().max(255).optional(), titleOromo: z.string().max(255).optional(), titleArabic: z.string().max(255).optional(), imageUrl: z.string().max(500).optional(), category: z.string().min(1).max(120), categoryAmharic: z.string().max(120).optional(), categoryOromo: z.string().max(120).optional(), categoryArabic: z.string().max(120).optional(), description: z.string().min(1), descriptionAmharic: z.string().optional(), descriptionOromo: z.string().optional(), descriptionArabic: z.string().optional(), schedule: z.string().min(1).max(180), scheduleAmharic: z.string().max(180).optional(), scheduleOromo: z.string().max(180).optional(), scheduleArabic: z.string().max(180).optional(), location: z.string().min(1).max(180), locationAmharic: z.string().max(180).optional(), locationOromo: z.string().max(180).optional(), locationArabic: z.string().max(180).optional(), icon: z.string().max(60).default("book-open"), sortOrder: z.number().int().default(0), isPublished: z.boolean().default(true) });
const galleryInput = z.object({ slug: z.string().min(1).max(180), title: z.string().min(1).max(255), titleAmharic: z.string().max(255).optional(), titleOromo: z.string().max(255).optional(), titleArabic: z.string().max(255).optional(), mediaType: z.enum(["image", "video", "memory"]), mediaUrl: z.string().max(500).optional(), thumbnailUrl: z.string().max(500).optional(), description: z.string().min(1), descriptionAmharic: z.string().optional(), descriptionOromo: z.string().optional(), descriptionArabic: z.string().optional(), dateLabel: z.string().min(1).max(80), sortOrder: z.number().int().default(0), isPublished: z.boolean().default(true) });
const mediaContentType = z.enum(["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/webm"]);

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    adminMe: publicProcedure.query(opts => {
      if (opts.ctx.adminAccount) return opts.ctx.adminAccount;
      if (opts.ctx.user?.role === "admin") return { id: opts.ctx.user.id, username: opts.ctx.user.name || opts.ctx.user.email || "OAuth admin", mustChangePassword: false };
      return null;
    }),
    adminLogin: publicProcedure.input(z.object({ username: z.string().min(1).max(64), password: z.string().min(1).max(128) })).mutation(async ({ input, ctx }) => {
      await ensureDefaultAdmin();
      const admin = await loginAdmin(input.username, input.password, ctx.res);
      if (!admin) throw new TRPCError({ code: "UNAUTHORIZED", message: "The username or password is not correct." });
      return admin;
    }),
    adminLogout: publicProcedure.mutation(({ ctx }) => logoutAdmin(ctx.req, ctx.res)),
      adminChangeCredentials: adminProcedure.input(z.object({ currentPassword: z.string().min(1).max(128), username: z.string().min(3).max(64), newPassword: z.string().min(4).max(128) })).mutation(async ({ input, ctx }) => {
      if (!ctx.adminAccount) throw new TRPCError({ code: "FORBIDDEN", message: "Sign in with the temporary site admin account to change its credentials." });
      try {
        const updated = await updateAdminCredentials(ctx.adminAccount.id, input.currentPassword, input.username, input.newPassword);
        if (!updated) throw new TRPCError({ code: "UNAUTHORIZED", message: "The current password is not correct." });
        return updated;
      } catch (error) {
        if (error instanceof TRPCError) throw error;
        if (error instanceof Error && error.message.includes("already in use")) throw new TRPCError({ code: "CONFLICT", message: error.message });
        throw error;
      }
    }),
    adminUploadImage: adminProcedure.input(z.object({ filename: z.string().min(1).max(160), contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/gif"]), dataBase64: z.string().min(1).max(12_000_000) })).mutation(async ({ input }) => {
      try {
        const safeFilename = input.filename.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-80) || "image";
        const uploaded = await storagePutPublic(`jema-content/${Date.now()}-${safeFilename}`, Buffer.from(input.dataBase64, "base64"), input.contentType);
        return uploaded.url;
      } catch {
        return `data:${input.contentType};base64,${input.dataBase64}`;
      }
    }),
    adminUploadMedia: adminProcedure.input(z.object({ filename: z.string().min(1).max(160), contentType: mediaContentType, dataBase64: z.string().min(1).max(42_000_000) })).mutation(async ({ input }) => {
      try {
        const safeFilename = input.filename.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-100) || "media";
        const uploaded = await storagePutPublic(`jema-gallery/${Date.now()}-${safeFilename}`, Buffer.from(input.dataBase64, "base64"), input.contentType);
        return uploaded.url;
      } catch {
        return `data:${input.contentType};base64,${input.dataBase64}`;
      }
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  join: router({
    submit: publicProcedure.input(z.object({ fullName: z.string().trim().min(2).max(120), studentId: z.string().trim().min(1).max(64), department: z.string().trim().min(2).max(160), year: z.string().trim().min(1).max(40) })).mutation(({ input }) => createJoinRequest(input)),
  }),
  content: router({
    listNews: publicProcedure.input(z.object({ limit: z.number().int().min(1).max(20).default(6) }).optional()).query(({ input }) => listPublishedNews(input?.limit ?? 6)),
    listPrograms: publicProcedure.query(() => listPublishedPrograms()),
    listGallery: publicProcedure.query(() => listPublishedGallery()),
    suggestProgram: publicProcedure.input(z.object({
      title: z.string().min(2).max(255),
      category: z.string().min(2).max(120),
      description: z.string().min(5),
      schedule: z.string().min(2).max(180),
      location: z.string().min(2).max(180),
      proposerName: z.string().min(2).max(160),
      proposerContact: z.string().min(2).max(160),
    })).mutation(({ input }) => createProgramSuggestion(input)),
    admin: router({
      listNews: adminProcedure.query(() => listAllNews()),
      listPrograms: adminProcedure.query(() => listAllPrograms()),
      listJoinRequests: adminProcedure.query(() => listJoinRequests()),
      updateJoinRequestStatus: adminProcedure.input(z.object({ id: z.number().int(), status: z.enum(["pending", "approved", "contacted", "declined"]) })).mutation(({ input }) => updateJoinRequestStatus(input.id, input.status)),
      listProgramSuggestions: adminProcedure.query(() => listProgramSuggestions()),
      updateProgramSuggestionStatus: adminProcedure.input(z.object({ id: z.number().int(), status: z.enum(["pending", "approved", "rejected"]) })).mutation(({ input }) => updateProgramSuggestionStatus(input.id, input.status)),
      deleteJoinRequest: adminProcedure.input(z.object({ id: z.number().int() })).mutation(({ input }) => deleteJoinRequest(input.id)),
      createNews: adminProcedure.input(newsInput).mutation(({ input }) => createNews(input)),
      updateNews: adminProcedure.input(newsInput.partial().extend({ id: z.number().int() })).mutation(({ input }) => { const { id, ...changes } = input; return updateNews(id, changes); }),
      deleteNews: adminProcedure.input(z.object({ id: z.number().int() })).mutation(({ input }) => deleteNews(input.id)),
      createProgram: adminProcedure.input(programInput).mutation(({ input }) => createProgram(input)),
      updateProgram: adminProcedure.input(programInput.partial().extend({ id: z.number().int() })).mutation(({ input }) => { const { id, ...changes } = input; return updateProgram(id, changes); }),
      deleteProgram: adminProcedure.input(z.object({ id: z.number().int() })).mutation(({ input }) => deleteProgram(input.id)),
      listGallery: adminProcedure.query(() => listAllGallery()),
      createGallery: adminProcedure.input(galleryInput).mutation(({ input }) => createGallery(input)),
      updateGallery: adminProcedure.input(galleryInput.partial().extend({ id: z.number().int() })).mutation(({ input }) => { const { id, ...changes } = input; return updateGallery(id, changes); }),
      deleteGallery: adminProcedure.input(z.object({ id: z.number().int() })).mutation(({ input }) => deleteGallery(input.id)),
    }),
  }),
});

export type AppRouter = typeof appRouter;
