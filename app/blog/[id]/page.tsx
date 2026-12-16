import Link from "next/link";
import BlogItem from "../../components/BlogComponent/BlogItem";
import { article, listPosts } from "../../lib/publicPosts";
import {
  metadataFor,
  author,
  postPath,
  origin,
  blogId,
  breadcrumb,
  schema,
} from "../../lib/journal";
import { plainText } from "../../lib/articleBody";
import type { BlogResponse } from "../../services/blogService";

type Props = { params: Promise<{ id: string }> };
const description = (post: BlogResponse) =>
  post.excerpt || plainText(post.content_html).slice(0, 165);
export async function generateMetadata({ params }: Props) {
  const post = await article((await params).id);
  const meta = metadataFor(
    postPath(post),
    post.title,
    description(post),
    post.cover_image_url || undefined,
  );
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [author.name],
    },
  };
}
export default async function BlogDetailPage({ params }: Props) {
  const post = await article((await params).id);
  const path = postPath(post);
  const related = (await listPosts().catch(() => []))
    .filter((p) => p.id !== post.id && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 2);
  const data = schema(
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: description(post),
      datePublished: post.published_at,
      dateModified: post.updated_at,
      image: post.cover_image_url || origin + "/opengraph-image",
      author,
      mainEntityOfPage: origin + path,
      isPartOf: { "@id": blogId },
    },
    breadcrumb(post.title, path),
  );
  return (
    <main className="journal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
      <BlogItem blog={post} />
      {!!related.length && (
        <section className="related">
          <h2>Related notes</h2>
          {related.map((p) => (
            <p key={p.id}>
              <Link href={postPath(p)}>{p.title}</Link>
            </p>
          ))}
        </section>
      )}
    </main>
  );
}
