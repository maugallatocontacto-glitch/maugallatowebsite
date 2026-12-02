import { renderOg } from "./og";
import { getCaseStudy, type CaseStudy } from "@/data/work";

export function caseStudyOgImage(slug: CaseStudy["slug"]) {
  const { study, index } = getCaseStudy(slug);
  return renderOg({
    eyebrow: `Case study ${String(index + 1).padStart(2, "0")} · ${study.period}`,
    title: study.company,
    accentTitle: study.title,
    subtitle: study.role,
  });
}

export function caseStudyOgAlt(slug: CaseStudy["slug"]) {
  const { study } = getCaseStudy(slug);
  return `${study.company} — ${study.title}, a case study by Mauricio Gallardo`;
}
