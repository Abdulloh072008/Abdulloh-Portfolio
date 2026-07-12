import { defineRouting } from "next-intl/routing";

// TZ §10 — EN/RU locale routing. `/` redirects to the default locale (en)
// via the middleware; every path is prefixed (/en/…, /ru/…).
export const routing = defineRouting({
  locales: ["en", "ru"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];
