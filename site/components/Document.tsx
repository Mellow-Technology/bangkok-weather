import type { Metadata } from "next";
import { Bai_Jamjuree, IBM_Plex_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import { ThemeScript } from "gui-mellow/ThemeToggle";
import type { Content } from "@/content/types";
import "@/app/theme.scss";
import "@/app/site.scss";

// Both drawn in Bangkok, with Thai and Latin that belong together.
const display = Bai_Jamjuree({ variable: "--font-display", subsets: ["latin", "thai"], weight: ["600", "700"] });
const body = IBM_Plex_Sans_Thai({
  variable: "--font-body",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
});
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400"] });

const SITE = "https://mellow-technology.github.io/bangkok-weather/";

export function pageMetadata({ lang, title, description }: Content): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: lang === "en" ? SITE : `${SITE}${lang}/`,
      languages: { en: SITE, th: `${SITE}th/`, "x-default": SITE },
    },
  };
}

/** The HTML document around a page. Each language has its own root layout, so `lang` is right. */
export function Document({ lang, children }: { lang: Content["lang"]; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
