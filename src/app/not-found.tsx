import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-[70dvh] flex-col justify-center pt-32 pb-24">
      <p className="text-eyebrow text-muted">Error 404</p>
      <h1 className="text-display mt-5 max-w-4xl">
        This page took a <span className="accent">different route.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-soft">
        The link may be old or mistyped. The work is still here, though.
      </p>
      <div className="mt-10">
        <Link href="/" className={btnPrimary}>
          <ArrowLeft className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-0.5" />
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
