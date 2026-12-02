import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "h2";
}) {
  return (
    <Tag className={`text-eyebrow flex items-center gap-3 text-muted ${className}`}>
      <span aria-hidden className="h-px w-8 bg-ink/30" />
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  aside,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="text-title mt-5 max-w-3xl">
          {title}
        </h2>
      </div>
      {aside ? <div className="max-w-xs text-[15px] text-muted md:pb-1 md:text-right">{aside}</div> : null}
    </div>
  );
}
