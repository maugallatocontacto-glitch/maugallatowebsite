"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";
import { btnOnDark } from "./ui";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" onClick={copy} className={btnOnDark}>
      <span className="relative grid size-4 place-items-center">
        <CopyIcon
          className={`absolute size-4 transition-[opacity,transform] duration-300 ${copied ? "scale-50 opacity-0" : ""}`}
        />
        <CheckIcon
          className={`absolute size-4 text-mint transition-[opacity,transform] duration-300 ${
            copied ? "" : "scale-50 opacity-0"
          }`}
        />
      </span>
      <span aria-live="polite">{copied ? "Copied to clipboard" : "Copy email"}</span>
    </button>
  );
}
