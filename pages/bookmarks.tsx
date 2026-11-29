import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";

interface Bookmark {
  title: string;
  url: string;
  category: "Software" | "Work" | "Career" | "Thinking" | "Health";
  note: string;
}

const bookmarks: Bookmark[] = [
  {
    title: "103 Bits of Advice I Wish I Had Known",
    url: "https://kk.org/thetechnium/103-bits-of-advice-i-wish-i-had-known/",
    category: "Thinking",
    note: "A dense little shelf of practical reminders. I return to this when I want common sense with edges.",
  },
  {
    title: "Being Productive",
    url: "https://web.archive.org/web/20240623185547/https://arcana.computer/industry/being-productive",
    category: "Work",
    note: "A useful antidote to performative productivity. Output still has to meet reality.",
  },
  {
    title: "Don't End The Week With Nothing",
    url: "https://training.kalzumeus.com/newsletters/archive/do-not-end-the-week-with-nothing",
    category: "Work",
    note: "A good nudge to leave visible progress behind, even in fuzzy weeks.",
  },
  {
    title: "Don't follow Your Passion, Follow Your Effort",
    url: "https://blogmaverick.com/2012/03/18/dont-follow-your-passion-follow-your-effort/",
    category: "Career",
    note: "A better way to think about passion: watch where effort naturally compounds.",
  },
  {
    title: "Embrace Asynchronous Communication For Remote Work",
    url: "https://about.gitlab.com/company/culture/all-remote/asynchronous/",
    category: "Work",
    note: "Remote work makes more sense when writing, context, and trust are treated as infrastructure.",
  },
  {
    title: "Energy is Passion",
    url: "https://wsparchive.substack.com/p/energy-is-passion-original",
    category: "Thinking",
    note: "A crisp reminder that energy is often a stronger signal than identity.",
  },
  {
    title: "Foundational Health Protocol",
    url: "https://www.bowtiedphys.io/p/foundational-health-protocol",
    category: "Health",
    note: "Useful when I want health basics framed as systems, not vibes.",
  },
  {
    title: "Health Value Tool Stack",
    url: "https://www.bowtiedphys.io/p/btps-health-value-tool-stack",
    category: "Health",
    note: "A practical lens for deciding which health tools are actually worth the attention.",
  },
  {
    title: "123 Health Hacks To Take With You Into 2026",
    url: "https://www.bowtiedphys.io/p/123-health-hacks-to-take-with-you",
    category: "Health",
    note: "A long menu of ideas to sample, not gospel.",
  },
  {
    title: "High Agency",
    url: "https://www.highagency.com/",
    category: "Thinking",
    note: "The kind of page that makes excuses feel expensive.",
  },
  {
    title: "Things I Believe",
    url: "https://leerob.com/beliefs",
    category: "Thinking",
    note: "A compact operating manual for shipping, writing clearly, and staying allergic to career ceilings.",
  },
  {
    title: "How to Do What You Love",
    url: "https://www.paulgraham.com/love.html",
    category: "Career",
    note: "Still one of the better essays on work, ambition, and choosing what to take seriously.",
  },
  {
    title: "How to Get Rich",
    url: "https://nav.al/rich",
    category: "Career",
    note: "Compact enough to revisit and broad enough to keep arguing with.",
  },
  {
    title: "Quality Software",
    url: "https://brianlovin.com/writing/quality-software",
    category: "Software",
    note: "Good taste in product form: polish, care, and the little signs that someone paid attention.",
  },
  {
    title: "Salary Negotiation",
    url: "https://www.kalzumeus.com/2012/01/23/salary-negotiation/",
    category: "Career",
    note: "Clear, practical writing about money conversations people avoid until they need them.",
  },
  {
    title: "What Makes a Great Developer Experience",
    url: "https://leerob.com/blog/developer-experience",
    category: "Software",
    note: "A nice articulation of developer experience as product work, not just docs or tooling.",
  },
  {
    title: "Write Fewer, Longer Tests",
    url: "https://kentcdodds.com/blog/write-fewer-longer-tests",
    category: "Software",
    note: "A testing philosophy that rewards confidence over counting test cases.",
  },
  {
    title: "Writing Resilient Components",
    url: "https://overreacted.io/writing-resilient-components/",
    category: "Software",
    note: "One of those React essays that still ages well because it is about boundaries.",
  },
];

const categories: Bookmark["category"][] = [
  "Software",
  "Work",
  "Career",
  "Thinking",
  "Health",
];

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
      <div className="site-motion-lift py-4 hover:bg-stone-100/70 dark:hover:bg-stone-900/60 sm:px-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-semibold text-teal-800 transition-colors group-hover:text-teal-700 dark:text-teal-400 dark:group-hover:text-teal-300">
            {bookmark.title}
            <ExternalLinkIcon className="ml-1 inline-block h-4 w-4 align-[-0.15em] opacity-55 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="text-xs text-stone-400 dark:text-stone-500">
            {formatDomain(bookmark.url)}
          </span>
        </div>
        <p className="mt-1.5 text-base leading-relaxed text-stone-600 dark:text-stone-400">
          {bookmark.note}
        </p>
      </div>
    </ExternalLink>
  );
};

export default function Bookmarks() {
  return (
    <Container
      title="Dennis Kigen - Bookmarks"
      description="Links I keep around for software, work, health, and thinking."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
          Bookmarks
        </h1>
        <p className="mt-5 text-stone-600 dark:text-stone-400">
          Links I keep around because they changed how I think about software,
          work, health, or agency. More field guide than inbox.
        </p>
        <div className="mt-10 mb-12 w-full space-y-12">
          {categories.map((category) => {
            const categoryBookmarks = bookmarks.filter(
              (bookmark) => bookmark.category === category,
            );

            return (
              <section key={category} className="w-full">
                <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  {category}{" "}
                  <span className="font-normal text-stone-400 dark:text-stone-500">
                    ({categoryBookmarks.length})
                  </span>
                </h2>
                <div className="mt-4 w-full divide-y divide-stone-200 border-t border-stone-200 dark:divide-stone-800 dark:border-stone-800">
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
