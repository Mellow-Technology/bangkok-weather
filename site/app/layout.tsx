import type { Metadata } from "next";
import { Bai_Jamjuree, IBM_Plex_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import { ThemeScript } from "gui-mellow/ThemeToggle";
import "./theme.scss";
import "./site.scss";

// Both drawn in Bangkok, with Thai and Latin that belong together.
const display = Bai_Jamjuree({ variable: "--font-display", subsets: ["latin", "thai"], weight: ["600", "700"] });
const body = IBM_Plex_Sans_Thai({
  variable: "--font-body",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
});
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: "Bangkok Radar · Live rain radar on your Mac desktop",
  description:
    "A small macOS desktop widget that shows the latest Bangkok weather radar image and refreshes itself every five minutes. Free and open source.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
