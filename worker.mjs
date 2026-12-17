import { onRequestGet } from "./functions/blog/[id].js";

// Workers Static Assets serves matching files before calling this fallback.
const worker = {
  async fetch(request, env) {
    const next = () => env.ASSETS.fetch(request);
    const match = new URL(request.url).pathname.match(/^\/blog\/([^/]+)\/?$/);
    if (!match || !["GET", "HEAD"].includes(request.method)) return next();
    return onRequestGet({ request, env, next, params: { id: match[1] } });
  },
};

export default worker;
