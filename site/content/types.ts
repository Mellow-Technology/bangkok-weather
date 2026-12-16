import type { ReactNode } from "react";

interface Item {
  title: string;
  body: ReactNode;
}

/** Everything the page says, in one language. */
export interface Content {
  lang: "en" | "th";
  title: string;
  description: string;
  /** The switch to the other language, named in that language. */
  otherLanguage: { lang: "en" | "th"; href: string; label: string };
  nav: { features: string; colours: string; start: string };
  theme: { light: string; dark: string; system: string };
  hero: {
    eyebrow: { lang: "en" | "th"; text: string };
    title: string;
    subtitle: string;
    get: string;
    github: string;
    alt: string;
    caption: string;
  };
  features: { title: string; items: Item[] };
  colours: {
    title: string;
    description: string;
    /** From the weakest echo to the strongest. */
    scale: { name: string; rain: string; dbz: string }[];
  };
  start: {
    title: string;
    description: string;
    steps: Item[];
    download: { title: string; body: string; button: string; releases: string };
    source: ReactNode;
    terminal: string;
  };
  footer: {
    project: string;
    source: string;
    issues: string;
    license: string;
    radar: string;
    radarSite: string;
    credit: string;
    legal: string;
  };
}
