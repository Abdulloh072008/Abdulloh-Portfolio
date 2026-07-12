import { useTranslations } from "next-intl";
import Reveal from "./reveal";
import Stats from "./stats";

/**
 * About section (TZ §4, preview L247–260). Two columns: prose (left) + three
 * coloured stats with count-up (right). Section number "01" is a design
 * ornament; the label and prose come from messages/*.json.
 */
export default function About() {
  const t = useTranslations("About");
  const stats = t.raw("stats") as { value: string; label: string }[];

  return (
    <section className="pad" id="about">
      <Reveal className="sh">
        <div className="eb mono">01 — {t("eyebrow")}</div>
        <h2 className="disp">{t("heading")}</h2>
      </Reveal>

      <div className="ag">
        <Reveal>
          <p>{t("body1")}</p>
          <p>{t("body2")}</p>
        </Reveal>
        <Reveal>
          <Stats stats={stats} />
        </Reveal>
      </div>
    </section>
  );
}
