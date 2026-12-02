import type { CSSProperties } from "react";
import { CopyEmail } from "./copy-email";
import { ArrowUp, ArrowUpRight, BehanceIcon, InstagramIcon, LinkedInIcon } from "./icons";
import { LogoMark } from "./logo-mark";
import { arrowNudge } from "./ui";
import { site } from "@/data/site";

const socials = [
  { label: "LinkedIn", handle: "Mauricio Gallardo Torres", href: site.links.linkedin, Icon: LinkedInIcon },
  { label: "Behance", handle: "mauricigallard11", href: site.links.behance, Icon: BehanceIcon },
  { label: "Instagram", handle: "@maugallato", href: site.links.instagram, Icon: InstagramIcon },
];

/** Contact call-to-action + site footer, shared by every page (rendered in the root layout). */
export function ContactSection() {
  return (
    <div className="relative isolate overflow-hidden bg-ink text-paper">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="glow glow-a -right-48 -bottom-48 h-[42rem] w-[42rem] [--glow-color:rgb(0_243_190/0.22)]" />
        <div className="glow glow-b right-[30%] -bottom-64 h-[32rem] w-[32rem] [--glow-color:rgb(255_214_41/0.16)]" />
      </div>

      <section id="contact" aria-label="Contact" className="container-page pt-24 pb-16 sm:pt-32 sm:pb-20">
        <p className="text-eyebrow flex items-center gap-3 text-mint" data-reveal>
          <span className="h-px w-8 bg-mint/60" />
          Contact
        </p>
        <h2 className="text-display mt-6 max-w-5xl" data-reveal style={{ "--d": "80ms" } as CSSProperties}>
          Let’s build something people <span className="accent text-sun">love</span> to use.
        </h2>

        <div className="mt-12 sm:mt-16" data-reveal style={{ "--d": "160ms" } as CSSProperties}>
          <a
            href={`mailto:${site.email}`}
            className="link-underline text-[clamp(1.25rem,0.9rem+2.4vw,2.75rem)] font-medium tracking-tight break-all"
          >
            {site.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[15px] font-medium text-ink transition-[background-color,transform] duration-300 hover:bg-sun active:scale-[0.97]"
            >
              Send an email
              <ArrowUpRight className={arrowNudge} />
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>

        <ul className="mt-20 grid border-t border-paper/10 sm:grid-cols-3">
          {socials.map(({ label, handle, href, Icon }) => (
            <li key={label} className="border-b border-paper/10 sm:border-b-0 sm:not-last:border-r">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-6 transition-colors duration-300 hover:text-mint sm:px-6 sm:first:pl-0"
              >
                <Icon className="size-5 shrink-0 opacity-80" />
                <span className="min-w-0">
                  <span className="block font-medium">{label}</span>
                  <span className="block truncate text-sm text-paper/55">{handle}</span>
                </span>
                <ArrowUpRight className={`ml-auto ${arrowNudge}`} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-paper/10">
        <div className="container-page flex flex-col gap-4 py-8 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark id="footer-logo" className="h-6 w-auto" />
            <p>
              © {process.env.BUILD_YEAR} {site.name}. Designed &amp; built by {site.handle}.
            </p>
          </div>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-paper">
            Back to top
            <ArrowUp className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
