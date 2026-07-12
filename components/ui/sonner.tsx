"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

/**
 * Sonner toaster (TZ §2 stack / roadmap Phase 10). The site is dark-only, so
 * we hardcode `theme="dark"` and skip shadcn's next-themes wiring — one fewer
 * dependency. Colours come from the design tokens via globals.css
 * ([data-sonner-toaster] vars), echoing the preview's #toast card.
 */
export function Toaster(props: ToasterProps) {
  return <Sonner theme="dark" position="bottom-right" {...props} />;
}
