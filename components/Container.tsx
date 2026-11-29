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
  const themeColor = resolvedTheme === "dark" ? "#0f172a" : "#ffffff";
  const meta = {
    title: title ?? "Dennis Kigen",
    description:
      description ??
      "Frontend engineer building calm interfaces, open-source health software, and tools that help teams ship.",
    type: type ?? "website",
    image: image ?? "https://denniskigen.com/dennis-avatar.webp",
    date,
    ...customMeta,
  };

  return (
    <div className="mx-auto min-h-screen antialiased bg-white dark:bg-slate-900">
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
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#0f172a" />
        <meta name="theme-color" content={themeColor} />
        <meta name="color-scheme" content="light dark" />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Dennis Kigen" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        {meta.date && (
          <meta property="article:published_time" content={meta.date} />
        )}
      </Head>
      <Navbar />
      <main className="flex flex-col justify-center px-8 py-16 mx-auto max-w-3xl text-[17px] leading-7 xl:py-20 text-slate-900 dark:text-slate-200">
        {children}
        <Footer />
      </main>
    </div>
  );
}
