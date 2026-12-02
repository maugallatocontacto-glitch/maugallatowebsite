import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Shared renderer for the social-preview images (opengraph-image.tsx files). */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const root = process.cwd();
const [geist, instrument, logo] = await Promise.all([
  readFile(join(root, "assets/fonts/geist-medium.woff")),
  readFile(join(root, "assets/fonts/instrument-serif-italic.woff")),
  readFile(join(root, "assets/source/logo.svg"), "base64"),
]);

export function renderOg({
  eyebrow,
  title,
  accentTitle,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  /** Second line of the title, set in serif italic. */
  accentTitle?: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#f5f4ef",
          color: "#131710",
          fontFamily: "Geist",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage:
              "radial-gradient(circle at 84% 18%, rgba(0,243,190,0.5), rgba(0,243,190,0) 34%), radial-gradient(circle at 62% 42%, rgba(255,214,41,0.55), rgba(255,214,41,0) 26%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/svg+xml;base64,${logo}`} width={44} height={60} alt="" />
          <span style={{ fontSize: 30, letterSpacing: -0.5 }}>Mauricio Gallardo</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "#61665d" }}>
            {eyebrow}
          </span>
          <span style={{ marginTop: 22, fontSize: 80, letterSpacing: -3.5, lineHeight: 1, maxWidth: 1000 }}>
            {title}
          </span>
          {accentTitle ? (
            <span
              style={{
                marginTop: 8,
                fontFamily: "Instrument Serif",
                fontSize: 84,
                letterSpacing: -1.5,
                lineHeight: 1,
                color: "#343a31",
              }}
            >
              {accentTitle}
            </span>
          ) : null}
          {subtitle ? (
            <span style={{ marginTop: 26, fontSize: 28, lineHeight: 1.35, color: "#343a31", maxWidth: 920 }}>
              {subtitle}
            </span>
          ) : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#61665d" }}>
          <span>maugallato.com</span>
          <span>UX/UI Designer &amp; Product Manager</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: geist, weight: 500, style: "normal" },
        { name: "Instrument Serif", data: instrument, weight: 400, style: "normal" },
      ],
    },
  );
}
