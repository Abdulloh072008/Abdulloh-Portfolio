import { useTranslations } from "next-intl";

// The `//` separators cycle the 5 accent tokens (§3.4, preview JS L384/388).
const CYCLE = [
  "var(--color-indigo)",
  "var(--color-mint)",
  "var(--color-amber)",
  "var(--color-violet)",
  "var(--color-rose)",
];

/**
 * Infinite horizontal skills marquee (TZ §4, preview L69–73/245 + JS L385–388).
 * The list is rendered twice so the CSS `sc` translateX(-50%) loops seamlessly.
 * Under reduced motion the global rule freezes the animation → the list is
 * simply static and readable. Skills come from `Skills.items` (no hardcoded copy).
 */
export default function SkillsMarquee() {
  const t = useTranslations("Skills");
  const skills = t.raw("items") as string[];
  const doubled = [...skills, ...skills];

  return (
    <div className="mq" aria-hidden="true">
      <div className="tr mono">
        {doubled.map((s, i) => (
          <span key={i}>
            <b style={{ color: CYCLE[i % 5] }}>{"//"}</b> {s}
          </span>
        ))}
      </div>
    </div>
  );
}
