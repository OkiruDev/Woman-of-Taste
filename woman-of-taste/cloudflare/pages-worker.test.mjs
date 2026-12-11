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

import { runScheduledJobs } from "./pages-worker.mjs";

const secret = "s".repeat(40);
const jobsResponse = (body, status = 200) => new Response(JSON.stringify(body), { status });

test("the cron trigger posts to the BizBrain jobs route with the bearer secret", async () => {
  const calls = [];
  const fetcher = async (url, init) => {
    calls.push({ url: String(url), init });
    return jobsResponse({ mode: "live", results: [{ job: "payment-followup-1", due: true, candidates: [{ email: "a@b.c" }], sent: [1], failed: [] }] });
  };
  const result = await runScheduledJobs(backend, { WOT_JOBS_SECRET: secret }, fetcher);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, backend + "/api/internal/wot-jobs/run");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.redirect, "error");
  assert.equal(calls[0].init.headers.Authorization, "Bearer " + secret);
  assert.deepEqual(result.summary, [{ job: "payment-followup-1", due: true, sent: 1, failed: 0 }]);
});

test("the cron trigger makes no call without a usable secret", async () => {
  let called = false;
  const fetcher = async () => { called = true; return jobsResponse({}); };
  for (const env of [{}, { WOT_JOBS_SECRET: "short" }, { WOT_JOBS_SECRET: "  " }]) {
    assert.deepEqual(await runScheduledJobs(backend, env, fetcher), { skipped: true });
  }
  assert.equal(called, false);
});

test("the cron trigger fails visibly when BizBrain refuses or reports failed sends", async () => {
  await assert.rejects(runScheduledJobs(backend, { WOT_JOBS_SECRET: secret }, async () => jobsResponse({}, 401)), /status 401/);
  await assert.rejects(runScheduledJobs(backend, { WOT_JOBS_SECRET: secret }, async () => jobsResponse({
    results: [{ job: "content-reminder", due: true, sent: [], failed: [{ error: "smtp" }] }],
  })), /failed scheduled job sends/);
});

test("the worker exposes the scheduled handler and still rejects POST requests to the site", async () => {
  assert.equal(typeof worker.scheduled, "function");
  assert.equal(request("/api/internal/wot-jobs/run", "POST").status, 405);
});
