"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const workRoutes = new Set(["/", "/t1", "/monadic", "/estudio-yellow"]);

export function NavLinks() {
  const pathname = usePathname();
  const items = [
    { href: "/#work", label: "Work", active: workRoutes.has(pathname), types: ["nav-back"] },
    { href: "/about", label: "About", active: pathname === "/about", types: ["nav-forward"] },
  ];

  return (
    <nav aria-label="Primary">
      <ul className="flex items-center gap-0.5 sm:gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              transitionTypes={item.types}
              aria-current={item.active ? "page" : undefined}
              className="relative inline-flex rounded-full px-3 py-2 text-[15px] text-ink-soft transition-colors duration-300 hover:text-ink aria-[current=page]:text-ink"
            >
              {item.label}
              <span
                aria-hidden
                className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-ink transition-[opacity,transform] duration-500 ease-out-expo ${
                  item.active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              />
            </Link>
          </li>
        ))}
        <li className="ml-1.5">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink py-2 pr-4 pl-3.5 text-[15px] font-medium text-paper transition-[background-color,transform] duration-300 hover:bg-ink-soft active:scale-[0.97]"
          >
            <span aria-hidden className="pulse-dot relative size-1.5 rounded-full bg-mint" />
            Let’s talk
          </a>
        </li>
      </ul>
    </nav>
  );
}
