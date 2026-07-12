import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

// Loaded by the next-intl plugin (createNextIntlPlugin) for every server
// request. Resolves the active locale from the URL segment and hands the
// matching catalogue to the app. All copy lives in messages/*.json (TZ §10).
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
