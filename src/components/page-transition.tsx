import { ViewTransition, type ReactNode } from "react";

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "page-fade",
};

/**
 * Wraps a page so client-side navigations animate: links tagged `nav-forward`
 * slide in from the right, `nav-back` from the left, anything else fades up.
 * Must live in each page (not the layout), because layouts never unmount.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}
