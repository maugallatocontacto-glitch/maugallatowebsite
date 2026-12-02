import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowUpRight } from "./icons";
import { Img } from "./img";
import { chip } from "./ui";
import type { CaseStudy } from "@/data/work";

export function ProjectCard({ study, index, featured }: { study: CaseStudy; index: number; featured?: boolean }) {
  return (
    <article
      data-reveal
      className={featured ? "md:col-span-2" : ""}
      style={{ "--d": `${featured ? 0 : (index - 1) * 110}ms` } as CSSProperties}
    >
      <Link
        href={`/${study.slug}`}
        transitionTypes={["nav-forward"]}
        className="group block rounded-[28px] focus-visible:outline-offset-[6px]"
      >
        <ViewTransition name={`cover-${study.slug}`} share="morph" default="none">
          <div
            className={`relative overflow-hidden rounded-[28px] ${
              featured ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2.2/1]" : "aspect-[4/3]"
            }`}
            style={{ backgroundColor: study.accent }}
          >
            <Img
              name={study.cover}
              alt={`${study.company} logo`}
              fill
              sizes={featured ? "(min-width: 1312px) 1232px, 94vw" : "(min-width: 1312px) 605px, (min-width: 768px) 47vw, 94vw"}
              className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-surface text-ink shadow-[0_8px_24px_-8px_rgb(19_23_16/0.35)] transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-45 sm:top-5 sm:right-5 sm:size-12"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </ViewTransition>

        <div
          className={`mt-5 flex flex-col gap-4 sm:mt-6 ${
            featured ? "lg:flex-row lg:items-start lg:justify-between lg:gap-10" : ""
          }`}
        >
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-sm text-muted">
              <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden className="h-px w-6 bg-ink/20" />
              <span>{study.period}</span>
            </p>
            <h3 className="mt-2.5 text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-[1.75rem]">
              {study.company}
              <span className="text-muted"> — {study.title}</span>
            </h3>
            <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">{study.summary}</p>
          </div>
          <ul
            className={`flex shrink-0 flex-wrap gap-2 ${featured ? "lg:max-w-[17rem] lg:justify-end lg:pt-8" : ""}`}
            aria-label="Focus areas"
          >
            {study.tags.map((tag) => (
              <li key={tag} className={chip}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
