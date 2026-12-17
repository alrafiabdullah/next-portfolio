import { listPosts } from "../lib/publicPosts";
import { postPath } from "../lib/journal";
export const dynamic = "force-static";
export async function GET() {
  return Response.json(
    Object.fromEntries((await listPosts()).map((post) => [post.id, postPath(post)])),
  );
}
