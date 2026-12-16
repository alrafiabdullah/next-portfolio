import TopicTitle from "../../components/Home/TopicTitle";
import { notFound } from "next/navigation";
import {
  topics,
  tagPath,
  tagLabel,
  introduction,
  metadataFor,
  schema,
  breadcrumb,
} from "../../lib/journal";
import { listPosts } from "../../lib/publicPosts";
import { PostList } from "../../components/Home/Home";
type Props = { params: Promise<{ categoryName: string }> };
async function category({ params }: Props) {
  const path = "/category/" + encodeURIComponent((await params).categoryName);
  const all = await listPosts();
  const tag = topics(all).find((t) => tagPath(t) === path);
  if (!tag) notFound();
  return {
    path,
    title: tagLabel(tag),
    description: introduction(tag),
    posts: all.filter((p) => p.tags.some((t) => tagPath(t) === path)),
  };
}
export async function generateMetadata(props: Props) {
  const { path, title, description } = await category(props);
  return metadataFor(path, title + " articles", description);
}
export default async function Category(props: Props) {
  const { path, title, description, posts } = await category(props);
  return (
    <main className="journal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema(breadcrumb(title, path)) }}
      />
      <TopicTitle title={title} />
      <p className="deck">{description}</p>
      <PostList posts={posts} />
    </main>
  );
}
