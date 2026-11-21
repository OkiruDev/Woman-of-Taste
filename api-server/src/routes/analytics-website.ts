import { Router } from "express";
import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { requireAdminAuth as authMiddleware } from "../middlewares/adminAuth.js";

const websiteAnalyticsRouter = Router();

function getGA4Client(): { client: BetaAnalyticsDataClient; propertyId: string } | { error: string } {
  const credRaw = process.env["GA4_CREDENTIALS"];
  const propertyId = process.env["GA4_PROPERTY_ID"];
  if (!propertyId) return { error: "GA4_PROPERTY_ID is not set." };
  if (!credRaw) return { error: "GA4_CREDENTIALS is not set." };
  let credentials: any;
  try {
    credentials = JSON.parse(credRaw);
  } catch {
    return { error: "GA4_CREDENTIALS is not valid JSON  -  make sure the whole service account key file was pasted in, unmodified." };
  }
  if (!credentials.client_email || !credentials.private_key) {
    return { error: "GA4_CREDENTIALS is valid JSON but missing client_email or private_key  -  check it's the full key file, not a partial paste." };
  }
  const client = new BetaAnalyticsDataClient({ credentials });
  return { client, propertyId };
}

// GET /api/admin/analytics/website  -  GA4 website stats
websiteAnalyticsRouter.get("/admin/analytics/website", authMiddleware, async (_req, res) => {
  const ga = getGA4Client();
  if ("error" in ga) {
    return res.json({ ok: false, configured: false, reason: ga.error });
  }

  try {
    const { client, propertyId } = ga;

    const [summary, topPages, sources, daily] = await Promise.all([
      // Summary metrics  -  last 30 days
      client.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        metrics: [
          { name: "sessions" },
          { name: "totalUsers" },
          { name: "screenPageViews" },
          { name: "bounceRate" },
          { name: "averageSessionDuration" },
          { name: "newUsers" },
        ],
      }),

      // Top pages  -  last 30 days
      client.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }, { name: "totalUsers" }],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 8,
      }),

      // Traffic sources  -  last 30 days
      client.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 8,
      }),

      // Daily sessions  -  last 14 days
      client.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate: "13daysAgo", endDate: "today" }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "sessions" }, { name: "totalUsers" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
      }),
    ]);

    const sumRow = summary[0]?.rows?.[0];
    const metrics = {
      sessions: Number(sumRow?.metricValues?.[0]?.value ?? 0),
      users: Number(sumRow?.metricValues?.[1]?.value ?? 0),
      pageViews: Number(sumRow?.metricValues?.[2]?.value ?? 0),
      bounceRate: Math.round(Number(sumRow?.metricValues?.[3]?.value ?? 0) * 100),
      avgSessionDuration: Math.round(Number(sumRow?.metricValues?.[4]?.value ?? 0)),
      newUsers: Number(sumRow?.metricValues?.[5]?.value ?? 0),
    };

    const pages = (topPages[0]?.rows ?? []).map(r => ({
      path: r.dimensionValues?.[0]?.value ?? "/",
      views: Number(r.metricValues?.[0]?.value ?? 0),
      users: Number(r.metricValues?.[1]?.value ?? 0),
    }));

    const trafficSources = (sources[0]?.rows ?? []).map(r => ({
      channel: r.dimensionValues?.[0]?.value ?? "Unknown",
      sessions: Number(r.metricValues?.[0]?.value ?? 0),
    }));

    const dailyTrend = (daily[0]?.rows ?? []).map(r => {
      const d = r.dimensionValues?.[0]?.value ?? "";
      const label = d.length === 8
        ? `${d.slice(6, 8)}/${d.slice(4, 6)}`
        : d;
      return {
        date: label,
        sessions: Number(r.metricValues?.[0]?.value ?? 0),
        users: Number(r.metricValues?.[1]?.value ?? 0),
      };
    });

    return res.json({ ok: true, configured: true, metrics, pages, trafficSources, dailyTrend });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "GA4 API error";
    console.error("[analytics-website] GA4 error:", msg);
    return res.status(500).json({ ok: false, configured: true, error: msg });
  }
});

export default websiteAnalyticsRouter;
