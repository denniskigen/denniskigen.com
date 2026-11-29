import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { codeToHtml } from "shiki";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface NoteMeta {
  slug: string;
  title: string;
  topic: string;
  date: string;
  formattedDate: string;
  summary: string;
  isLong: boolean;
}

export interface Note extends NoteMeta {
  html: string;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return typeof value === "string" ? value.trim() : "";
}

export function formatNoteDate(dateStr: string): string {
  if (!dateStr) return "";
  const match = dateStr.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!match) return dateStr;
  const [, year, month, day] = match;
  const date = new Date(
    Date.UTC(Number(year), Number(month) - 1, day ? Number(day) : 1),
  );
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function extractSummary(markdown: string): string {
  const firstParagraph = markdown
    .trim()
    .split(/\n\s*\n/)[0]
    ?.replace(/^#+\s+/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
  return firstParagraph || "";
}

function isLongNote(markdown: string): boolean {
  const trimmed = markdown.trim();
  const paragraphs = trimmed.split(/\n\s*\n/).filter(Boolean);
  const hasHeadingsOrCode = /^#{1,6}\s|^```/m.test(trimmed);
  return trimmed.length > 500 || paragraphs.length > 2 || hasHeadingsOrCode;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function highlightCode(code: string, lang?: string): Promise<string> {
  const language = lang?.trim().split(/\s+/)[0] || "text";
  try {
    return await codeToHtml(code, {
      lang: language,
      themes: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      defaultColor: false,
    });
  } catch {
    return `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
  }
}

async function renderMarkdown(markdown: string): Promise<string> {
  const parser = new Marked({
    gfm: true,
    breaks: false,
  });

  parser.use({
    async: true,
    async walkTokens(token) {
      if (token.type === "code") {
        const html = await highlightCode(token.text, token.lang);
        Object.assign(token, {
          type: "html",
          block: true,
          text: html,
          raw: html,
        });
      }
    },
  });

  return parser.parse(markdown);
}

function readRawNote(filename: string) {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(NOTES_DIR, filename);
  const source = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(source);
  const date = normalizeDate(data.date);
  const title = typeof data.title === "string" ? data.title.trim() : slug;
  const topic = typeof data.topic === "string" ? data.topic.trim() : "Note";
  const summary =
    typeof data.summary === "string" && data.summary.trim()
      ? data.summary.trim()
      : extractSummary(content);
  const draft = Boolean(data.draft);

  return {
    slug,
    title,
    topic,
    date,
    formattedDate: formatNoteDate(date),
    summary,
    isLong: isLongNote(content),
    draft,
    content: content.trim(),
  };
}

function listRawNotes() {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readRawNote)
    .filter((note) => !note.draft)
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return a.slug.localeCompare(b.slug);
    });
}

export function getAllNoteSlugs(): string[] {
  return listRawNotes().map((note) => note.slug);
}

export function getAllNoteMeta(): NoteMeta[] {
  return listRawNotes().map(
    ({ slug, title, topic, date, formattedDate, summary, isLong }) => ({
      slug,
      title,
      topic,
      date,
      formattedDate,
      summary,
      isLong,
    }),
  );
}

export async function getAllNotes(): Promise<Note[]> {
  const rawNotes = listRawNotes();
  return Promise.all(
    rawNotes.map(async (note) => ({
      slug: note.slug,
      title: note.title,
      topic: note.topic,
      date: note.date,
      formattedDate: note.formattedDate,
      summary: note.summary,
      isLong: note.isLong,
      html: await renderMarkdown(note.content),
    })),
  );
}

export async function getNoteBySlug(slug: string): Promise<Note | null> {
  const rawNotes = listRawNotes();
  const match = rawNotes.find((note) => note.slug === slug);
  if (!match) return null;
  return {
    slug: match.slug,
    title: match.title,
    topic: match.topic,
    date: match.date,
    formattedDate: match.formattedDate,
    summary: match.summary,
    isLong: match.isLong,
    html: await renderMarkdown(match.content),
  };
}
