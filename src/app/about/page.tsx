import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BehanceIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Img } from "@/components/img";
import { PageTransition } from "@/components/page-transition";
import { Eyebrow } from "@/components/section-heading";
import { arrowNudge, btnPrimary, btnSecondary, chip } from "@/components/ui";
import { baseOpenGraph, education, experience, languages, site, skills } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mauricio Gallardo is a UX/UI Designer and Product Manager with 5+ years designing website builder platforms, design systems and e-commerce experiences.",
  alternates: { canonical: "/about" },
  openGraph: {
    ...baseOpenGraph,
    url: "/about",
    title: "About · Mauricio Gallardo",
    description: "UX/UI Designer and Product Manager with 5+ years designing website builder platforms.",
  },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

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

export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main" className="pb-24 sm:pb-32">
        <section className="container-page grid items-start gap-12 pt-28 sm:pt-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="fade-in text-eyebrow text-muted">About me</p>
            <h1 className="text-display mt-5">
              <span className="hero-line" style={{ "--i": 0 } as CSSProperties}>
                <span>Designer by training,</span>
              </span>
              <span className="hero-line" style={{ "--i": 1 } as CSSProperties}>
                <span>
                  <span className="accent">product builder</span>
                </span>
              </span>
              <span className="hero-line" style={{ "--i": 2 } as CSSProperties}>
                <span>by practice.</span>
              </span>
            </h1>

            <div className="fade-in mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft" style={delay(320)}>
              <p>
                I’m Mauricio — Mau for short — a UX/UI Designer and Product Manager specialized in AI-enhanced
                website builder platforms, with 5+ years leading UX strategy, design systems and cross-functional teams.
              </p>
              <p>
                Trained as an Industrial Designer at Tecnológico de Monterrey, I care about structure, details and how
                things actually get built. I work closely with engineering, and I bring AI tools like AWS, Claude,
                ChatGPT and Midjourney into the workflow to move faster from idea to shipped product.
              </p>
              <p>
                What drives me: building intuitive, modular tools that empower people to create high-quality websites
                with ease. Beyond product work, photography, video and motion graphics shape how I think about
                composition and visual storytelling.
              </p>
            </div>

            <div className="fade-in mt-10 flex flex-wrap gap-3" style={delay(420)}>
              <a href={`mailto:${site.email}`} className={btnPrimary}>
                <MailIcon className="size-4" />
                Email me
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                <LinkedInIcon className="size-4" />
                LinkedIn
                <ArrowUpRight className={arrowNudge} />
              </a>
              <a href={site.links.behance} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                <BehanceIcon className="size-4" />
                Behance
                <ArrowUpRight className={arrowNudge} />
              </a>
            </div>
          </div>

          <figure className="fade-in lg:col-span-5 lg:mt-4" style={delay(200)}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-surface ring-1 ring-line">
              <Img
                name="portrait"
                alt="Mauricio Gallardo smiling, in front of a colorful circle"
                fill
                preload
                sizes="(min-width: 1312px) 500px, (min-width: 1024px) 38vw, 94vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-sm text-muted">
              <span>{site.name}</span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-mint-deep" />
                Based in {site.location}
              </span>
            </figcaption>
          </figure>
        </section>

        <Block label="Experience">
          <ol className="border-t border-line">
            {experience.map((job, i) => (
              <li key={job.period} data-reveal style={delay(i * 70)} className="border-b border-line py-6 sm:py-7">
                <div className="grid gap-2 sm:grid-cols-12 sm:gap-6">
                  <p className="text-sm text-muted tabular-nums sm:col-span-4">{job.period}</p>
                  <div className="sm:col-span-8">
                    <h3 className="text-lg leading-snug font-medium tracking-[-0.01em]">{job.role}</h3>
                    <p className="text-muted">{job.company}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{job.summary}</p>
                    {job.href ? (
                      <Link
                        href={job.href}
                        transitionTypes={["nav-forward"]}
                        className="group mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium"
                      >
                        <span className="link-underline">Read the case study</span>
                        <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Skills">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {skills.map((group, i) => (
              <div key={group.group} data-reveal style={delay((i % 2) * 90)}>
                <h3 className="font-medium">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className={chip}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Education">
          <ul className="grid gap-4 sm:grid-cols-3">
            {education.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                style={delay(i * 90)}
                className="flex flex-col rounded-3xl bg-surface p-6 ring-1 ring-line"
              >
                <span className="text-sm text-muted tabular-nums">{item.period}</span>
                <h3 className="mt-6 leading-snug font-medium">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{item.place}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Languages & contact">
          <div className="grid gap-4 sm:grid-cols-2" data-reveal>
            <dl className="rounded-3xl border border-line p-6">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="font-medium">{lang.name}</dt>
                  <dd className="text-right text-[15px] text-ink-soft">{lang.level}</dd>
                </div>
              ))}
            </dl>
            <dl className="rounded-3xl border border-line p-6">
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="font-medium">Email</dt>
                <dd className="min-w-0 text-[15px]">
                  <a href={`mailto:${site.email}`} className="link-underline break-all text-ink-soft hover:text-ink">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="font-medium">Phone</dt>
                <dd className="text-[15px]">
                  <a href={site.phone.href} className="link-underline text-ink-soft hover:text-ink">
                    {site.phone.label}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Block>
      </main>
    </PageTransition>
  );
}
