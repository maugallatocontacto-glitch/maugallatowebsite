import Link from "next/link";
import { LogoMark } from "./logo-mark";
import { NavLinks } from "./nav-links";
import { site } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: "site-header" }}>
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="group -ml-1 flex items-center gap-2.5 rounded-full p-1 pr-2"
          aria-label={`${site.name} — home`}
        >
          <LogoMark
            id="header-logo"
            className="h-8 w-auto transition-transform duration-700 ease-out-expo group-hover:-rotate-[8deg] group-hover:scale-110"
          />
          <span className="hidden text-[15px] font-medium tracking-tight xs:block">{site.name}</span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
