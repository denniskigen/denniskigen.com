import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BOOKS_PATH = path.resolve("data/books.json");
const COVERS_DIR = path.resolve("public/books");
const FORCE = process.argv.includes("--force");

await fs.mkdir(COVERS_DIR, { recursive: true });
const books = JSON.parse(await fs.readFile(BOOKS_PATH, "utf8"));

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleMatches(candidate, target) {
  const c = normalize(candidate);
  const t = normalize(target.split(":")[0]);
  const words = t.split(" ").filter((w) => w.length > 2);
  if (words.length === 0) return c.includes(t);
  const matched = words.filter((w) => c.includes(w)).length;
  return matched / words.length >= 0.7;
}

function authorMatches(candidate, target) {
  const c = normalize(candidate);
  const lastName = normalize(target)
    .split(" ")
    .filter((w) => w.length > 1)
    .at(-1);
  return lastName ? c.includes(lastName) : true;
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    headers: { "User-Agent": "denniskigen.com-cover-sync/1.0" },
  });
  if (!res.ok) return null;
  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.startsWith("image/")) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buf).metadata().catch(() => null);
  if (!meta || !meta.width || !meta.height || meta.width < 100 || meta.height < 120) {
    return null;
  }
  return buf;
}

async function tryAppleBooks(book) {
  const query = encodeURIComponent(`${book.title.split(":")[0]} ${book.author}`);
  const res = await fetch(
    `https://itunes.apple.com/search?media=ebook&country=US&limit=5&term=${query}`,
    { signal: AbortSignal.timeout(10_000) },
  ).catch(() => null);
  if (!res?.ok) return null;
  const data = await res.json().catch(() => null);
  const results = data?.results ?? [];

  for (const item of results) {
    if (
      item.artworkUrl100 &&
      titleMatches(item.trackName ?? "", book.title) &&
      authorMatches(item.artistName ?? "", book.author)
    ) {
      const hiRes = item.artworkUrl100.replace(/\/\d+x\d+bb\./, "/600x600bb.");
      const buf = await fetchBuffer(hiRes);
      if (buf) return { buf, source: "apple-books" };
    }
  }
  return null;
}

async function tryOpenLibrary(book) {
  const candidates = [];
  if (book.coverId) {
    candidates.push(`https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg?default=false`);
  }
  if (book.isbn && /^[0-9X]+$/i.test(book.isbn)) {
    candidates.push(`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`);
  }
  for (const url of candidates) {
    const buf = await fetchBuffer(url).catch(() => null);
    if (buf) return { buf, source: "openlibrary" };
  }
  return null;
}

async function tryGoogleBooks(book) {
  const queries = [];
  if (book.isbn && /^[0-9X]+$/i.test(book.isbn)) {
    queries.push(`isbn:${book.isbn}`);
  }
  queries.push(`intitle:${book.title.split(":")[0]} inauthor:${book.author.split(" ").at(-1)}`);

  for (const q of queries) {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?maxResults=3&q=${encodeURIComponent(q)}`,
      { signal: AbortSignal.timeout(10_000) },
    ).catch(() => null);
    if (!res?.ok) continue;
    const data = await res.json().catch(() => null);
    for (const item of data?.items ?? []) {
      const info = item.volumeInfo ?? {};
      const thumb = info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail;
      if (
        thumb &&
        titleMatches(info.title ?? "", book.title) &&
        authorMatches((info.authors ?? []).join(" "), book.author)
      ) {
        const hiRes = thumb.replace(/^http:/, "https:").replace("zoom=1", "zoom=2");
        const buf = await fetchBuffer(hiRes).catch(() => null);
        if (buf) return { buf, source: "google-books" };
      }
    }
  }
  return null;
}

let synced = 0;
let skipped = 0;
let missing = [];

for (const book of books) {
  const filename = `${book.slug}.webp`;
  const outPath = path.join(COVERS_DIR, filename);
  const publicPath = `/books/${filename}`;

  const exists = await fs
    .access(outPath)
    .then(() => true)
    .catch(() => false);

  if (exists && !FORCE) {
    book.cover = publicPath;
    skipped++;
    continue;
  }

  const found =
    (await tryAppleBooks(book)) ??
    (await tryOpenLibrary(book)) ??
    (await tryGoogleBooks(book));

  if (!found) {
    delete book.cover;
    missing.push(book.title);
    console.log(`✗ missing: ${book.title}`);
    continue;
  }

  const optimized = await sharp(found.buf)
    .resize({ width: 280, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  await fs.writeFile(outPath, optimized);
  book.cover = publicPath;
  synced++;
  console.log(
    `✓ ${book.slug}.webp (${(optimized.length / 1024).toFixed(1)} KB, ${found.source})`,
  );
}

await fs.writeFile(BOOKS_PATH, `${JSON.stringify(books, null, 2)}\n`);
console.log(
  `\nDone: ${synced} synced, ${skipped} cached, ${missing.length} missing.`,
);
if (missing.length > 0) {
  console.log("Missing covers (will use clothbound fallback):", missing);
}
