import { parsePost } from "./post";

const files = import.meta.glob<string>("/src/data/blog-posts/*.md", {
  query: "?raw", import: "default", eager: true,
});

export const posts = Object.entries(files)
  .map(([path, source]) => parsePost(path.slice(path.lastIndexOf("/") + 1, -3), source))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getBlogPost = (id: string) => posts.find((post) => post.id === id);
