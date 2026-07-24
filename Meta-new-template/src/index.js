/**
 * Cloudflare Worker entrypoint for The Bharat Growth Times
 * Handles edge requests, serves static assets, and adds optimization headers.
 */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Serve static assets via Cloudflare Assets binding if matched
    if (env.ASSETS) {
      try {
        const assetResponse = await env.ASSETS.fetch(request);
        if (assetResponse.status !== 404) {
          const newHeaders = new Headers(assetResponse.headers);
          // Set security and caching headers
          newHeaders.set("X-Frame-Options", "DENY");
          newHeaders.set("X-Content-Type-Options", "nosniff");
          newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
          
          return new Response(assetResponse.body, {
            status: assetResponse.status,
            statusText: assetResponse.statusText,
            headers: newHeaders,
          });
        }
      } catch (e) {
        // Fallthrough to root handler
      }
    }

    // Default fallback to serving root index.html
    const indexUrl = new URL("/index.html", request.url);
    if (env.ASSETS) {
      return env.ASSETS.fetch(new Request(indexUrl, request));
    }

    return new Response("The Bharat Growth Times Cloudflare Worker Running", {
      headers: { "content-type": "text/plain" }
    });
  }
};
