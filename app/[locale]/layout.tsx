import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { routing } from "@/i18n/routing";
import SmoothScroll from "@/components/smooth-scroll";
import SceneMount from "@/components/scene-mount";
import CursorGlow from "@/components/cursor-glow";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import "../globals.css";

// Typography roles — TZ §3.2. Loaded via next/font/google: self-hosted,
// no render-blocking, no CLS. Weights match preview_v6.html's Google Fonts import.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio",
};

// Pre-render both locales at build time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  modal,
  params,
}: Readonly<{
  children: React.ReactNode;
  // `@modal` parallel-route slot (TZ §5.1). Fills with the intercepted project
  // modal on a soft nav, or `@modal/default.tsx` (null) otherwise.
  modal: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  // Reject unknown locales (e.g. /fr/…) before rendering.
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // Enable static rendering for this request's locale.
  setRequestLocale(locale);

  return (
    // `dark` so shadcn/Base UI primitives (Dialog, …) resolve their dark theme
    // tokens; the site's own design tokens (TZ §3.1) are fixed and unaffected.
    <html lang={locale} className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} antialiased`}
      >
        <NextIntlClientProvider>
          {/* Fixed WebGL layer behind everything (TZ §3.3); lazy, ssr:false. */}
          <SceneMount />
          {/* Cursor glow (§3.4): outside .content so it sits at z-2 — above
              the WebGL layer, below page content. Desktop only, RM-off. */}
          <CursorGlow />
          <SmoothScroll>
            <div className="content">
              <Nav />
              {children}
              <Footer />
            </div>
          </SmoothScroll>
          {/* Intercepting-route modal (portals to body; fixed positioning). */}
          {modal}
          {/* Owner CRUD toasts (Phase 10). Portals to body. */}
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
