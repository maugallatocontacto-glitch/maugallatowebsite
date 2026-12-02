import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { Img } from "@/components/img";
import { PageTransition } from "@/components/page-transition";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SiteCard } from "@/components/site-card";
import { btnPrimary, btnSecondary } from "@/components/ui";
import { experience, site } from "@/data/site";
import { brandSites, caseStudies } from "@/data/work";

const stats = [
  { value: "5+", label: "Years designing digital products" },
  { value: "2", label: "Website-builder platforms" },
  { value: "8", label: "Brand e-commerce sites featured" },
  { value: "4", label: "AI services integrated at T1" },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <PageTransition>
      <main id="main">
        {/* ───────────── Hero ───────────── */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-28">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="glow glow-a -top-48 -right-40 h-[36rem] w-[36rem] [--glow-color:rgb(0_243_190/0.42)] sm:h-[50rem] sm:w-[50rem]" />
            <div className="glow glow-b top-16 right-[18%] h-[26rem] w-[26rem] [--glow-color:rgb(255_214_41/0.5)] sm:h-[36rem] sm:w-[36rem]" />
            <div className="absolute inset-0 bg-[radial-gradient(rgb(19_23_16/0.09)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,black,transparent)] bg-[size:22px_22px]" />
          </div>

          <div className="container-page">
            <div className="fade-in flex items-center gap-3.5" style={delay(0)}>
              <Img
                name="avatar"
                alt="Portrait of Mauricio Gallardo"
                sizes="48px"
                loading="eager"
                className="size-12 rounded-full object-cover ring-[3px] ring-surface shadow-[0_6px_20px_-8px_rgb(19_23_16/0.45)]"
              />
              <div className="text-[15px] leading-tight">
                <p className="font-medium">{site.name}</p>
                <p className="mt-0.5 text-muted">{site.role}</p>
              </div>
              <span className="ml-1 hidden items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[13px] text-ink-soft backdrop-blur sm:inline-flex">
                <span aria-hidden className="pulse-dot relative size-1.5 rounded-full bg-mint-deep" />
                Based in {site.location}
              </span>
            </div>

            <h1 className="text-display mt-10 sm:mt-12">
              <span className="hero-line" style={{ "--i": 0 } as CSSProperties}>
                <span>
                  I design <span className="accent">website builders</span>
                </span>
              </span>
              <span className="hero-line" style={{ "--i": 1 } as CSSProperties}>
                <span>and the brands that</span>
              </span>
              <span className="hero-line" style={{ "--i": 2 } as CSSProperties}>
                <span>live on them.</span>
              </span>
            </h1>

            <div className="mt-10 grid items-end gap-8 sm:mt-12 lg:grid-cols-12">
              <p className="fade-in max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl lg:col-span-7" style={delay(380)}>
                UX/UI Designer and Product Manager with 5+ years leading UX strategy, template systems and AI-powered
                workflows at <strong className="font-medium text-ink">T1</strong> and{" "}
                <strong className="font-medium text-ink">Monadic</strong> — from discovery to shipped product.
              </p>
              <div className="fade-in flex flex-wrap gap-3 lg:col-span-5 lg:justify-end" style={delay(480)}>
                <a href="#work" className={btnPrimary}>
                  View selected work
                  <ArrowDown className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
                </a>
                <a href="#contact" className={btnSecondary}>
                  Get in touch
                </a>
              </div>
            </div>

            <dl className="fade-in mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-20 lg:grid-cols-4" style={delay(580)}>
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="max-w-[14rem] text-sm leading-snug text-muted">{stat.label}</dt>
                  <dd className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ───────────── Case studies ───────────── */}
        <section id="work" aria-labelledby="work-title" className="container-page py-20 sm:py-28">
          <SectionHeading
            id="work-title"
            eyebrow="Selected work"
            title={
              <>
                Case studies from <span className="accent">product teams</span>
              </>
            }
            aside="Three chapters, from web design to leading a site-builder platform."
          />
          <div className="mt-12 grid gap-x-6 gap-y-16 sm:mt-16 md:grid-cols-2">
            {caseStudies.map((study, i) => (
              <ProjectCard key={study.slug} study={study} index={i} featured={i === 0} />
            ))}
          </div>
        </section>

        {/* ───────────── Brand websites ───────────── */}
        <section aria-labelledby="brands-title" className="border-y border-line bg-paper-deep/60 py-20 sm:py-28">
          <div className="container-page">
            <SectionHeading
              id="brands-title"
              eyebrow="Brand websites"
              title={
                <>
                  E-commerce sites for <span className="accent">real brands</span>
                </>
              }
              aside={
                <>
                  <span className="hidden [@media(hover:hover)]:inline">Hover a screen to scroll through it. </span>
                  Each one opens the full project on Behance.
                </>
              }
            />
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:gap-x-6 lg:grid-cols-4">
              {brandSites.map((brand, i) => (
                <li key={brand.href}>
                  <SiteCard site={brand} delay={(i % 4) * 80} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── Experience ───────────── */}
        <section aria-labelledby="experience-title" className="container-page py-20 sm:py-28">
          <SectionHeading
            id="experience-title"
            eyebrow="Experience"
            title={
              <>
                Where I’ve been <span className="accent">building</span>
              </>
            }
          />
          <ol className="mt-12 border-t border-line sm:mt-16">
            {experience.map((job, i) => (
              <li key={job.period} data-reveal style={delay(i * 70)} className="border-b border-line">
                <Link
                  href={job.href ?? "/about"}
                  transitionTypes={["nav-forward"]}
                  className="group -mx-3 grid gap-2 rounded-2xl px-3 py-6 transition-colors duration-500 hover:bg-surface/70 sm:-mx-5 sm:px-5 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
                >
                  <span className="text-sm text-muted tabular-nums md:col-span-3">{job.period}</span>
                  <span className="md:col-span-4">
                    <span className="block text-lg leading-snug font-medium tracking-[-0.01em]">{job.role}</span>
                    <span className="text-muted">{job.company}</span>
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink-soft md:col-span-4">{job.summary}</span>
                  <span className="hidden justify-end md:col-span-1 md:flex">
                    <ArrowRight className="size-5 -translate-x-2 text-muted opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-x-0 group-hover:text-ink group-hover:opacity-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-10" data-reveal>
            <Link href="/about" transitionTypes={["nav-forward"]} className={btnSecondary}>
              More about me
              <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
