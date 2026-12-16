import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  title: "Bangkok Radar · Live rain radar on your Mac desktop",
  description:
    "A small macOS desktop widget that shows the latest Bangkok weather radar image and refreshes itself every five minutes. Free and open source.",
  otherLanguage: { lang: "th", href: "/th/", label: "ไทย" },
  nav: { features: "Features", colours: "Reading the colours", start: "Get started" },
  theme: { light: "Light", dark: "Dark", system: "Auto" },
  hero: {
    eyebrow: { lang: "th", text: "ฝนจะตกไหม" },
    title: "Will it rain in Bangkok?",
    subtitle:
      "Glance at your desktop and see. Bangkok Radar is a small Mac widget that shows the city's latest weather radar image, and keeps it up to date.",
    get: "Get the widget",
    github: "View on GitHub",
    alt: "The widget: a radar map of Bangkok and the Gulf of Thailand, with green, yellow and red patches of rain to the west of the city.",
    caption: "The widget on 16 December 2026, with rain to the west of the city.",
  },
  features: {
    title: "It stays on the desktop, out of your way",
    items: [
      {
        title: "Always recent",
        body: "It checks for a new image every five minutes and whenever your Mac wakes. If you're offline it keeps the last one and tries again every minute.",
      },
      {
        title: "Behind your windows",
        body: "It sits just above your desktop icons, on every space. Drag it anywhere and drag an edge to resize it; it remembers where you left it.",
      },
      {
        title: "Two radar stations",
        body: "Right-click to switch between Nong Chok, east of the city, and Nong Khaem, to the west. Both are shown in high resolution.",
      },
      {
        title: "Light on your Mac",
        body: "A native app with no browser inside. It uses about 35 MB of memory and no processor time between refreshes.",
      },
    ],
  },
  colours: {
    title: "Reading the colours",
    description:
      "Each patch is rain the radar can see. The colour shows how strongly it reflects the signal, measured in dBZ: the higher the number, the harder it's raining.",
    scale: [
      { name: "Green", rain: "Light rain", dbz: "Up to about 30 dBZ" },
      { name: "Yellow", rain: "Moderate rain", dbz: "About 30 to 36 dBZ" },
      { name: "Orange", rain: "Heavy rain", dbz: "About 36 to 46 dBZ" },
      { name: "Red", rain: "Very heavy rain, likely a thunderstorm", dbz: "About 46 to 56 dBZ" },
      { name: "Magenta", rain: "A severe storm, possibly with hail", dbz: "Above about 56 dBZ" },
    ],
  },
  start: {
    title: "Get started",
    description: "Bangkok Radar is free for Macs with macOS 14 or later, Apple silicon or Intel.",
    steps: [
      {
        title: "Download and install",
        body: (
          <>
            Unzip <code>Bangkok-Radar-macos.zip</code> and drag <strong>Bangkok Radar</strong> into your Applications
            folder.
          </>
        ),
      },
      {
        title: "Open it the first time",
        body: (
          <>
            Bangkok Radar isn&apos;t notarized by Apple yet, so the first time you open it macOS says it can&apos;t check
            it for malware. Click <strong>Done</strong>, then go to{" "}
            <strong>System Settings → Privacy &amp; Security</strong>, scroll down and click{" "}
            <strong>Open Anyway</strong> beside Bangkok Radar. You only need to do this once.
          </>
        ),
      },
      {
        title: "Keep it there",
        body: (
          <>
            Right-click the widget and choose <strong>Open at Login</strong>.
          </>
        ),
      },
    ],
    download: {
      title: "Bangkok Radar for Mac",
      body: "The newest version, ready to drag into Applications.",
      button: "Download for Mac",
      releases: "Release notes and older versions",
    },
    source: (
      <>
        Rather build it yourself? With Apple&apos;s command line tools installed (<code>xcode-select --install</code>):
      </>
    ),
    terminal: "Terminal",
  },
  footer: {
    project: "Project",
    source: "Source code",
    issues: "Issues",
    license: "License",
    radar: "Radar",
    radarSite: "Bangkok weather radar",
    credit:
      "Radar images come from the Bangkok Metropolitan Administration's Drainage and Sewerage Department. This project isn't affiliated with or endorsed by them.",
    legal: "Free and open source under the LGPL-3.0. © 2026 Mellow Technology.",
  },
};
