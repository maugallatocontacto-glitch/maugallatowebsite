import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Mauricio Gallardo — UX/UI Designer & Product Manager";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Portfolio",
    title: "I design website builders",
    accentTitle: "and the brands that live on them.",
  });
}
