import type { NextConfig } from "next";
import { mkdir, writeFile } from "node:fs/promises";
import { fetchPublished } from "./app/lib/fetchPublished";

const config: NextConfig = {
  output: "export",
  // Next loads config in multiple workers, but calls this once before compiling.
  // Returning null keeps Next's default build ID.
  async generateBuildId() {
    const posts = await fetchPublished();
    await mkdir(".pages-data", { recursive: true });
    await writeFile(".pages-data/posts.json", JSON.stringify(posts));
    return null;
  },
};

export default config;
