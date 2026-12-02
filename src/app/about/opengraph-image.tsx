import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "About Mauricio Gallardo";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "About me",
    title: "Designer by training,",
    accentTitle: "product builder by practice.",
  });
}
