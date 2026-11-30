import { afterEach, describe, it, expect, vi } from "vitest";
import request from "supertest";
import app from "../app";

describe("GET /api/health", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns 200 with the service identifier", async () => {
    vi.stubEnv("RENDER_GIT_COMMIT", "");
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: "ok",
      service: "roomsync-api",
      commit: null,
    });
  });

  // The CD job (#118) polls this until it reports the commit it deployed.
  it("reports the commit Render deployed", async () => {
    vi.stubEnv("RENDER_GIT_COMMIT", "a072e5ab51a3658bb7ebc9e803fe70d1df4a2682");
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body.commit).toBe("a072e5ab51a3658bb7ebc9e803fe70d1df4a2682");
  });
});
