import Link from "next/link";
import type { HomeBlogResponse } from "../../services/blogService";
import { postPath, tagPath, tagLabel, displayDate } from "../../lib/journal";

export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="topics">
      {tags.map((tag) => (
        <Link href={tagPath(tag)} key={tag}>
          {tagLabel(tag)}
        </Link>
      ))}
    </div>
  );
}
export default function BlogCard({
  blog,
  featured = false,
}: {
  blog: HomeBlogResponse;
  featured?: boolean;
}) {
  const href = postPath(blog);
  return (
    <article className={featured ? "entry feature" : "entry"}>
      <div>
        <time dateTime={blog.published_at}>{displayDate(blog.published_at)}</time>
        <h2>
          <a href={href}>{blog.title}</a>
        </h2>
        <p>{blog.excerpt}</p>
        <Tags tags={blog.tags} />
        {featured && (
          <span className="read" aria-hidden="true">
            Read article →
          </span>
        )}
      </div>
      <div className="cover" style={{ viewTransitionName: "post-" + blog.id }}>
        {blog.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={blog.cover_image_url}
            alt={blog.cover_alt || ""}
            loading={featured ? "eager" : "lazy"}
          />
        ) : (
          <span aria-hidden="true">Aa</span>
        )}
      </div>
    </article>
  );
}
