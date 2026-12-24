import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  HeartHandshake,
  Landmark,
  Menu,
  Quote,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import LanguageToggle from "@/components/LanguageToggle";
import FooterNavigation from "@/components/FooterNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  DONATION_ACCOUNTS,
  DONATION_PURPOSES,
  WKUMSJ_LINKS,
  type BankAccountOption,
} from "@/data/wkumsjData";

const donateCopy = {
  en: {
    association: "Wolkite Muslim Student Association",
    associationHome: "Wolkite Muslim Student Association home",
    universityLogo: "Wolkite University logo",
    navLabel: "Primary navigation",
    about: "About", programs: "Programs", gallery: "Gallery", donate: "Donate", home: "Home", contact: "Contact", admin: "Admin login",
    join: "Give now", closeMenu: "Close menu", openMenu: "Open menu",
    footerMessage: "Making room for faith, friendship, and good work.",
    stayConnected: "Stay connected", telegram: "Official Telegram (@wkumuslims)", tiktok: "TikTok (@wku.muslim.studen)",
    footerNote: "Rooted in faith. Open to the world.", footerLanguages: "English / አማርኛ / Afaan Oromo",
    sadaqah: "Sadaqah · صَدَقَة", titleFirst: "Give for Allah.", titleSecond: "He multiplies it.",
    heroDescription: "Every birr given for His sake is never lost. It returns as barakah, supports Masjid Al-Ansar, and stays with you as sadaqah jariyah.",
    donateNow: "Donate now", bankShortcuts: "CBE · Abyssinia",
    replacesIt: "Allah replaces it", replacesTranslation: "“Whatever you spend in charity, He will replace it — and He is the Best of Providers.”",
    replacesCitation: "— سورة سبأ · Surah Saba 34:39", hadithReference: "Hadith · Sahih Muslim 2588",
    charityTranslation: "“Charity does not decrease wealth.”", hadithNote: "What leaves your hand for Allah is never lost — it is saved for you.",
    directTransfer: "Direct bank transfer", bankTitleFirst: "Choose a bank", bankTitleSecond: "to contribute.",
    bankIntro: "Contribute via our official CBE or Bank of Abyssinia accounts. Every birr is transparently recorded by Baitul Mal.",
    accountName: "Account name", accountNumber: "Account number", comingSoon: "Coming soon", copied: "Copied", copyNumber: "Copy account number",
    purposes: "Where your contribution goes", accountComingSoon: "Coming soon — this bank account will be added shortly.", copiedNotice: "account number copied",
    copyFallback: "Account details",
  },
  am: {
    association: "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ማህበር",
    associationHome: "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ማህበር መነሻ",
    universityLogo: "የወልቂጤ ዩኒቨርሲቲ አርማ",
    navLabel: "ዋና ምናሌ",
    about: "ስለ እኛ", programs: "ፕሮግራሞች", gallery: "ማዕከለ ስዕላት", donate: "ይለግሱ", home: "መነሻ", contact: "ያግኙን", admin: "የአስተዳዳሪ መግቢያ",
    join: "አሁን ይለግሱ", closeMenu: "ምናሌውን ዝጋ", openMenu: "ምናሌውን ክፈት",
    footerMessage: "ለእምነት፣ ለወዳጅነት እና ለመልካም ተግባር ቦታ እየፈጠርን።",
    stayConnected: "ከእኛ ጋር ይገናኙ", telegram: "ዋናው የቴሌግራም ቻናል (@wkumuslims)", tiktok: "ቲክቶክ (@wku.muslim.studen)",
    footerNote: "በእምነት የተመሠረተ። ለዓለም ክፍት።", footerLanguages: "እንግሊዝኛ / አማርኛ / ኦሮምኛ",
    sadaqah: "ሰደቃ · صَدَقَة", titleFirst: "ለአላህ ይስጡ።", titleSecond: "እርሱም እጥፍ ያበዛል።",
    heroDescription: "ለአላህ ብለው የሚሰጡት እያንዳንዱ ብር አይጠፋም። በበረከት ይመለሳል፣ መስጊድ አል-አንሳርን ይደግፋል፣ እንዲሁም ለዘላቂ ምጽዋት ይሆናል።",
    donateNow: "አሁን ይለግሱ", bankShortcuts: "CBE · አቢሲኒያ",
    replacesIt: "አላህ ይተካዋል", replacesTranslation: "“ከምጽዋት የምትሰጡትን ሁሉ እርሱ ይተካዋል፤ እርሱም ከሰጪዎች ሁሉ በላጭ ነው።”",
    replacesCitation: "— ሱረቱ ሰበእ 34:39", hadithReference: "ሐዲስ · ሳሂህ ሙስሊም 2588",
    charityTranslation: "“ምጽዋት ከሀብት አያጎድልም።”", hadithNote: "ለአላህ ብለው ከእጃችሁ የሚወጣው አይጠፋም፤ ለእናንተ ይጠበቃል።",
    directTransfer: "ቀጥታ የባንክ ዝውውር", bankTitleFirst: "ድጋፍ ለማድረግ", bankTitleSecond: "ባንክ ይምረጡ።",
    bankIntro: "በኢትዮጵያ ንግድ ባንክ (CBE) ወይም በሌሎች አማራጮች ድጋፍዎን ማድረግ ይችላሉ። ገቢና ወጪዎች በበይተልማል ዘርፍ በግልጽነት ይመዘገባሉ።",
    accountName: "የሂሳብ ስም", accountNumber: "የሂሳብ ቁጥር", comingSoon: "በቅርቡ ይመጣል", copied: "ተቀድቷል", copyNumber: "የሂሳብ ቁጥር ቅዳ",
    purposes: "ድጋፍዎ የሚውልባቸው ዓላማዎች", accountComingSoon: "የዚህ ባንክ ሂሳብ ቁጥር በቅርቡ ይጨመራል።", copiedNotice: "የሂሳብ ቁጥር ተቀድቷል",
    copyFallback: "የሂሳብ ዝርዝር",
  },
  om: {
    association: "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite",
    associationHome: "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite - fuula jalqabaa",
    universityLogo: "Asxaa Yunivarsiitii Wolkite",
    navLabel: "Menyu jalqabaa",
    about: "Waa'ee keenya", programs: "Sagantaalee", gallery: "Kuusaa suuraa", donate: "Arjoomi", home: "Mana", contact: "Nu qunnamaa", admin: "Seensa bulchiinsaa",
    join: "Amma arjoomi", closeMenu: "Menyu cufi", openMenu: "Menyu bani",
    footerMessage: "Amantii, obbolummaa fi hojii gaariidhaaf bakka uumuu.",
    stayConnected: "Nu waliin qunnamaa", telegram: "Telegram mootummaa (@wkumuslims)", tiktok: "TikTok (@wku.muslim.studen)",
    footerNote: "Amantiin bu'uureffame; addunyaaf banaa.", footerLanguages: "Afaan Ingilizii / Afaan Amaaraa / Afaan Oromoo",
    sadaqah: "Sadaqaa · صَدَقَة", titleFirst: "Rabbiif arjoomi.", titleSecond: "Inni dachaa siif deebisa.",
    heroDescription: "Birriin Rabbiif jedhamee kennamu hin badu. Barakaa ta'ee deebi'a, Masjid Al-Ansar ni deeggera, sadaqaa jaariyaa ta'ees siif hafa.",
    donateNow: "Amma arjoomi", bankShortcuts: "CBE · Abyssinia",
    replacesIt: "Rabbiin bakka buusa", replacesTranslation: "“Waan sadaqaa kennitan hunda Inni bakka buusa; Inni kennaa hunda caalaa gaarii dha.”",
    replacesCitation: "— Suuraa Saba'a 34:39", hadithReference: "Hadiisa · Sahiih Muslim 2588",
    charityTranslation: "“Sadaqaan qabeenya hin hir'isu.”", hadithNote: "Waan Rabbiif jettee kennitu hin badu; siif kuufama.",
    directTransfer: "Baankii kallattiin dabarsuu", bankTitleFirst: "Baankii filadhu", bankTitleSecond: "gumaachuuf.",
    bankIntro: "Herrega CBE ykn Baankii Abyssinia keenya irratti gumaachi. Birriin hundi iftoominaan ni galmaa'a.",
    accountName: "Maqaa herregaa", accountNumber: "Lakkoofsa herregaa", comingSoon: "Yeroo dhiyootti", copied: "Garagalfame", copyNumber: "Lakkoofsa herregaa garagalchi",
    purposes: "Gumaachi kee kan itti oolu", accountComingSoon: "Herregni baankii kun yeroo dhiyootti ni dabalama.", copiedNotice: "lakkoofsi herregaa garagalfame",
    copyFallback: "Odeeffannoo herregaa",
  },
  ar: {
    association: "جمعية الطلاب المسلمين بجامعة ولكيتي",
    associationHome: "الرئيسية لجمعية طلاب ولكيتي المسلمين",
    universityLogo: "شعار جامعة ولكيتي",
    navLabel: "القائمة الرئيسية",
    about: "من نحن", programs: "البرامج", gallery: "المعرض", donate: "تبرع", home: "الرئيسية", contact: "تواصل معنا", admin: "دخول الإدارة",
    join: "تبرع الآن", closeMenu: "إغلاق القائمة", openMenu: "فتح القائمة",
    footerMessage: "نصنع مساحة للإيمان والأخوة والعمل الصالح.",
    stayConnected: "ابق على تواصل", telegram: "تيليجرام الرسمي (@wkumuslims)", tiktok: "تيك توك (@wku.muslim.studen)",
    footerNote: "متجذرون في الإيمان. منفتحون على العالم.", footerLanguages: "English / አማርኛ / Afaan Oromo / العربية",
    sadaqah: "صدقة · صَدَقَة", titleFirst: "أنفق في سبيل الله.", titleSecond: "وهو يضاعفه.",
    heroDescription: "كل برّ تنفقه في سبيل الله لا يضيع أبداً. يعود بركةً، ويدعم مسجد الأنصار، ويبقى لك صدقةً جارية.",
    donateNow: "تبرع الآن", bankShortcuts: "CBE · أبيسينيا",
    replacesIt: "الله يخلفه", replacesTranslation: "«وَمَا أَنفَقْتُم مِّن شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ»",
    replacesCitation: "— سورة سبأ 34:39", hadithReference: "حديث · صحيح مسلم 2588",
    charityTranslation: "«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ»", hadithNote: "ما تخرجه يداك لله لا يضيع أبداً — بل يُدّخر لك.",
    directTransfer: "تحويل بنكي مباشر", bankTitleFirst: "اختر بنكاً", bankTitleSecond: "للمساهمة.",
    bankIntro: "ساهم عبر حسابنا الرسمي في البنك التجاري الإثيوبي أو بنك أبيسينيا. كل مساهمة تُسجل بشفافية في بيت المال.",
    accountName: "اسم الحساب", accountNumber: "رقم الحساب", comingSoon: "قريباً", copied: "تم النسخ", copyNumber: "نسخ رقم الحساب",
    purposes: "أين تذهب مساهمتك", accountComingSoon: "قريباً — سيتم إضافة هذا الحساب البنكي قريباً.", copiedNotice: "تم نسخ رقم الحساب",
    copyFallback: "تفاصيل الحساب",
  },
} as const;

function PageChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language } = useLanguage();
  const copy = donateCopy[language];

  return (
    <div className="inner-page-shell donate-shell">
      <header className="inner-header">
        <div className="nav-wrap">
          <a className="brand" href="/" aria-label={copy.associationHome}>
            <img className="brand-logo" src="/wolkite-university-logo.jpg" alt={copy.universityLogo} />
            <span className="brand-copy">
              <strong>{copy.association}</strong>
            </span>
          </a>
          <nav className={`inner-nav ${menuOpen ? "is-open" : ""}`} aria-label={copy.navLabel}>
            <a href="/about">{copy.about}</a>
            <a href="/programs">{copy.programs}</a>
            <a href="/gallery">{copy.gallery}</a>
            <a href="/donate" className="is-current" aria-current="page">{copy.donate}</a>
            <a href="/" onClick={() => setMenuOpen(false)}>{copy.home}</a>
            <a href="/#contact">{copy.contact}</a>
            <a className="inner-admin-link" href="/admin">{copy.admin}</a>
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            <a className="nav-join" href="#bank-accounts">
              {copy.join} <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-toggle inner-menu-toggle"
              aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>
      {children}
      <footer className="inner-footer">
        <div className="page-width inner-footer-grid">
          <div>
            <a className="brand" href="/">
              <img className="brand-logo" src="/wolkite-university-logo.jpg" alt={copy.universityLogo} />
              <span className="brand-copy">
                <strong>{copy.association}</strong>
              </span>
            </a>
            <p>{copy.footerMessage}</p>
          </div>
          <div>
            <div className="section-kicker light-kicker">{copy.stayConnected}</div>
            <a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer">
              {copy.telegram} <Send size={14} />
            </a>
            <a href={WKUMSJ_LINKS.tiktok} target="_blank" rel="noopener noreferrer">
              {copy.tiktok} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="inner-footer-note">
            <Sparkles size={15} /> {copy.footerNote}
          </div>
        </div>
        <FooterNavigation /><div className="page-width inner-footer-bottom">
          <span>© 2026 {copy.association}</span>
          <span>{copy.footerLanguages}</span>
        </div>
      </footer>
    </div>
  );
}

export default function Donate() {
  const { language } = useLanguage();
  const copy = donateCopy[language];
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getBankShortName = (bank: BankAccountOption) => {
    if (language !== "am") return bank.shortName;
    if (bank.id === "abyssinia") return "አቢሲኒያ";
    return bank.shortName;
  };

  const handleCopy = async (bank: BankAccountOption) => {
    if (bank.isPlaceholder) {
      toast.info(copy.accountComingSoon);
      return;
    }
    try {
      await navigator.clipboard.writeText(bank.accountNumber);
      setCopiedId(bank.id);
      toast.success(
        language === "am"
          ? `የ${getBankShortName(bank)} ${copy.copiedNotice}`
          : `${bank.shortName} ${copy.copiedNotice}`
      );
      setTimeout(() => setCopiedId((prev) => (prev === bank.id ? null : prev)), 2200);
    } catch {
      toast.info(`${copy.copyFallback}: ${getBankShortName(bank)} — ${bank.accountNumber}`);
    }
  };

  return (
    <PageChrome>
      <main id="top" className="donate-page">
        <section className="inner-hero donate-hero" id="hadith-promise">
          <div className="page-width donate-hero-grid">
            <div className="donate-hero-copy">
              <div className="eyebrow light-eyebrow">
                <span className="eyebrow-dot" /> {copy.sadaqah}
              </div>
              <h1>
                {copy.titleFirst}
                <br />
                <em>{copy.titleSecond}</em>
              </h1>
              <p>{copy.heroDescription}</p>
              <div className="hero-actions">
                <a className="button button-sun" href="#bank-accounts">
                  {copy.donateNow} <ArrowUpRight size={17} />
                </a>
                <a className="button button-ghost" href="#bank-accounts">
                  {copy.bankShortcuts}
                </a>
              </div>
            </div>

            <article className="donate-hero-quote">
              <Quote size={28} />
              <p className="arabic-quote" dir="rtl" lang="ar">
                إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ...
              </p>
              <blockquote lang={language}>
                {language === "am"
                  ? "ሰው ሲሞት ከሶስት ነገሮች በስተቀር ሥራው ይቋረጣል፤ ቀጣይ ምጽዋት፣ ለሌሎች ጠቃሚ ዕውቀት ወይም ለእርሱ የሚጸልይ ጻድቅ ልጅ።"
                  : language === "om"
                    ? "Namni yeroo du'u hojii isaa ni cita; wantoota sadii malee: sadaqaa jaariyaa, beekumsa namoota fayyadu, yookaan ilma gaarii isaaf kadhatu."
                    : "When a person dies, his deeds end except three: ongoing charity (sadaqah jariyah), knowledge that benefits others, or a righteous child who prays for him."}
              </blockquote>
              <cite>{language === "am" ? "— ሳሂህ ሙስሊም 1631" : language === "om" ? "— Sahiih Muslim 1631" : "— Sahih Muslim 1631"}</cite>
            </article>
          </div>
        </section>

        <section className="donate-quote-section">
          <div className="page-width donate-quote-grid">
            <article className="donate-verse-card">
              <div className="section-kicker light-kicker">{copy.replacesIt} <span /></div>
              <p className="arabic-quote" dir="rtl" lang="ar">
                وَمَا أَنفَقْتُم مِّن شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ
              </p>
              {language !== "en" && <p className="amharic-quote" lang={language}>{language === "am" ? "ማንኛውንም ነገር ብትለግሱ እርሱ (አላህ) ይተካዋል፤ እርሱም ከሰጪዎች ሁሉ በላጭ ነው።" : "Waan arjoomtan hunda Inni bakka buusa; Inni kennitoota hunda caalaa gaarii dha."}</p>}
              <blockquote>{copy.replacesTranslation}</blockquote>
              <cite>{copy.replacesCitation}</cite>
            </article>

            <article className="donate-hadith-card">
              <div className="donate-hadith-top">
                <Quote size={26} />
                <span>{copy.hadithReference}</span>
              </div>
              <p className="arabic-quote" dir="rtl" lang="ar">
                مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ
              </p>
              {language !== "en" && <p className="amharic-quote" lang={language}>{language === "am" ? "ምጽዋት ከሀብት አያጎድልም።" : "Sadaqaan qabeenya hin hir'isu."}</p>}
              <p className="english-hadith">{copy.charityTranslation}</p>
              <div className="hadith-note">
                <HeartHandshake size={16} />
                <span>{copy.hadithNote}</span>
              </div>
            </article>
          </div>
        </section>

        <section className="page-width donate-banks-section" id="bank-accounts">
          <div className="donate-banks-head">
            <div>
              <div className="section-kicker">
                {copy.directTransfer} <span />
              </div>
              <h2>
                {copy.bankTitleFirst}
                <br />
                <em>{copy.bankTitleSecond}</em>
              </h2>
            </div>
            <p>{copy.bankIntro}</p>
          </div>

          <div className="bank-grid">
            {DONATION_ACCOUNTS.map((bank) => {
              const isCopied = copiedId === bank.id;
              const bankShortName = getBankShortName(bank);
              const bankTag = language === "om" ? bank.id === "cbe" ? "Herrega Jama'aa · Bilbila fi damee" : "Herrega Jama'aa"
                : language === "am" ? bank.tagAm : bank.tagEn;
              const accountName = language === "am" ? bank.accountNameAm : bank.accountNameEn;
              const accountNumber = bank.isPlaceholder && language !== "en" ? copy.comingSoon : bank.accountNumber;
              const bankName = language === "am" && bank.id === "abyssinia" ? "አቢሲኒያ ባንክ (BoA)" : language === "am" ? bank.nameAm : bank.nameEn;
              return (
                <article className={`bank-card bank-${bank.tone}`} key={bank.id}>
                  <span className="bank-watermark" aria-hidden="true">
                    <Landmark size={132} strokeWidth={1.1} />
                  </span>
                  <div className="bank-card-top">
                    <span className="bank-icon">
                      <Landmark size={20} />
                    </span>
                    <span className="bank-tag">{bankTag}</span>
                  </div>
                  <div>
                    <div className="bank-short">{bankShortName}</div>
                    <h3>{bankName}</h3>
                    <div className="bank-detail-row">
                      <small>{copy.accountName}</small>
                      <strong>{bank.isPlaceholder ? copy.comingSoon : accountName}</strong>
                    </div>
                    <div className="bank-detail-row">
                      <small>{copy.accountNumber}</small>
                      <strong className="bank-account-number">{accountNumber}</strong>
                    </div>
                  </div>
                  <button className="bank-copy-btn" onClick={() => handleCopy(bank)}>
                    {isCopied ? <Check size={15} /> : <Copy size={15} />}
                    {bank.isPlaceholder
                      ? copy.comingSoon
                      : isCopied
                        ? copy.copied
                        : copy.copyNumber}
                  </button>
                </article>
              );
            })}
          </div>

          <div className="donate-impact-strip">
            <div className="donate-impact-badge">
              <Building2 size={19} />
              <span>
                {copy.purposes}
              </span>
            </div>
            <div className="donate-impact-items">
              {DONATION_PURPOSES.map((item) => (
                <div key={item.titleEn}>
                  <strong>{language === "am" ? item.titleAm : language === "om" ? ["Masjid Al-Ansar guddisuu fi iddoo wuduu", "Tajaajila hawaasaa fi deeggarsa Darul Khair", "Da'waa, Qiraa'aa fi meeshaalee barnootaa"][DONATION_PURPOSES.indexOf(item)] : language === "ar" ? ["توسعة مسجد الأنصار ومرافق الوضوء", "الرعاية الاجتماعية ودعم دار الخير", "الدعوة والقراءة والمواد الأكاديمية"][DONATION_PURPOSES.indexOf(item)] : item.titleEn}</strong>
                  <p>{language === "am" ? item.textAm : language === "om" ? ["Masjid Al-Ansar babal'isuu, iddoo wuduu dabalataa ijaaruu, suphaa fi baasii guyyaa guyyaa masjiidaatiif oola.", "Barattoota rakkatan fi hawaasa naannoo deeggaruuf paakeejii Ramadaanaa, gargaarsa nyaataa, carraa galii itti fufiinsa qabu fi deeggarsa mana jireenyaa.", "Sagantaalee Da'waa fi Qiraa'aa, akkasumas meeshaalee barnootaa deeggaruuf oola; galiin hundi iftoominaan galmaa'a."][DONATION_PURPOSES.indexOf(item)] : language === "ar" ? ["توسعة وبناء مسجد الأنصار، وإنشاء أماكن وضوء إضافية، والصيانة المستمرة، والمصاريف اليومية للمسجد.", "دعم الطلاب المحتاجين والمجتمع المحلي بسلال رمضان، والمساعدات الغذائية، وفرص العيش المستدام، ودعم السكن.", "تمويل برامج الدعوة والقراءة والمصادر الدراسية الأكاديمية، مع تسجيل كل مساهمة بشفافية في سجل بيت المال."][DONATION_PURPOSES.indexOf(item)] : item.textEn}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageChrome>
  );
}
