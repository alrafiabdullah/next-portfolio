import { Home } from "./components/Home/Home";
import { listPosts } from "./lib/publicPosts";
import { metadataFor, author, origin, schema, blogId } from "./lib/journal";
export const metadata = metadataFor(
  "/",
  "Engineering notes on ML, NLP and software",
  "Abdullah Al Rafi’s field notes on machine learning, language technology and building software.",
);
export default async function MainHome() {
  const posts = await listPosts();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schema({
            "@type": "Blog",
            "@id": blogId,
            url: origin,
            name: "Abdullah’s Blog",
            author,
          }),
        }}
      />
      <Home initialBlogs={posts} />
    </>
  );
}
