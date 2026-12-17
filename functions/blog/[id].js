// Look up legacy URLs against the same publication snapshot as the static assets.
export async function onRequestGet({ request, env, next, params }) {
  const id = params.id.match(/(?:^|-)([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i)?.[1];
  if (!id) return next();
  const response = await env.ASSETS.fetch(new URL("/post-paths.json", request.url));
  if (!response.ok) return new Response("Temporarily unavailable", { status: 503 });
  const path = (await response.json())[id.toLowerCase()];
  const url = new URL(request.url);
  if (!path || url.pathname === path) return next();
  url.pathname = path;
  return Response.redirect(url, 308);
}
export const onRequestHead = onRequestGet;
