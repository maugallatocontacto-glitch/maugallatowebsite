import { CaseStudyPage, caseStudyMetadata } from "@/components/case-study";

export const metadata = caseStudyMetadata("t1");

export default function Page() {
  return <CaseStudyPage slug="t1" />;
}
