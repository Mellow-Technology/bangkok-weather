import { Button } from "gui-mellow/Button";
import { Credit } from "gui-mellow/Credit";
import { Feature, FeatureGrid } from "gui-mellow/FeatureGrid";
import { Hero } from "gui-mellow/Hero";
import { Section } from "gui-mellow/Section";
import { SiteFooter } from "gui-mellow/SiteFooter";
import { SiteHeader } from "gui-mellow/SiteHeader";
import { Steps } from "gui-mellow/Steps";
import { Terminal } from "gui-mellow/Terminal";
import { ThemeToggle } from "gui-mellow/ThemeToggle";
import { vars } from "gui-mellow/utils";
import { Logo } from "@/components/Logo";
import styles from "./page.module.scss";
import widget from "./widget.jpg";

const REPO = "https://github.com/Mellow-Technology/bangkok-weather";
const RADAR = "https://weather.bangkok.go.th/Radar/";

// The radar image's own colours. Rain strengths are the usual rough reading of dBZ.
const SCALE = [
  { echo: "#00c800", name: "Green", dbz: "Up to about 30 dBZ", rain: "Light rain" },
  { echo: "#f5f500", name: "Yellow", dbz: "About 30 to 36 dBZ", rain: "Moderate rain" },
  { echo: "#f0a000", name: "Orange", dbz: "About 36 to 46 dBZ", rain: "Heavy rain" },
  { echo: "#e60000", name: "Red", dbz: "About 46 to 56 dBZ", rain: "Very heavy rain, likely a thunderstorm" },
  { echo: "#ff00ff", name: "Magenta", dbz: "Above about 56 dBZ", rain: "A severe storm, possibly with hail" },
];

function Kicker({ children, lang }: { children: React.ReactNode; lang?: string }) {
  return (
    <span className={styles.kicker} lang={lang}>
      {children}
    </span>
  );
}

function Brand() {
  return (
    <a href="#top" className={styles.brand}>
      <Logo />
      Bangkok Radar
    </a>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader
        brand={<Brand />}
        items={[
          { href: "#features", label: "Features" },
          { href: "#colours", label: "Reading the colours" },
          { href: "#get-started", label: "Get started" },
        ]}
        actions={
          <>
            <span className={styles.wideOnly}>
              <ThemeToggle />
            </span>
            <span className={styles.wideOnly}>
              <Button href={REPO} variant="secondary" size="sm">
                GitHub
              </Button>
            </span>
          </>
        }
      />

      <main id="top">
        <Hero
          align="center"
          eyebrow={<Kicker lang="th">ฝนจะตกไหม</Kicker>}
          title="Will it rain in Bangkok?"
          subtitle="Glance at your desktop and see. Bangkok Radar is a small Mac widget that shows the city's latest weather radar image, and keeps it up to date."
          actions={
            <>
              <Button href="#get-started" size="lg">
                Get the widget
              </Button>
              <Button href={REPO} variant="secondary" size="lg">
                View on GitHub
              </Button>
            </>
          }
        >
          <figure className={styles.widget}>
            <img
              src={widget.src}
              width={widget.width}
              height={widget.height}
              alt="The widget: a radar map of Bangkok and the Gulf of Thailand, with green, yellow and red patches of rain to the west of the city."
            />
            <figcaption>The widget on 16 December 2026, with rain to the west of the city.</figcaption>
          </figure>
        </Hero>

        <Section id="features" size="wide" title="It stays on the desktop, out of your way">
          <FeatureGrid min="min(400px, 100%)">
            <Feature title="Always recent">
              It checks for a new image every five minutes and whenever your Mac wakes. If you&apos;re offline it keeps
              the last one and tries again every minute.
            </Feature>
            <Feature title="Behind your windows">
              It sits just above your desktop icons, on every space. Drag it anywhere and drag an edge to resize it; it
              remembers where you left it.
            </Feature>
            <Feature title="Two radar stations">
              Right-click to switch between Nong Chok, east of the city, and Nong Khaem, to the west. Both are shown in
              high resolution.
            </Feature>
            <Feature title="Light on your Mac">
              A native app with no browser inside. It uses about 35 MB of memory and no processor time between refreshes.
            </Feature>
          </FeatureGrid>
        </Section>

        <Section
          id="colours"
          size="wide"
          title="Reading the colours"
          description="Each patch is rain the radar can see. The colour shows how strongly it reflects the signal, measured in dBZ: the higher the number, the harder it's raining."
        >
          <ol className={styles.scale}>
            {SCALE.map(({ echo, name, dbz, rain }) => (
              <li key={name} style={vars({ "--echo": echo })}>
                <strong>{name}</strong>
                <span>{rain}</span>
                <span>{dbz}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="get-started"
          size="wide"
          title="Get started"
          description={
            <>
              You&apos;ll need macOS 14 or later and Apple&apos;s free command line tools. If you don&apos;t have them,
              run <code className={styles.command}>xcode-select --install</code> first.
            </>
          }
        >
          <div className={styles.split}>
            <Steps
              steps={[
                { title: "Build it", body: "Run these commands in Terminal. It takes less than a minute." },
                {
                  title: "Move it to Applications",
                  body: (
                    <>
                      Drag <strong>Bangkok Radar</strong> from the <code>build</code> folder into Applications, then open
                      it.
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
              ]}
            />
            <Terminal
              label="Terminal"
              lines={[
                "git clone https://github.com/Mellow-Technology/bangkok-weather",
                "cd bangkok-weather",
                "./build.sh",
                "open build",
              ]}
            />
          </div>
        </Section>
      </main>

      <SiteFooter
        brand={<Brand />}
        columns={[
          {
            heading: "Project",
            links: [
              { href: REPO, label: "Source code" },
              { href: `${REPO}/issues`, label: "Issues" },
              { href: `${REPO}/blob/main/COPYING.LESSER`, label: "License" },
            ],
          },
          {
            heading: "Radar",
            links: [{ href: RADAR, label: "Bangkok weather radar" }],
          },
        ]}
      >
        <p>
          Radar images come from the Bangkok Metropolitan Administration&apos;s Drainage and Sewerage Department. This
          project isn&apos;t affiliated with or endorsed by them.
        </p>
        <p>Free and open source under the LGPL-3.0. © 2026 Mellow Technology.</p>
        <p>
          <Credit />
        </p>
      </SiteFooter>
    </>
  );
}
