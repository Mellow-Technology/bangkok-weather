import Link from "next/link";
import { Button } from "gui-mellow/Button";
import { Card } from "gui-mellow/Card";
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
import type { Content } from "@/content/types";
import { Logo } from "./Logo";
import styles from "./HomePage.module.scss";
import widget from "./widget.jpg";

const REPO = "https://github.com/Mellow-Technology/bangkok-weather";
const RELEASES = `${REPO}/releases`;
// The file name carries no version, so this always fetches the newest.
const DOWNLOAD = `${RELEASES}/latest/download/Bangkok-Radar-macos.zip`;
const RADAR = "https://weather.bangkok.go.th/Radar/";

// The radar image's own colours, weakest echo first, matching `colours.scale`.
const ECHOES = ["#00c800", "#f5f500", "#f0a000", "#e60000", "#ff00ff"];

function Brand() {
  return (
    <a href="#top" className={styles.brand}>
      <Logo />
      Bangkok Radar
    </a>
  );
}

export function HomePage({ content }: { content: Content }) {
  const { otherLanguage, nav, theme, hero, features, colours, start, footer } = content;

  return (
    <>
      <SiteHeader
        brand={<Brand />}
        items={[
          { href: "#features", label: nav.features },
          { href: "#colours", label: nav.colours },
          { href: "#get-started", label: nav.start },
        ]}
        actions={
          <>
            <Link
              href={otherLanguage.href}
              lang={otherLanguage.lang}
              hrefLang={otherLanguage.lang}
              className={styles.language}
            >
              {otherLanguage.label}
            </Link>
            <span className={styles.wideOnly}>
              <ThemeToggle labels={theme} />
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
          eyebrow={
            <span className={styles.kicker} lang={hero.eyebrow.lang}>
              {hero.eyebrow.text}
            </span>
          }
          title={hero.title}
          subtitle={hero.subtitle}
          actions={
            <>
              <Button href="#get-started" size="lg">
                {hero.get}
              </Button>
              <Button href={REPO} variant="secondary" size="lg">
                {hero.github}
              </Button>
            </>
          }
        >
          <figure className={styles.widget}>
            <img src={widget.src} width={widget.width} height={widget.height} alt={hero.alt} />
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </Hero>

        <Section id="features" size="wide" title={features.title}>
          <FeatureGrid min="min(400px, 100%)">
            {features.items.map(({ title, body }) => (
              <Feature key={title} title={title}>
                {body}
              </Feature>
            ))}
          </FeatureGrid>
        </Section>

        <Section id="colours" size="wide" title={colours.title} description={colours.description}>
          <ol className={styles.scale}>
            {colours.scale.map(({ name, rain, dbz }, i) => (
              <li key={name} style={vars({ "--echo": ECHOES[i] })}>
                <strong>{name}</strong>
                <span>{rain}</span>
                <span>{dbz}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="get-started" size="wide" title={start.title} description={start.description}>
          <div className={styles.split}>
            <Steps steps={start.steps} />
            <div className={styles.download}>
              <Card
                icon={<Logo size={40} />}
                title={start.download.title}
                footer={<a href={RELEASES}>{start.download.releases}</a>}
              >
                <p>{start.download.body}</p>
                <div className={styles.downloadAction}>
                  <Button href={DOWNLOAD}>{start.download.button}</Button>
                </div>
              </Card>
              <p className={styles.fromSource}>{start.source}</p>
              <Terminal
                label={start.terminal}
                lines={[
                  "git clone https://github.com/Mellow-Technology/bangkok-weather",
                  "cd bangkok-weather",
                  "./build.sh",
                  "open build",
                ]}
              />
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter
        brand={<Brand />}
        columns={[
          {
            heading: footer.project,
            links: [
              { href: REPO, label: footer.source },
              { href: `${REPO}/issues`, label: footer.issues },
              { href: `${REPO}/blob/main/COPYING.LESSER`, label: footer.license },
            ],
          },
          {
            heading: footer.radar,
            links: [{ href: RADAR, label: footer.radarSite }],
          },
        ]}
      >
        <p>{footer.credit}</p>
        <p>{footer.legal}</p>
        <p>
          <Credit lang="en" />
        </p>
      </SiteFooter>
    </>
  );
}
