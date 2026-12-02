import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study";

export const metadata = caseStudyMetadata("monadic");

export default function Page() {
  return <CaseStudyPage slug="monadic" />;
}
