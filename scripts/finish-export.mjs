import { readFile, rm, writeFile } from "node:fs/promises";

// Next requires a nonempty parameter list even with zero published posts.
// Remove its not-found placeholders so Pages serves the real HTTP 404.
for (const section of ["blog", "category"]) {
  for (const suffix of ["", ".txt", ".html"]) {
    await rm(`out/${section}/__empty__${suffix}`, { recursive: true, force: true });
  }
}

// Bypass Functions on canonical URLs while staying within the 100-rule limit.
// Larger collections still work through the UUID resolver's next() fallback.
const paths = JSON.parse(await readFile("out/post-paths.json", "utf8"));
const routes = JSON.parse(await readFile("public/_routes.json", "utf8"));
const available = 100 - routes.include.length - routes.exclude.length;
routes.exclude.push(...Object.values(paths).slice(0, available));
await writeFile("out/_routes.json", JSON.stringify(routes));
