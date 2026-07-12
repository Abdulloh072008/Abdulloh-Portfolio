import { Fragment } from "react";
import { useTranslations } from "next-intl";
import SmoothLink from "./smooth-link";
import MiniCubeMount from "./mini-cube-mount";

/**
 * Hero (TZ §4, preview_v6.html L234–243). Eyebrow · word-mask headline ·
 * bio · two CTAs · SCROLL cue with the rotating mini cube. The headline
 * reveals word-by-word with a 70ms stagger (§3.4) — each word is masked in
 * `.w` and rises via the `up` keyframe (globals.css), delay = .15 + i·.07s.
 * The accent word (indigo) is picked by `Hero.accentIndex` so translations
 * can place it independently of word order. All copy from messages/*.json.
 */
export default function Hero() {
  const t = useTranslations("Hero");
  const words = t("headline").split(" ");
  const accent = Number.parseInt(t("accentIndex"), 10);

  return (
    <header className="hero" id="top">
      <div className="eb mono">{t("eyebrow")}</div>

      <h1 className="disp">
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="w">
              <i
                className={i === accent ? "accent" : undefined}
                style={{ animationDelay: `${0.15 + i * 0.07}s` }}
              >
                {w}
              </i>
            </span>
          </Fragment>
        ))}
      </h1>

      <p className="sub">{t("subheadline")}</p>

      <div className="ctas">
        <SmoothLink href="#projects" className="btn b1">
          {t("ctaProjects")} →
        </SmoothLink>
        <SmoothLink href="#contact" className="btn b2">
          {t("ctaContact")}
        </SmoothLink>
      </div>

      <div className="cue">
        <MiniCubeMount />
        <small className="mono">{t("scroll")}</small>
      </div>
    </header>
  );
}
