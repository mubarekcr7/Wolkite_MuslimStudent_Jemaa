import { useLanguage } from "@/contexts/LanguageContext";

const links = {
  en: { label: "Site navigation", home: "Home", about: "About", programs: "Programs", news: "News", gallery: "Gallery", donate: "Donate", contact: "Contact" },
  am: { label: "የድረ ገጹ ማውጫ", home: "መነሻ", about: "ስለ እኛ", programs: "ፕሮግራሞች", news: "ዜና", gallery: "ማዕከለ ስዕላት", donate: "ይለግሱ", contact: "ያግኙን" },
  om: { label: "Menyu marsariitichaa", home: "Mana", about: "Waa'ee keenya", programs: "Sagantaalee", news: "Oduu", gallery: "Kuusaa suuraa", donate: "Arjoomi", contact: "Nu qunnamaa" },
  ar: { label: "قائمة الموقع", home: "الرئيسية", about: "من نحن", programs: "البرامج", news: "الأخبار", gallery: "المعرض", donate: "تبرع", contact: "تواصل معنا" },
} as const;

export default function FooterNavigation() {
  const { language } = useLanguage();
  const copy = links[language];
  return (
    <nav className="footer-navigation" aria-label={copy.label}>
      <a href="/">{copy.home}</a>
      <a href="/about">{copy.about}</a>
      <a href="/programs">{copy.programs}</a>
      <a href="/#news">{copy.news}</a>
      <a href="/gallery">{copy.gallery}</a>
      <a href="/donate">{copy.donate}</a>
      <a href="/#contact">{copy.contact}</a>
    </nav>
  );
}
