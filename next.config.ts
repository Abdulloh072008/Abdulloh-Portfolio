import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
};

// Wires the request config at ./i18n/request.ts into the build (TZ §10).
// Proxy rewrites (§11) are added in Phase 12.
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
