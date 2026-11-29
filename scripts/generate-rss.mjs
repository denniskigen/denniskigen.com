import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://denniskigen.com";
const NOTES_DIR = path.resolve("content/notes");
const OUT_PATH = path.resolve("public/rss.xml");

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function normalizeDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value.trim() : "";
}

function toRfc822(dateStr) {
  const match = dateStr.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!match) return new Date().toUTCString();
  const [, year, month, day] = match;
  return new Date(
    Date.UTC(Number(year), Number(month) - 1, day ? Number(day) : 1),
  ).toUTCString();
}

function extractSummary(markdown) {
  return (
    markdown
      .trim()
      .split(/\n\s*\n/)[0]
      ?.replace(/^#+\s+/, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim() ?? ""
  );
}

const notes = fs.existsSync(NOTES_DIR)
  ? fs
      .readdirSync(NOTES_DIR)
      .filter((file) => file.endsWith(".md"))
      .map((file) => {
        const slug = file.replace(/\.md$/, "");
        const { data, content } = matter(
          fs.readFileSync(path.join(NOTES_DIR, file), "utf8"),
        );
        return {
          slug,
          title: typeof data.title === "string" ? data.title.trim() : slug,
          topic: typeof data.topic === "string" ? data.topic.trim() : "Note",
          date: normalizeDate(data.date),
          summary:
            typeof data.summary === "string" && data.summary.trim()
              ? data.summary.trim()
              : extractSummary(content),
          draft: Boolean(data.draft),
        };
      })
      .filter((note) => !note.draft)
      .sort((a, b) =>
        a.date !== b.date
          ? b.date.localeCompare(a.date)
          : a.slug.localeCompare(b.slug),
      )
  : [];

if (notes.length === 0) {
  if (fs.existsSync(OUT_PATH)) {
    fs.unlinkSync(OUT_PATH);
  }
  console.log("No published notes; skipped public/rss.xml");
  process.exit(0);
}

const items = notes
  .map((note) => {
    const link = `${SITE_URL}/notes/${note.slug}`;
    return `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${toRfc822(note.date)}</pubDate>
      <category>${escapeXml(note.topic)}</category>
      <description>${escapeXml(note.summary)}</description>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dennis Kigen — Notes</title>
    <link>${SITE_URL}/notes</link>
    <description>Short notes on health software, developer experience, craft, and personal work.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

fs.writeFileSync(OUT_PATH, xml, "utf8");
console.log(`Generated public/rss.xml (${notes.length} notes)`);
