import { useState } from "react";
import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import {
  bookmarkCategories as categories,
  bookmarks,
  type Bookmark,
} from "../data/bookmarks";
import { cn } from "../lib/utils";

function formatDomain(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "web.archive.org") {
      const archived = parsed.pathname.match(/https?:\/\/([^/]+)/);
      if (archived?.[1]) {
        return `${archived[1].replace(/^www\./, "")} (archived)`;
      }
    }
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const BookmarkLink = ({ bookmark }: { bookmark: Bookmark }) => {
  return (
    <ExternalLink href={bookmark.url} styles="block no-underline group">
      <div className="site-motion-lift py-4 hover:bg-stone-100/70 dark:hover:bg-stone-900/60 sm:-mx-3 sm:rounded-md sm:px-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span
            className="font-semibold text-teal-800 transition-colors group-hover:text-teal-700 dark:text-teal-400 dark:group-hover:text-teal-300"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            {bookmark.title}
            <ExternalLinkIcon className="ml-1 inline-block h-3.5 w-3.5 align-[-0.1em] opacity-55 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
            {formatDomain(bookmark.url)}
          </span>
        </div>
        <p className="mt-1.5 text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
          {bookmark.note}
        </p>
      </div>
    </ExternalLink>
  );
};

export default function Bookmarks() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | Bookmark["category"]
  >("All");

  const visibleCategories =
    activeCategory === "All" ? categories : [activeCategory];

  return (
    <Container
      title="Bookmarks — Dennis Kigen"
      description="Links I keep around for software, work, health, and thinking."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <div className="flex w-full flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            Bookmarks
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400 tabular-nums dark:text-stone-500">
            {bookmarks.length} links · {categories.length} categories
          </p>
        </div>

        <p className="mt-5 text-stone-600 dark:text-stone-400">
          Links I keep around because they changed how I think about software,
          work, health, or agency. More field guide than inbox.
        </p>

        <div
          role="group"
          aria-label="Filter bookmarks by category"
          className="mt-8 flex w-full flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "All"}
            onClick={() => setActiveCategory("All")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
              activeCategory === "All"
                ? "border-teal-800/30 bg-teal-800/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300"
                : "border-stone-200/90 bg-white/65 text-stone-700 hover:border-stone-300 hover:bg-white hover:text-teal-800 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400",
            )}
          >
            <span>All</span>
            <span className="tabular-nums opacity-65">{bookmarks.length}</span>
          </button>

          {categories.map((category) => {
            const count = bookmarks.filter(
              (bookmark) => bookmark.category === category,
            ).length;
            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
                  isSelected
                    ? "border-teal-800/30 bg-teal-800/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300"
                    : "border-stone-200/90 bg-white/65 text-stone-700 hover:border-stone-300 hover:bg-white hover:text-teal-800 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400",
                )}
              >
                <span>{category}</span>
                <span className="tabular-nums opacity-65">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 mb-12 w-full space-y-12">
          {visibleCategories.map((category) => {
            const categoryIndex = categories.indexOf(category);
            const categoryBookmarks = bookmarks.filter(
              (bookmark) => bookmark.category === category,
            );

            return (
              <section key={category} className="w-full">
                <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3 dark:border-stone-800">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
                      {String(categoryIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
                      {category}
                    </h2>
                  </div>
                  <span className="text-xs tabular-nums text-stone-400 dark:text-stone-500">
                    {categoryBookmarks.length}{" "}
                    {categoryBookmarks.length === 1 ? "link" : "links"}
                  </span>
                </div>
                <div className="w-full divide-y divide-stone-200/80 dark:divide-stone-800/80">
                  {categoryBookmarks.map((bookmark) => (
                    <BookmarkLink key={bookmark.title} bookmark={bookmark} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </article>
    </Container>
  );
}
