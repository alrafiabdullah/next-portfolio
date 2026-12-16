import { SavedList } from "../components/BlogComponent/Save";
import { listPosts } from "../lib/publicPosts";
export const metadata = { title: "Saved articles", robots: { index: false } };
export default async function Saved() {
  return (
    <main className="journal">
      <h1>Saved articles</h1>
      <SavedList posts={await listPosts()} />
    </main>
  );
}
