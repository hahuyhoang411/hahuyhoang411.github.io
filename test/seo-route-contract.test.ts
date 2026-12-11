import assert from "node:assert/strict";
import test from "node:test";
import { parsePost } from "../src/utils/post.ts";
import { blogSlugFromPath, canonicalPath, normalizeRoutePath } from "../src/data/site.ts";

test("generated directory and legacy browser paths normalize to one route", () => {
  assert.equal(canonicalPath("/projects"), "/projects/");
  assert.equal(canonicalPath("/"), "/");
  assert.equal(normalizeRoutePath("/projects/"), "/projects");
  assert.equal(blogSlugFromPath("/blog/open-dllm/"), "open-dllm");
  assert.equal(blogSlugFromPath("/blog/"), undefined);
});

test("the sitemap and reader use the same frontmatter and keep colons in titles", () => {
  const post = parsePost("example", `
---
title: "Data: A Reader's Guide"
date: "2025-01-23"
tags: ["AI Research", 'How To']
---
Body`);
  assert.equal(post.title, "Data: A Reader's Guide");
  assert.deepEqual(post.tags, ["AI Research", "How To"]);
  assert.equal(post.date, "2025-01-23");
  assert.equal(post.content, "Body");
  assert.throws(() => parsePost("invalid", "---\ntitle: Missing date\n---\ndate: 2025-01-23"), /invalid.md/);
});
