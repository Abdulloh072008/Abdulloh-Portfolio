"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "@/i18n/navigation";

// Nav anchor links (preview_v6.html L227–230). Labels come from the Nav
// catalogue — zero hardcoded copy (§10). Sections get these ids in Phase 8.
const LINKS = [
  { hash: "#about", key: "about" },
  { hash: "#journey", key: "journey" },
  { hash: "#projects", key: "projects" },
  { hash: "#contact", key: "contact" },
] as const;

export default function Nav() {
  const t = useTranslations("Nav");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Shrink at scrollY > 40 and track the active section (preview JS L644–649:
  // the last section whose top has passed within 240px of the viewport top).
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "";
      for (const s of document.querySelectorAll<HTMLElement>("section[id]")) {
        if (window.scrollY >= s.offsetTop - 240) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth-scroll to a section without leaving the page (§4). Lenis when
  // available, native fallback under reduced motion (preview JS L589–592).
  const scrollToAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(hash);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target as HTMLElement);
    } else {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  // Toggle locale, preserving path + scroll position (§10).
  const other = locale === "en" ? "ru" : "en";
  const switchLocale = () => {
    router.replace(pathname, { locale: other, scroll: false });
  };

  return (
    <nav className={`site-nav${scrolled ? " sc" : ""}`}>
      <div className="logo">
        <span>{tc("brand")}</span>
      </div>

      <div className="nl">
        {LINKS.map((l) => (
          <a
            key={l.hash}
            href={l.hash}
            onClick={(e) => scrollToAnchor(e, l.hash)}
            className={active === l.hash.slice(1) ? "on" : undefined}
          >
            {t(l.key)}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="lang"
        onClick={switchLocale}
        aria-label={t("languageLabel")}
      >
        {locale === "en" ? <b>EN</b> : "EN"} / {locale === "ru" ? <b>RU</b> : "RU"}
      </button>
    </nav>
  );
}
