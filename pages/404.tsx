import Image from "next/image";
import Link from "next/link";
import Container from "../components/Container";

export default function NotFound() {
  return (
    <Container
      title="404 – Dennis Kigen"
      description="Page not found."
      noIndex
    >
      <div className="flex flex-col justify-center items-start mx-auto">
        <h1 className="my-1 text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
          404
        </h1>
        <h2 className="my-1 text-lg font-medium text-stone-600 dark:text-stone-400">
          Whoa there, Cowboy!
        </h2>
        <div className="my-8 w-full max-w-[400px] overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800">
          <Image
            src="/dance-off-cowboy.webp"
            alt="dancing cowboy"
            width={400}
            height={378}
            className="h-auto w-full"
            sizes="(max-width: 448px) 100vw, 400px"
            priority={false}
            unoptimized
            placeholder="blur"
            blurDataURL="data:image/webp;base64,UklGRnoAAABXRUJQVlA4WAoAAAAQAAAADwAABwAAQUxQSAwAAAARBxAR/Q9ERP8DAABWUDggGAAAABQBAJ0BKhAACAAFAFwlOF0AAP4AAA=="
          />
        </div>
        <p className="text-stone-700 dark:text-stone-300">
          You seem to have lost your way. How{"'"}s about you click that darned
          big ol{"'"} button below and skedaddle on home.
        </p>
        <Link
          className="mt-6 inline-flex items-center rounded-lg border border-stone-300 bg-white/70 px-4 py-2 text-sm font-medium text-stone-900 transition-colors hover:border-stone-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:border-stone-700 dark:bg-stone-900/50 dark:text-stone-100 dark:hover:border-stone-600 dark:hover:bg-stone-900 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
          href="/"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
