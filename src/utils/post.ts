/** Posts use one field per line and an inline list for tags. */
export function parsePost(id: string, source: string) {
  const match = source.match(/^\s*---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${id}.md`);

  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon < 1) continue;
    fields[line.slice(0, colon).trim()] = unquote(line.slice(colon + 1));
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) {
    throw new Error(`Blog post ${id}.md has no YYYY-MM-DD frontmatter date`);
  }

  return {
    id,
    title: fields.title || "Untitled",
    date: fields.date,
    excerpt: fields.excerpt || fields.description || "",
    readTime: fields.readTime || "5 min read",
    tags: (fields.tags ?? "").replace(/^\[|\]$/g, "").split(",").map(unquote).filter(Boolean),
    heroImage: fields.heroImage,
    content: match[2],
  };
}

function unquote(value: string) {
  return value.trim().replace(/^(["'])(.*)\1$/, "$2");
}
