const bookingLink = /^\/api\/bookings\/(?:approve|decline)\/[^/]+$/;
const publicApiLink = /^\/api\/(?:blog(?:\/[^/]+)?|places(?:\/[^/]+)?|ticket\/[^/]+(?:\/qr\.png)?|refund\/[^/]+|unsubscribe\/[^/]+|track\/(?:open\/[^/]+|click\/[^/]+\/[^/]+))$/;

function redirect(location) {
  return new Response(null, {
    status: 302,
    headers: { Location: location.href, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}

const jobsPath = "/api/internal/wot-jobs/run";

// Cloudflare cron trigger: asks BizBrain to run whichever scheduled jobs are due. BizBrain owns the
// schedule, the duplicate protection and the live or dry-run decision, so this only has to call it.
export async function runScheduledJobs(bizbrainOrigin, env, fetcher = fetch) {
  const secret = typeof env?.WOT_JOBS_SECRET === "string" ? env.WOT_JOBS_SECRET.trim() : "";
  if (secret.length < 32) {
    console.error("WOT_JOBS_SECRET is not set (32 characters or more), so the scheduled jobs call was skipped.");
    return { skipped: true };
  }

  const response = await fetcher(new URL(jobsPath, bizbrainOrigin), {
    method: "POST",
    redirect: "error",
    headers: { Authorization: "Bearer " + secret, "Content-Type": "application/json" },
    body: "{}",
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) throw new Error("BizBrain scheduled jobs call failed with status " + response.status);

  const result = await response.json().catch(() => null);
  // Counts only: the response lists candidate bookings, which hold customer details.
  const summary = (result?.results ?? []).map(job => ({
    job: job.job, due: job.due, sent: job.sent?.length ?? 0, failed: job.failed?.length ?? 0,
  }));
  console.log(JSON.stringify({ scheduledJobs: result?.mode ?? "unknown", summary }));
  if (summary.some(job => job.failed > 0)) throw new Error("BizBrain reported failed scheduled job sends");
  return { skipped: false, summary };
}

export function createPagesWorker(bizbrainOrigin) {
  return {
    async scheduled(_controller, env) {
      await runScheduledJobs(bizbrainOrigin, env);
    },

    fetch(request, env) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
      }

      const url = new URL(request.url);
      const { pathname, search } = url;
      if (/%(?:2f|5c|00|25)/i.test(pathname)) return new Response(null, { status: 404 });

      if (bookingLink.test(pathname)) {
        // Opening an old email link displays confirmation. Only an explicit POST to BizBrain changes the booking.
        url.pathname = pathname.slice("/api".length);
        return redirect(url);
      }

      if (publicApiLink.test(pathname)) {
        return redirect(new URL(pathname + search, bizbrainOrigin));
      }

      if (pathname === "/api/healthz") {
        return new Response(request.method === "HEAD" ? null : '{"ok":true}', {
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }

      if (pathname === "/admin/bookings" || pathname === "/admin/bookings/") {
        return redirect(new URL("/events/bookings", bizbrainOrigin));
      }
      if (pathname === "/admin" || pathname === "/admin/") {
        return redirect(new URL("/", bizbrainOrigin));
      }
      if (/^\/(?:api|admin)(?:\/|$)/.test(pathname)) return new Response(null, { status: 404 });

      return env.ASSETS.fetch(request);
    },
  };
}
