import { Bricolage_Grotesque } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import { AppProps } from "next/app";
import { cn } from "../lib/utils";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={cn("font-sans", GeistSans.className, bricolage.variable)}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
        <Component {...pageProps} />
      </ThemeProvider>
    </div>
  );
}

export default MyApp;
