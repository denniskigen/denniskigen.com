import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import {
  ArrowRightIcon,
  BookmarkIcon,
  CodeIcon,
  CopyIcon,
  ExternalLinkIcon as RadixExternalIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  ReaderIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import booksData from "../data/books.json";
import { bookmarks } from "../data/bookmarks";
import { getUsesSectionId, usesSections } from "../data/uses";
import { cn } from "../lib/utils";

type CommandGroup =
  | "Navigate"
  | "Actions"
  | "Selected work"
  | "Books"
  | "Bookmarks"
  | "Uses"
  | "Links";

type CommandKind =
  | "page"
  | "action"
  | "work"
  | "book"
  | "bookmark"
  | "uses"
  | "link";

interface CommandItem {
  id: string;
  group: CommandGroup;
  kind: CommandKind;
  title: string;
  subtitle?: string;
  badge?: string;
  keywords: string;
  external?: boolean;
  defaultVisible?: boolean;
  run: () => void;
}

interface CommandPaletteDialogProps {
  onClose: () => void;
  onNotify: (message: string) => void;
}

const GROUP_ORDER: CommandGroup[] = [
  "Navigate",
  "Actions",
  "Selected work",
  "Books",
  "Bookmarks",
  "Uses",
  "Links",
];

function scoreItem(item: CommandItem, tokens: string[]): number {
  const title = item.title.toLowerCase();
  const subtitle = (item.subtitle ?? "").toLowerCase();
  const haystack = `${title} ${subtitle} ${item.keywords}`.toLowerCase();

  let score = 0;
  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
    if (title === token) score += 100;
    else if (title.startsWith(token)) score += 60;
    else if (title.includes(token)) score += 35;
    else if (subtitle.includes(token)) score += 18;
    else score += 8;
  }
  return score;
}

function CommandIcon({
  kind,
  isDark,
}: {
  kind: CommandKind;
  isDark: boolean;
}) {
  const className = "h-4 w-4 shrink-0";
  switch (kind) {
    case "page":
      return <HomeIcon className={className} aria-hidden="true" />;
    case "action":
      return isDark ? (
        <SunIcon className={className} aria-hidden="true" />
      ) : (
        <MoonIcon className={className} aria-hidden="true" />
      );
    case "book":
      return <ReaderIcon className={className} aria-hidden="true" />;
    case "bookmark":
      return <BookmarkIcon className={className} aria-hidden="true" />;
    case "uses":
    case "work":
      return <CodeIcon className={className} aria-hidden="true" />;
    case "link":
      return <RadixExternalIcon className={className} aria-hidden="true" />;
  }
}

export default function CommandPaletteDialog({
  onClose,
  onNotify,
}: CommandPaletteDialogProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const commands = useMemo<CommandItem[]>(() => {
    const go = (href: string) => {
      onClose();
      router.push(href);
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const copyText = async (text: string, label: string) => {
      onClose();
      try {
        await navigator.clipboard.writeText(text);
        onNotify(`Copied ${label}`);
      } catch {
        onNotify(text);
      }
    };

    const navCommands: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigate",
        kind: "page",
        title: "Home",
        subtitle: "Overview, currently, and selected work",
        keywords: "home index overview start dennis",
        defaultVisible: true,
        run: () => go("/"),
      },
      {
        id: "nav-reading",
        group: "Navigate",
        kind: "book",
        title: "Reading",
        subtitle: `${booksData.length} books across 4 shelves`,
        keywords: "books bookshelf reading library",
        defaultVisible: true,
        run: () => go("/reading"),
      },
      {
        id: "nav-bookmarks",
        group: "Navigate",
        kind: "bookmark",
        title: "Bookmarks",
        subtitle: `${bookmarks.length} essays and field-guide links`,
        keywords: "bookmarks links essays articles saved",
        defaultVisible: true,
        run: () => go("/bookmarks"),
      },
      {
        id: "nav-uses",
        group: "Navigate",
        kind: "uses",
        title: "Uses",
        subtitle: "Tools, coding setup, hardware, and colophon",
        keywords: "uses setup gear hardware tools stack",
        defaultVisible: true,
        run: () => go("/uses"),
      },
      {
        id: "nav-colophon",
        group: "Navigate",
        kind: "uses",
        title: "Colophon",
        subtitle: "How denniskigen.com is built",
        keywords: "colophon typography palette nextjs tailwind",
        defaultVisible: false,
        run: () => go("/uses#colophon"),
      },
    ];

    const actionCommands: CommandItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        kind: "action",
        title: isDark ? "Switch to light mode" : "Switch to dark mode",
        subtitle: "Toggle color theme",
        keywords: "theme dark light mode appearance color toggle",
        defaultVisible: true,
        run: () => {
          setTheme(isDark ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        kind: "action",
        title: "Copy email address",
        subtitle: "kigen.work@gmail.com",
        keywords: "email contact copy mailto kigen",
        defaultVisible: true,
        run: () => copyText("kigen.work@gmail.com", "kigen.work@gmail.com"),
      },
      {
        id: "action-copy-cli",
        group: "Actions",
        kind: "action",
        title: "Copy create-o3-app command",
        subtitle: "npm create @openmrs/o3-app@latest",
        keywords: "cli command copy npx npm openmrs scaffold o3",
        defaultVisible: true,
        run: () =>
          copyText(
            "npm create @openmrs/o3-app@latest",
            "npm create @openmrs/o3-app@latest",
          ),
      },
    ];

    const workCommands: CommandItem[] = [
      {
        id: "work-openmrs3",
        group: "Selected work",
        kind: "work",
        title: "OpenMRS 3",
        subtitle: "Frontend platform for open-source EMR",
        badge: "Platform",
        keywords: "openmrs o3 react typescript module federation emr health",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://openmrs.org/o3/"),
      },
      {
        id: "work-o3-docs",
        group: "Selected work",
        kind: "work",
        title: "O3 Docs",
        subtitle: "Implementer and contributor documentation",
        badge: "Docs",
        keywords: "docs mdx dx onboarding openmrs documentation",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://o3-docs.vercel.app"),
      },
      {
        id: "work-create-o3-app",
        group: "Selected work",
        kind: "work",
        title: "create-o3-app",
        subtitle: "CLI for scaffolding OpenMRS 3 frontend modules",
        badge: "CLI",
        keywords: "cli node typescript scaffolding openmrs",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://github.com/openmrs/create-o3-app"),
      },
      {
        id: "work-form-builder",
        group: "Selected work",
        kind: "work",
        title: "O3 Form Builder",
        subtitle: "Building, testing, and publishing clinical forms",
        badge: "Forms",
        keywords: "forms openmrs ux clinical workflows",
        external: true,
        defaultVisible: true,
        run: () =>
          openExternal("https://github.com/openmrs/openmrs-esm-form-builder"),
      },
    ];

    const linkCommands: CommandItem[] = [
      {
        id: "link-github",
        group: "Links",
        kind: "link",
        title: "GitHub",
        subtitle: "github.com/denniskigen",
        keywords: "github social code profile",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://github.com/denniskigen"),
      },
      {
        id: "link-linkedin",
        group: "Links",
        kind: "link",
        title: "LinkedIn",
        subtitle: "linkedin.com/in/denniskigen",
        keywords: "linkedin social work profile",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://linkedin.com/in/denniskigen"),
      },
      {
        id: "link-x",
        group: "Links",
        kind: "link",
        title: "X (Twitter)",
        subtitle: "@dennisforthewin",
        keywords: "twitter x social dennisforthewin",
        external: true,
        defaultVisible: true,
        run: () => openExternal("https://x.com/dennisforthewin"),
      },
      {
        id: "link-source",
        group: "Links",
        kind: "link",
        title: "Site source code",
        subtitle: "github.com/denniskigen/denniskigen.com",
        keywords: "source repo github portfolio code",
        external: true,
        defaultVisible: false,
        run: () =>
          openExternal("https://github.com/denniskigen/denniskigen.com"),
      },
    ];

    const bookCommands: CommandItem[] = booksData.map((book) => ({
      id: `book-${book.slug}`,
      group: "Books",
      kind: "book",
      title: book.title,
      subtitle: `${book.author} — ${book.note}`,
      badge: book.status,
      keywords: `book reading ${book.author} ${book.category} ${book.status} ${book.note}`,
      external: true,
      defaultVisible: false,
      run: () => openExternal(book.url),
    }));

    const bookmarkCommands: CommandItem[] = bookmarks.map((bookmark, idx) => ({
      id: `bookmark-${idx}`,
      group: "Bookmarks",
      kind: "bookmark",
      title: bookmark.title,
      subtitle: bookmark.note,
      badge: bookmark.category,
      keywords: `bookmark essay link ${bookmark.category} ${bookmark.url} ${bookmark.note}`,
      external: true,
      defaultVisible: false,
      run: () => openExternal(bookmark.url),
    }));

    const usesCommands: CommandItem[] = usesSections.flatMap((section) =>
      section.items.map((item, idx) => ({
        id: `uses-${getUsesSectionId(section.title)}-${idx}`,
        group: "Uses",
        kind: "uses",
        title: item.name,
        subtitle: item.description,
        badge: section.title,
        keywords: `uses tool gear ${section.title} ${item.description ?? ""}`,
        external: Boolean(item.link),
        defaultVisible: false,
        run: () => {
          if (item.link) openExternal(item.link);
          else go(`/uses#${getUsesSectionId(section.title)}`);
        },
      })),
    );

    return [
      ...navCommands,
      ...actionCommands,
      ...workCommands,
      ...bookCommands,
      ...bookmarkCommands,
      ...usesCommands,
      ...linkCommands,
    ];
  }, [isDark, onClose, onNotify, router, setTheme]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return commands.filter((item) => item.defaultVisible);
    }

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return commands
      .map((item) => ({ item, score: scoreItem(item, tokens) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item);
  }, [commands, query]);

  const grouped = useMemo(() => {
    const map = new Map<CommandGroup, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return GROUP_ORDER.filter((group) => map.has(group)).map((group) => ({
      group,
      items: map.get(group)!,
    }));
  }, [filtered]);

  const flatItems = useMemo(
    () => grouped.flatMap((section) => section.items),
    [grouped],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleGlobalEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleGlobalEscape);

    return () => {
      window.removeEventListener("keydown", handleGlobalEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    const activeItem = flatItems[activeIndex];
    if (!activeItem) return;
    const node = optionRefs.current.get(activeItem.id);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, flatItems]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (flatItems.length === 0) return;

    if (event.key === "ArrowDown" || (event.ctrlKey && event.key === "n")) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (
      event.key === "ArrowUp" ||
      (event.ctrlKey && event.key === "p")
    ) {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + flatItems.length) % flatItems.length,
      );
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(flatItems.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      flatItems[activeIndex]?.run();
    }
  };

  const activeItem = flatItems[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-stone-950/40 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="site-fade-up flex max-h-[72vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-stone-200 bg-[#faf9f6] shadow-2xl dark:border-stone-800 dark:bg-[#171715]"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5 dark:border-stone-800">
          <MagnifyingGlassIcon
            className="h-4 w-4 shrink-0 text-stone-400 dark:text-stone-500"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={activeItem ? `cmd-${activeItem.id}` : undefined}
            aria-autocomplete="list"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search books, bookmarks, tools..."
            className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100 dark:placeholder:text-stone-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="shrink-0 cursor-pointer rounded px-1.5 py-0.5 text-[11px] font-medium text-stone-400 hover:bg-stone-200/60 hover:text-stone-700 dark:text-stone-500 dark:hover:bg-stone-800 dark:hover:text-stone-200"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="shrink-0 cursor-pointer rounded border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-stone-400 transition-colors hover:text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-500 dark:hover:text-stone-200"
          >
            <span className="hidden sm:inline">ESC</span>
            <span className="sm:hidden">Close</span>
          </button>
        </div>

        <div
          id="command-palette-listbox"
          role="listbox"
          aria-label="Commands"
          className="overflow-y-auto p-2"
        >
          {grouped.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-stone-500 dark:text-stone-400">
              No matches for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group} className="mb-2 last:mb-0">
                <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
                  {section.group}
                </div>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const flatIdx = flatItems.indexOf(item);
                    const isActive = flatIdx === activeIndex;
                    const isCopyAction = item.id.startsWith("action-copy");

                    return (
                      <button
                        key={item.id}
                        id={`cmd-${item.id}`}
                        ref={(el) => {
                          if (el) optionRefs.current.set(item.id, el);
                          else optionRefs.current.delete(item.id);
                        }}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseMove={() => {
                          if (activeIndex !== flatIdx) setActiveIndex(flatIdx);
                        }}
                        onClick={item.run}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                          isActive
                            ? "bg-teal-800/10 text-stone-950 dark:bg-teal-400/15 dark:text-stone-50"
                            : "text-stone-700 dark:text-stone-300",
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={cn(
                              isActive
                                ? "text-teal-800 dark:text-teal-400"
                                : "text-stone-400 dark:text-stone-500",
                            )}
                          >
                            {isCopyAction ? (
                              <CopyIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <CommandIcon kind={item.kind} isDark={isDark} />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {item.title}
                            </p>
                            {item.subtitle && (
                              <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {item.badge && (
                            <span className="hidden rounded-full border border-stone-200/80 px-2 py-0.5 font-mono text-[10px] text-stone-400 sm:inline-block dark:border-stone-700/80 dark:text-stone-500">
                              {item.badge}
                            </span>
                          )}
                          {item.external ? (
                            <RadixExternalIcon
                              className={cn(
                                "h-3.5 w-3.5",
                                isActive
                                  ? "text-teal-800 dark:text-teal-400"
                                  : "text-stone-300 dark:text-stone-600",
                              )}
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRightIcon
                              className={cn(
                                "h-3.5 w-3.5",
                                isActive
                                  ? "text-teal-800 dark:text-teal-400"
                                  : "text-stone-300 dark:text-stone-600",
                              )}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-stone-200 px-4 py-2 text-[11px] text-stone-400 dark:border-stone-800 dark:text-stone-500">
          <div className="hidden items-center gap-3 sm:flex">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="sm:hidden">Tap to open</span>
          <span className="tabular-nums">
            {query.trim()
              ? `${flatItems.length} ${flatItems.length === 1 ? "result" : "results"}`
              : `${commands.length} indexed`}
          </span>
        </div>
      </div>
    </div>
  );
}
