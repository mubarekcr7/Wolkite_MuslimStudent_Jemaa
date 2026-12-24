import fs from "node:fs/promises";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { storagePutPrivate, storagePutPublic } from "./storage";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("local development storage fallback", () => {
  it("saves public uploads under Vite's public directory and returns a local URL", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("MANUS_API_URL", "");
    vi.stubEnv("MANUS_API_KEY", "");

    const result = await storagePutPublic("local-tests/asset.png", Buffer.from([1, 2, 3]), "image/png");
    expect(result.key).toMatch(/^public\/local-tests\/asset_[a-f0-9]{8}\.png$/);
    expect(result.url).toMatch(/^\/uploads\/local-tests\/asset_[a-f0-9]{8}\.png$/);

    const filePath = path.resolve(process.cwd(), "client", "public", result.url.slice(1));
    try {
      expect(Array.from(await fs.readFile(filePath))).toEqual([1, 2, 3]);
    } finally {
      await fs.rm(filePath, { force: true });
    }
  });

  it("does not allow private uploads to fall back to public local files", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("MANUS_API_URL", "");
    vi.stubEnv("MANUS_API_KEY", "");

    await expect(storagePutPrivate("local-tests/private.pdf", "private"))
      .rejects.toThrow("Local development storage only supports public uploads");
  });

  it("still requires Manus storage credentials outside development", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("MANUS_API_URL", "");
    vi.stubEnv("MANUS_API_KEY", "");

    await expect(storagePutPublic("local-tests/asset.png", "image", "image/png"))
      .rejects.toThrow("Storage config missing: set MANUS_API_URL and MANUS_API_KEY");
  });
});
