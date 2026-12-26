import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { configureApiClient } from "@/lib";
import { listUsers, normalizePaginated } from "@/api/users";
import { listAuditLogs } from "@/api/audit";

function mockFetchJson(body: unknown) {
  return vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    statusText: "",
    text: () => Promise.resolve(JSON.stringify(body)),
  });
}

describe("pagination normalize (4D)", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "https://api.example.com/api");
    configureApiClient({
      getAccessToken: () => null,
      refreshAccessToken: async () => null,
      onAuthExpired: () => {},
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("listUsers: flat backend shape ko { data, meta } me badalta hai", async () => {
    vi.stubGlobal(
      "fetch",
      mockFetchJson({
        data: [{ id: "1", name: "A", email: "a@example.com", role: "admin" }],
        total: 25,
        page: 2,
        limit: 10,
      }),
    );
    const res = await listUsers({ page: 2, limit: 10 });
    expect(res.data).toHaveLength(1);
    expect(res.meta).toEqual({ page: 2, limit: 10, total: 25, totalPages: 3 });
  });

  it("listAuditLogs: flat backend shape ko { data, meta } me badalta hai", async () => {
    vi.stubGlobal("fetch", mockFetchJson({ data: [{ id: "x" }], total: 20, page: 1, limit: 10 }));
    const res = await listAuditLogs({ limit: 10 });
    expect(res.meta).toEqual({ page: 1, limit: 10, total: 20, totalPages: 2 });
  });

  it("total 0 par totalPages 0", () => {
    expect(normalizePaginated({ data: [], total: 0, page: 1, limit: 10 }).meta.totalPages).toBe(0);
  });

  it("limit 0 par crash nahi, totalPages 0", () => {
    expect(normalizePaginated({ data: [], total: 5, page: 1, limit: 0 }).meta.totalPages).toBe(0);
  });

  it("exact division: 30/10 = 3 pages", () => {
    expect(normalizePaginated({ data: [], total: 30, page: 1, limit: 10 }).meta.totalPages).toBe(3);
  });

  it("remainder: 31/10 = 4 pages", () => {
    expect(normalizePaginated({ data: [], total: 31, page: 1, limit: 10 }).meta.totalPages).toBe(4);
  });

  it("meta shape pehle se aaye to waisa hi rehta hai", () => {
    const res = normalizePaginated({
      data: [1, 2],
      meta: { page: 3, limit: 2, total: 9, totalPages: 5 },
    });
    expect(res.meta).toEqual({ page: 3, limit: 2, total: 9, totalPages: 5 });
  });

  it("missing fields par safe defaults, crash nahi", () => {
    const res = normalizePaginated({});
    expect(res.data).toEqual([]);
    expect(res.meta.page).toBe(1);
    expect(res.meta.total).toBe(0);
  });
});
