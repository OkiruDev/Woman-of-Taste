# Woman of Taste on Cloudflare

Use the repository root as the Pages build root. With Node 22 and pnpm 10.15.1, build with `pnpm --filter @workspace/woman-of-taste build:cloudflare` and publish `woman-of-taste/dist/public`.

The Git-connected Workers project uses the same build command and output. Run `npx wrangler deploy` from the repository root after building. The root `wrangler.jsonc` serves the public assets and invokes the Worker for the legacy API and admin paths.

Set `VITE_BIZBRAIN_API_BASE_URL` to the BizBrain staging API for a preview and to `https://bizbrain.okiru.app/api` for production. The build uses this URL for frontend API requests, prerendered content, and the redirects for legacy links. Register the exact preview and production origins with BizBrain before exercising the public forms.

Pages serves the prerendered website and the client routes. The Worker handles only `/api` and `/admin` paths. Old booking approval and decline links open a confirmation page. The page sends the confirmation to BizBrain after the user acts. Ticket, refund, unsubscribe and tracking URLs resolve through BizBrain, and the old public-site admin bookmarks go to BizBrain.

Search engines: a build that does not use the production BizBrain API (`https://bizbrain.okiru.app/api`) writes a `_headers` file with `X-Robots-Tag: noindex, nofollow` and a disallow-all `robots.txt`, so previews are not indexed. Set `WOT_STATIC_NOINDEX=1` to force this or `WOT_STATIC_NOINDEX=0` to turn it off. A production build is indexable by default.

Scheduled jobs: `wrangler.jsonc` has a cron trigger (`5 * * * *`, hourly at five past, UTC) that makes the Worker call `POST /api/internal/wot-jobs/run` on the BizBrain origin the site was built for. BizBrain decides which jobs are due (payment follow-ups, the Monday content reminder and the monthly social reminder), prevents duplicates and holds the live-sending switch (`WOT_JOBS_SEND`). Cron triggers on Workers are free. Add the shared secret once as a Worker secret named `WOT_JOBS_SECRET` (Workers & Pages > woman-of-taste > Settings > Variables and Secrets, type Secret) with the same value as `WOT_JOBS_SECRET` on the BizBrain production service. Without it the trigger logs a message and does nothing. Failed calls show in the Worker logs.

Run the routing regressions with `node --test woman-of-taste/cloudflare/pages-worker.test.mjs` from the repository root.
