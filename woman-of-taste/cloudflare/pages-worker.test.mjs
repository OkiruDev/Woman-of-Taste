import assert from "node:assert/strict";
import test from "node:test";
import { createPagesWorker } from "./pages-worker.mjs";

const site = "https://preview.example";
const backend = "https://bizbrain-staging.example";
const worker = createPagesWorker(backend);
const request = (path, method = "GET") => worker.fetch(new Request(site + path, { method }), {
  ASSETS: { fetch: incoming => new Response(new URL(incoming.url).pathname) },
});

test("old booking email links open the confirmation screen without forwarding a mutation", () => {
  for (const action of ["approve", "decline"]) {
    const path = `/api/bookings/${action}/test-token?source=email`;
    const response = request(path);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), site + path.slice(4));
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.equal(request(path, "POST").status, 405);
  }
});

test("legacy ticket, refund and email links go to the same BizBrain environment as the site", () => {
  for (const path of [
    "/api/ticket/test-token/qr.png",
    "/api/refund/test-token",
    "/api/unsubscribe/test-token",
    "/api/track/open/test-token",
    "/api/track/click/test-token/0",
    "/api/blog?limit=20",
    "/api/places/example",
  ]) {
    const response = request(path, "HEAD");
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), backend + path);
  }
});

test("staff bookmarks go to BizBrain and private legacy API routes stay closed", () => {
  assert.equal(request("/admin").headers.get("Location"), backend + "/");
  assert.equal(request("/admin/bookings/").headers.get("Location"), backend + "/events/bookings");
  for (const path of ["/api/admin/invoices/123", "/api/unknown", "/admin/settings", "/api/ticket/x%2fy"]) {
    assert.equal(request(path).status, 404);
  }
});

test("the health probe and static asset binding handle their own paths", async () => {
  assert.deepEqual(await request("/api/healthz").json(), { ok: true });
  assert.equal(await request("/api/healthz", "HEAD").text(), "");
  assert.equal(await request("/journal/example").text(), "/journal/example");
});
