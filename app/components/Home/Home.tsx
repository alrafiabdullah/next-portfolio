import type { HomeBlogResponse } from "../../services/blogService";
import BlogCard from "../BlogComponent/BlogCard";
export function PostList({ posts }: { posts: HomeBlogResponse[] }) {
  return (
    <div className="posts">
      {posts.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}
export function Home({ initialBlogs: [first, ...rest] }: { initialBlogs: HomeBlogResponse[] }) {
  return (
    <main className="journal">
      <h1>Engineering notes</h1>
      <p className="deck">By Abdullah Al Rafi · NLP, machine learning and software in practice</p>
      {first ? (
        <BlogCard blog={first} featured />
      ) : (
        <p>
          No posts yet. <a href="/about">Meet the author</a>
        </p>
      )}
      {!!rest.length && (
        <section aria-label="More notes">
          <p className="label">More notes</p>
          <PostList posts={rest} />
        </section>
      )}
    </main>
  );
}
