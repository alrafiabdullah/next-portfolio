import Link from "next/link";
import type { BlogResponse } from "../../services/blogService";
import { articleBody, plainText } from "../../lib/articleBody";
import { displayDate, portfolio } from "../../lib/journal";
import { Tags } from "./BlogCard";
import { Save } from "./Save";
import ReadingTools from "./ReadingTools";

export default function BlogItem({ blog }: { blog: BlogResponse }) {
  const { html, sections } = articleBody(blog.content_html);
  const minutes = Math.max(1, Math.ceil(plainText(html).split(/\s+/).length / 220));
  const toc = (
    <ol>
      {sections.map((s) => (
        <li key={s.id}>
          <a href={"#" + s.id}>{s.title}</a>
        </li>
      ))}
    </ol>
  );
  return (
    <article className="article" id="start">
      <ReadingTools />
      {/* Full navigation enables the native cover transition on return. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/">← All notes</a>
      <h1>{blog.title}</h1>
      <div className="byline">
        <time dateTime={blog.published_at}>{displayDate(blog.published_at)}</time>
        {displayDate(blog.updated_at) !== displayDate(blog.published_at) && (
          <span>Updated {displayDate(blog.updated_at)}</span>
        )}
        <Link href="/about">Abdullah Al Rafi</Link>
        <span>{minutes} min read</span>
        <Save id={blog.id} />
      </div>
      <Tags tags={blog.tags} />
      {blog.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="lead-image"
          style={{ viewTransitionName: "post-" + blog.id }}
          src={blog.cover_image_url}
          alt={blog.cover_alt || ""}
        />
      )}
      <div className="prose-wrap">
        {sections.length >= 3 && (
          <>
            <details className="contents compact-contents">
              <summary>On this page</summary>
              {toc}
            </details>
            <nav className="contents side-contents" aria-label="On this page">
              <strong>On this page</strong>
              {toc}
            </nav>
          </>
        )}
        <div
          id="post-body"
          className="blog-preview-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <footer>
        <p className="label">End of note</p>
        <p>
          Written by <Link href="/about">Abdullah Al Rafi</Link>, an ML engineer studying NLP in
          Trier. <a href={portfolio + "/work"}>Explore my work ↗</a>
        </p>
        <a href="#start">Back to top ↑</a>
      </footer>
    </article>
  );
}
