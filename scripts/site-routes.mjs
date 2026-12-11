import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parsePost } from "../src/utils/post.ts";
import { apps } from "../src/data/apps.ts";
import { SITE_URL, canonicalPath } from "../src/data/site.ts";

export { SITE_URL };

const blogDir = join(process.cwd(), "src/data/blog-posts");

function blogPosts() {
  return readdirSync(blogDir)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => {
      const slug = file.slice(0, -3);
      const source = readFileSync(join(blogDir, file), "utf8");
      const { date } = parsePost(slug, source);
      return { path: canonicalPath(`/blog/${slug}`), priority: "0.7", changefreq: "monthly", lastmod: date };
    });
}

export const publicRoutes = () => [
  ...apps.map(({ route, priority, changefreq }) => ({ path: canonicalPath(route), priority, changefreq })),
  ...blogPosts(),
];

export const prerenderRoutes = () => [...publicRoutes(), { path: "/about/", alias: true }];

export const outputFileForRoute = (route) =>
  route === "/" ? "index.html" : `${route.slice(1)}index.html`;
