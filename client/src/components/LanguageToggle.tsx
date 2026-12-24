import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === "en"
    ? "Amharic"
    : language === "am"
      ? "Afaan Oromo"
      : language === "om"
        ? "Arabic"
        : "English";
  const label = language === "en"
    ? "EN / \u12a0\u121b"
    : language === "am"
      ? "\u12a0\u121b / Oromo"
      : language === "om"
        ? "Oromo / \u0639\u0631\u0628\u064a"
        : "\u0639\u0631\u0628\u064a / EN";
  const ariaLabel = language === "ar"
    ? "التبديل إلى الإنجليزية"
    : language === "om"
      ? "Afaan Arabaa filadhu"
      : language === "am"
        ? "Switch to Afaan Oromo"
        : `Switch to ${nextLanguage}`;

  return (
    <button className="language-switcher language-toggle" type="button" onClick={toggleLanguage} aria-label={ariaLabel}>
      <Languages size={13} aria-hidden="true" /> {label}
    </button>
  );
}
