import { useTranslations } from "next-intl";

/**
 * Site footer (preview_v6.html L330): two mono spans — copyright left,
 * stack right. Copy from the Footer catalogue (§10). Server component.
 */
export default function Footer() {
  const t = useTranslations("Footer");
  return (
    <footer className="site-footer">
      <span>{t("copyright", { year: new Date().getFullYear() })}</span>
      <span>{t("stack")}</span>
    </footer>
  );
}
