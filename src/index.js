export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Explicit index routing
    if (url.pathname === '/' || url.pathname === '') {
      return env.ASSETS.fetch(new URL('/index.html', request.url));
    }
    
    const response = await env.ASSETS.fetch(request);
    
    // Fallback for SPA routing if asset not found
    if (response.status === 404 && !url.pathname.includes('.')) {
      return env.ASSETS.fetch(new URL('/index.html', request.url));
    }
    
    return response;
  }
};
