import { caseStudyOgAlt, caseStudyOgImage } from "@/lib/case-og";
import { ogContentType, ogSize } from "@/lib/og";

export const alt = caseStudyOgAlt("t1");
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return caseStudyOgImage("t1");
}
