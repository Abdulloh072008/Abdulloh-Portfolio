import { useTranslations } from "next-intl";
import Reveal from "./reveal";
import ContactForm from "./contact-form";

/**
 * Contact section (TZ §4, preview L308–328). Two columns: links (left) +
 * message form (right). Links are placeholder (href "#" until the owner
 * fills them in §15); label + value come from `Contact.links`. Section
 * number "04" is a design ornament.
 */
export default function Contact() {
  const t = useTranslations("Contact");
  const links = t.raw("links") as { label: string; value: string }[];

  return (
    <section className="pad" id="contact">
      <div className="cg">
        <Reveal>
          <div className="eb mono">04 — {t("eyebrow")}</div>
          <h2 className="disp">{t("heading")}</h2>
          <p className="lede">{t("lede")}</p>
          <div className="lk mono">
            {links.map((l, i) => (
              <a href="#" key={i}>
                {l.label} <span>{l.value}</span>
              </a>
            ))}
          </div>
        </Reveal>

        <ContactForm />
      </div>
    </section>
  );
}
