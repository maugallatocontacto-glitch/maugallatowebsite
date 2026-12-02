import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckIcon } from "./icons";
import { Img } from "./img";
import { PageTransition } from "./page-transition";
import { Eyebrow, SectionHeading } from "./section-heading";
import { SiteCard } from "./site-card";
import { chip } from "./ui";
import { baseOpenGraph } from "@/data/site";
import { getCaseStudy, type CaseStudy } from "@/data/work";

export function caseStudyMetadata(slug: CaseStudy["slug"]): Metadata {
  const { study } = getCaseStudy(slug);
  const title = `${study.company} — ${study.title}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/${slug}` },
    openGraph: { ...baseOpenGraph, type: "article", title, description: study.summary, url: `/${slug}` },
  };
}

/** A two-column block: sticky label on the left, content on the right. */
function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="container-page mt-20 grid gap-6 sm:mt-28 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <Eyebrow as="h2">{label}</Eyebrow>
        </div>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

export function CaseStudyPage({ slug }: { slug: CaseStudy["slug"] }) {
  const { study, next, index } = getCaseStudy(slug);
  const accent = { "--accent": study.accentInk } as CSSProperties;

  const meta = [
    { label: "Role", value: study.role },
    { label: "Company", value: study.company },
    { label: "Timeline", value: study.period },
    { label: "Focus", value: study.tags.slice(0, 3).join(" · ") },
  ];

  return (
    <PageTransition>
      <main id="main" style={accent}>
        <div
          aria-hidden
          className="read-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-[linear-gradient(90deg,var(--color-mint),var(--color-sun))]"
        />

        {/* Intro */}
        <header className="container-page pt-28 sm:pt-36">
          <Link
            href="/#work"
            transitionTypes={["nav-back"]}
            className="fade-in group -ml-2 inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
            All work
          </Link>

          <p className="fade-in text-eyebrow mt-10 text-muted" style={{ "--d": "60ms" } as CSSProperties}>
            Case study {String(index + 1).padStart(2, "0")} <span className="mx-2 text-ink/25">/</span> {study.period}
          </p>
          <h1 className="text-display mt-5">
            <span className="hero-line" style={{ "--i": 0 } as CSSProperties}>
              <span>{study.company}</span>
            </span>
            <span className="hero-line" style={{ "--i": 1 } as CSSProperties}>
              <span className="accent text-ink-soft">{study.title}</span>
            </span>
          </h1>
          <p
            className="fade-in mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ "--d": "260ms" } as CSSProperties}
          >
            {study.intro}
          </p>

          <dl
            className="fade-in mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:grid-cols-4"
            style={{ "--d": "340ms" } as CSSProperties}
          >
            {meta.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="text-[15px] leading-snug font-medium sm:text-base">{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Cover — morphs from the card on the home page */}
        <div className="container-page mt-12 sm:mt-16">
          <ViewTransition name={`cover-${study.slug}`} share="morph" default="none">
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[16/9]"
              style={{ backgroundColor: study.accent }}
            >
              <Img
                name={study.cover}
                alt={`${study.company} logo`}
                fill
                preload
                sizes="(min-width: 1312px) 1232px, 94vw"
                className="object-cover"
              />
            </div>
          </ViewTransition>
        </div>

        <Block label="Overview">
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed" data-reveal>
            {study.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Block>

        <Block label="Key contributions">
          <ul className="grid gap-4 sm:grid-cols-2">
            {study.highlights.map((item, i) => (
              <li
                key={item.slice(0, 24)}
                data-reveal
                style={{ "--d": `${(i % 2) * 90}ms` } as CSSProperties}
                className="flex gap-4 rounded-3xl bg-surface p-6 ring-1 ring-line sm:p-7"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/25 text-ink">
                  <CheckIcon className="size-4" />
                </span>
                <p className="leading-relaxed text-ink-soft">{item}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Methodology">
          <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {study.methodology.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                style={{ "--d": `${(i % 3) * 90}ms` } as CSSProperties}
                className="group flex flex-col rounded-3xl border border-line p-6 transition-colors duration-500 hover:bg-surface sm:p-7"
              >
                <span aria-hidden className="accent text-4xl text-[var(--accent)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-[-0.01em]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Tools">
          <ul className="flex flex-wrap gap-2" data-reveal>
            {study.tools.map((tool) => (
              <li key={tool} className={`${chip} px-4 py-1.5 text-[15px]`}>
                {tool}
              </li>
            ))}
          </ul>
        </Block>

        {study.works.length > 0 ? (
          <section className="container-page mt-24 sm:mt-32" aria-labelledby="works-title">
            <SectionHeading
              id="works-title"
              eyebrow="Selected works"
              title={
                <>
                  Websites from <span className="accent">this chapter</span>
                </>
              }
              aside="Hover a screen to scroll through it. Each one opens the full project."
            />
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {study.works.map((site, i) => (
                <li key={site.href}>
                  <SiteCard site={site} delay={(i % 4) * 80} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Next case study */}
        <section className="container-page mt-24 mb-24 sm:mt-32 sm:mb-32" aria-label="Next case study">
          <Link
            href={`/${next.slug}`}
            transitionTypes={["nav-forward"]}
            data-reveal
            className="group grid overflow-hidden rounded-[32px] bg-surface ring-1 ring-line transition-shadow duration-700 hover:shadow-[0_40px_80px_-40px_rgb(19_23_16/0.35)] md:grid-cols-2"
          >
            <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
              <p className="text-eyebrow text-muted">Next case study</p>
              <div>
                <h2 className="text-title">{next.company}</h2>
                <p className="accent mt-2 text-2xl text-ink-soft sm:text-3xl">{next.title}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-[15px] font-medium">
                Read the case study
                <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </span>
            </div>
            <ViewTransition name={`cover-${next.slug}`} share="morph" default="none">
              <div
                className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[22rem]"
                style={{ backgroundColor: next.accent }}
              >
                <Img
                  name={next.cover}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 94vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
            </ViewTransition>
          </Link>
        </section>
      </main>
    </PageTransition>
  );
}
