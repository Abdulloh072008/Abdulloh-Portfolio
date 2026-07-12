import Image from "next/image";
import { useTranslations } from "next-intl";
import Reveal from "./reveal";

// One colour per phase, in order (§3.1 / preview STEPS L392–396).
const PHASE_COLORS = [
  "var(--color-indigo)",
  "var(--color-mint)",
  "var(--color-amber)",
  "var(--color-violet)",
  "var(--color-rose)",
];

type Step = { month: string; heading: string; body: string; tags: string[] };

/**
 * Journey (TZ §4, preview L262–293). Two columns: a sticky left column
 * (heading · portrait · "Currently learning" card) and a right column with
 * the 9-month, 5-phase timeline on a gradient rail — one colour per phase.
 *
 * Portrait (§4, the site's one image): the SoftClub Academy photo from
 * /public/softclub.webp via next/image (4:5, greyscale→colour on hover).
 */
export default function Journey() {
  const t = useTranslations("Journey");
  const steps = t.raw("steps") as Step[];
  const nowTags = t.raw("nowTags") as string[];

  return (
    <section className="pad" id="journey">
      <div className="jg">
        <aside className="jside">
          <Reveal>
            <div className="eb mono">02 — {t("eyebrow")}</div>
            <h2 className="disp">{t("heading")}</h2>
            <p className="lede">{t("lede")}</p>
          </Reveal>

          <Reveal as="figure" className="portrait">
            <div className="pframe">
              <Image
                src="/softclub.webp"
                alt={t("portraitAlt")}
                fill
                sizes="(max-width: 940px) 100vw, 360px"
              />
              <div className="pglow" />
            </div>
            <figcaption className="mono">
              {t("portraitCaption")} <b>{t("portraitCaptionAccent")}</b>
            </figcaption>
          </Reveal>

          <Reveal className="now">
            <div className="nowhd mono">
              <span className="dot" />
              {t("nowLabel")}
            </div>
            <p>{t("nowBody")}</p>
            <div className="tags">
              {nowTags.map((tag, i) => (
                <span
                  className="tag"
                  key={i}
                  style={{ "--c": "var(--color-rose)" } as React.CSSProperties}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </aside>

        <div className="tl">
          {steps.map((s, i) => {
            const color = PHASE_COLORS[i % PHASE_COLORS.length];
            return (
              <Reveal
                as="div"
                className="step"
                key={i}
                style={
                  { "--c": color, transitionDelay: `${i * 70}ms` } as React.CSSProperties
                }
              >
                <div className="m mono">{s.month}</div>
                <h4>{s.heading}</h4>
                <p>{s.body}</p>
                <div className="tags">
                  {s.tags.map((tag, j) => (
                    <span className="tag" key={j}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
