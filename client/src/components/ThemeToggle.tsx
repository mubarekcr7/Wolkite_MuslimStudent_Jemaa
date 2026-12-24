import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const isDark = theme === "dark";
  const label = isDark
    ? language === "am" ? "\u12e8\u1240\u1295 \u1201\u1290\u1273\u1295 \u12a0\u1265\u122b" : language === "om" ? "Galeessa ibsi" : "Switch to light mode"
    : language === "am" ? "\u12e8\u120c\u120a\u1275 \u1201\u1290\u1273\u1295 \u12a0\u1265\u122b" : language === "om" ? "Halkan ibsi" : "Switch to night mode";
  const text = isDark
    ? language === "am" ? "\u1240\u1295" : language === "om" ? "Guyyaa" : "Day"
    : language === "am" ? "\u120c\u120a\u1275" : language === "om" ? "Halkan" : "Night";

  return (
    <button className="site-theme-toggle" type="button" onClick={() => toggleTheme?.()} aria-label={label} title={label}>
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span>{text}</span>
    </button>
  );
}
