import type { CSSProperties } from "react";
import { ArrowUpRight } from "./icons";
import { Img, imageRatio } from "./img";
import { arrowNudge } from "./ui";
import type { BrandSite } from "@/data/work";

/** Frame is 3:4, so it shows the top of the (much taller) mobile screenshot. */
const FRAME_RATIO = 4 / 3;

/**
 * A brand website shown as a phone screen. On hover the long screenshot
 * scrolls down inside the frame (pure CSS transform, see `.site-pan`).
 */
export function SiteCard({ site, delay = 0 }: { site: BrandSite; delay?: number }) {
  // How far to move the screenshot (as % of its own height) to reveal its bottom.
  const pan = (1 - FRAME_RATIO / imageRatio(site.screenshot)) * -100;

  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      className="site-card group block rounded-[22px] focus-visible:outline-offset-[6px]"
      style={{ "--d": `${delay}ms`, "--pan": `${pan.toFixed(2)}%` } as CSSProperties}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-surface shadow-[0_1px_2px_rgb(19_23_16/0.06),0_24px_48px_-28px_rgb(19_23_16/0.4)] ring-1 ring-line transition-[transform,box-shadow] duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-[0_1px_2px_rgb(19_23_16/0.06),0_36px_64px_-28px_rgb(19_23_16/0.5)]">
        <div className="site-pan will-change-transform">
          <Img
            name={site.screenshot}
            alt={`${site.name} website on mobile`}
            sizes="(min-width: 1312px) 296px, (min-width: 1024px) 23vw, 46vw"
            className="block h-auto w-full"
          />
        </div>
        <span className="absolute top-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-paper opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
          {site.linkLabel}
        </span>
      </div>

      <div className="mt-3.5 flex items-center gap-3 sm:mt-4">
        {site.logo ? (
          <Img
            name={site.logo}
            alt=""
            sizes="40px"
            className="hidden size-9 shrink-0 rounded-[10px] object-cover ring-1 ring-line sm:block"
          />
        ) : null}
        <div className="min-w-0">
          <p className="leading-tight font-medium sm:truncate">{site.name}</p>
          <p className="mt-1 text-[13px] leading-snug text-muted sm:mt-0.5 sm:truncate">{site.context}</p>
        </div>
        <ArrowUpRight className={`ml-auto hidden shrink-0 text-muted group-hover:text-ink sm:block ${arrowNudge}`} />
      </div>
      <span className="sr-only">View on {site.linkLabel} (opens in a new tab)</span>
    </a>
  );
}
