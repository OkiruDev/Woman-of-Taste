const bookingLink = /^\/api\/bookings\/(?:approve|decline)\/[^/]+$/;
const publicApiLink = /^\/api\/(?:blog(?:\/[^/]+)?|places(?:\/[^/]+)?|ticket\/[^/]+(?:\/qr\.png)?|refund\/[^/]+|unsubscribe\/[^/]+|track\/(?:open\/[^/]+|click\/[^/]+\/[^/]+))$/;

function redirect(location) {
  return new Response(null, {
    status: 302,
    headers: { Location: location.href, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}

export function createPagesWorker(bizbrainOrigin) {
  return {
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
