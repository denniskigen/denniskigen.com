import Head from "next/head";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface ContainerProps {
  children: ReactNode;
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  date?: string;
  noIndex?: boolean;
}

export default function Container({
  children,
  title,
  description,
  image,
  type,
  date,
  noIndex = false,
  ...customMeta
}: ContainerProps) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const canonicalPath = router.asPath.split(/[?#]/)[0] || "/";
  const canonicalUrl = `https://denniskigen.com${canonicalPath}`;
  const themeColor = resolvedTheme === "dark" ? "#121210" : "#faf9f6";
  const meta = {
    title: title ?? "Dennis Kigen — Frontend Engineer",
    description:
      description ??
      "Frontend engineer building calm interfaces, open-source health software, and tools that help teams ship.",
    type: type ?? "website",
    image: image ?? "https://denniskigen.com/og-image.png",
    date,
    ...customMeta,
  };

  return (
    <div className="mx-auto min-h-screen antialiased bg-[#faf9f6] text-stone-900 selection:bg-teal-100 selection:text-teal-950 dark:bg-[#121210] dark:text-stone-200 dark:selection:bg-teal-900/60 dark:selection:text-teal-100">
      <Head>
        <title>{meta.title}</title>
        <meta
          name="robots"
          content={noIndex ? "noindex, follow" : "follow, index"}
        />
        <meta content={meta.description} name="description" />
        {!noIndex && (
          <>
            <meta property="og:url" content={canonicalUrl} />
            <link rel="canonical" href={canonicalUrl} />
          </>
        )}
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=3" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png?v=3"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png?v=3"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png?v=3"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#121210" />
        <meta name="theme-color" content={themeColor} />
        <meta name="color-scheme" content="light dark" />
        <meta property="og:type" content={meta.type} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Dennis Kigen" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={meta.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@dennisforthewin" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        {meta.date && (
          <meta property="article:published_time" content={meta.date} />
        )}
      </Head>
      <Navbar />
      <main className="mx-auto flex max-w-3xl flex-col justify-center px-6 py-14 text-[17px] leading-7 text-stone-800 sm:px-8 sm:py-16 xl:py-20 dark:text-stone-300">
        {children}
        <Footer />
      </main>
    </div>
  );
}
