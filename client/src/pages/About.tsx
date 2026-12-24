import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  HeartHandshake,
  History,
  Lightbulb,
  Menu,
  Scale,
  Send,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import LanguageToggle from "@/components/LanguageToggle";
import FooterNavigation from "@/components/FooterNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  HISTORY_TIMELINE,
  JEMA_SECTORS,
  LEADERSHIP_ROLES,
  WKUMSJ_LINKS,
} from "@/data/wkumsjData";

const values = [
  {
    icon: HeartHandshake,
    titleEn: "Sincerity",
    titleAm: "ኢኽላስ (ቅንነት)",
    textEn: "We begin with a clear intention for Allah and let our actions speak with care.",
    textAm: "ሁሉንም ስራ በንፁህ ኒያ ለአላህ ብለን እንጀምራለን፤ ተግባራችንም በጥንቃቄና በእዝነት ይመራል።",
  },
  {
    icon: UsersRound,
    titleEn: "Belonging",
    titleAm: "ወንድማማችነትና እህትማማችነት",
    textEn: "Every student deserves a place to pray, learn, and be known at Masjid Al-Ansar.",
    textAm: "እያንዳንዱ ተማሪ በመስጂድ አል-አንሳር የሚሰግድበት፣ የሚማርበትና የሚታወቅበት ቤት አለው።",
  },
  {
    icon: Lightbulb,
    titleEn: "Knowledge",
    titleAm: "እውቀትና ቂርዓት",
    textEn: "From Qa'idah and Hifz to degree tutorials, we grow in both deen and academics.",
    textAm: "ከቃኢዳ እስከ ሂፍዝ እና የአካዳሚ ቲቶሪያል ድረስ በዲንም በትምህርትም አብረን እናድጋለን።",
  },
  {
    icon: Scale,
    titleEn: "Service & Transparency",
    titleAm: "አገልግሎትና ግልፅነት",
    textEn: "Through Darul Khair and Baitul Mal, we serve students and neighbors with full accountability.",
    textAm: "በዳሩል ኸይርና በበይተልማል በኩል ተቸገሩትን በግልፅነትና በታማኝነት እናገለግላለን።",
  },
];

const leadershipOromo = [
  { title: "Hogganaa fi Hoggantuu Olaanaa", text: "Hojiiwwan jama'aa hunda hogganu, walga'ii shuraa waamu, WKUMSJ bakka bu'u, akkasumas galii fi baasii iftoominaan akka to'atamu ni hordofu." },
  { title: "Hogganaa fi Hoggantuu Itti Aanaa", text: "Yeroo hoggantoonni hin jirre bakka isaanii bu'u; hojii dameewwanii madaalu, gabaasa qopheessu, xalayaa fi galmee qindeessu." },
];

const sectorsOromo = [
  { title: "Damee Barnootaa", summary: "Barattoota freshmanii fi digrii gargaaruuf barnoota kutaa, garee qo'annoo, leenjii dandeettii, qormaata darbe fi maktaba Islaamaa fi barnootaa dhiyeessa.", units: ["Kutaa barnoota deeggarsaa", "Meeshaalee barnootaa fi qormaata", "Maktaba"] },
  { title: "Damee Da'waa fi Beekumsaa", summary: "Qur'aana Qa'idaarraa hanga Hifziitti, barnoota Aqidaa, Fiqhii, Nahwii fi Siiraa, da'waa torbanii, barreeffama, ziyaaraa fi ruqyaa ni qindeessa.", units: ["Da'waa", "Qiraa'aa", "Barreeffama fi barruulee", "Ziyaaraa", "Ruqyaa"] },
  { title: "Damee Hawaasummaa", summary: "Barattootaa fi hawaasa naannoo gargaaruu, deeggarsa nyaataa, paakeejii Ramadaanaa, carraa galii, mana jireenyaa, fayyaa, obbolummaa fi ispoortii irratti hojjeta.", units: ["Fayyaa", "Obbolummaa fi odeeffannoo", "Hariiroo", "Ispoortii", "Arjooma / Darul Khair"] },
  { title: "Damee Dinagdee / Baytul Maal", summary: "Deeggarsa barbaaduu, hojii galii maddisiisu qindeessuu, gumaacha ji'aa fi herrega iftoominaan to'achuu, qabeenya jama'aa eeguu fi bittaa raawwachuu.", units: ["Maallaqa", "Deeggarsitoota", "Qabeenya", "Hirmaachisummaa", "Bittaa"] },
];

const sectorsArabic = [
  { title: "قطاع التعليم الأكاديمي", summary: "دروس تقوية لطلاب السنة الأولى وطلاب الدرجات الجامعية في مختلف التخصصات، ومجموعات للمذاكرة في السكن، وتدريبات لتنمية القدرات، وامتحانات ومواد دراسية سابقة، ومكتبة إسلامية وأكاديمية.", units: ["وحدة الدروس التقوية", "وحدة المواد الدراسية والامتحانات السابقة", "وحدة المكتبة"] },
  { title: "قطاع الدعوة والمعرفة", summary: "تعليم تلاوة القرآن من القاعدة إلى الحفظ، ودروس في العقيدة والفقه والنحو والسيرة بعد الفجر والظهر والعصر والمغرب والعشاء، إلى جانب الدعوة الأسبوعية والمنشورات والزيارات والرقية الشرعية.", units: ["وحدة الدعوة", "وحدة تلاوة القرآن", "وحدة الأدب والمنشورات", "وحدة الزيارات", "وحدة الرقية الشرعية"] },
  { title: "القطاع الاجتماعي (بالتعاون مع دار الخير)", summary: "التواصل المجتمعي للتعرّف على احتياجات الطلاب والسكان المحليين، وتقديم المساعدات الغذائية وطرود رمضان، ودعم مشاريع كسب الرزق والسكن، إلى جانب الرعاية الصحية والأخوّة والتواصل والرياضة.", units: ["وحدة الصحة", "وحدة الأخوّة والأخوات والمعلومات", "وحدة العلاقات", "وحدة الرياضة", "وحدة الصدقات / دار الخير"] },
  { title: "قطاع الاقتصاد / بيت المال", summary: "البحث عن كفلاء من أهل الخير، وإدارة مبادرات مدرّة للدخل، وتنظيم المساهمات الشهرية والسجلات المالية بشفافية، وحماية ممتلكات الجماعة، والتعبئة والمشتريات.", units: ["وحدة المالية", "وحدة الكفلاء", "وحدة الممتلكات والأصول", "وحدة التعبئة", "وحدة المشتريات"] },
];

const historyOromo = [
  { year: "Sadaasa 2004 A.L.I.", title: "Jama'aan WKUMSJ hundeeffame", text: "Jama'aan bara 2004 A.L.I. kaampasii yeroo Wolkite keessatti barattoota 199 gadi ta'aniin hundeeffame. Obboleessa Ibrahim Behureyn fi obboleessa Khedir Mulugeta hoggansa jalqabaa ta'anii, obboleettota waliin hojii jalqaban." },
  { year: "2005 A.L.I.", title: "Kaampasii Gubretti ce'uu fi masjiida sharaa", text: "Hawaasni Muslimaa Gubretti barattoota simate. Barattoonni kaampasii duuba iddoo argatanii masjiida sharaa ijaaranii, yeroo booda akka diigamu ajajamanis hojii jama'aa itti fufan." },
  { year: "2006–2010 A.L.I.", title: "Waggaa obsaa, Masjiida Meqaa fi banamuu masjiida", text: "Barattoonni waggoota sadiif qorra, rooba fi aduu keessatti salaataa fi barataa turan. Gumaacha obboleettotaa fi hawaasaatiin lafti bitamee, Masjid Al-Ansar haaraan bara 2009 A.L.I. baname." },
  { year: "Seenaa dhalootaa", title: "Hundeeffitoota fi arjoomtoota kabajuu", text: "Qaamoleen Majlis, hawaasni Gubre, deeggartoonni Ahlul Khair, barattoonni hundeeffamanii fi eebbifaman Masjid Al-Ansar fi WKUMSJ'f aarsaa kaffalan kabajaan ni yaadatamu." },
];

const historyArabic = [
  { year: "هيدار 2004 بالتقويم الإثيوبي", title: "تأسيس جمعية الطلاب المسلمين بجامعة ولكيتي", text: "تأسست الجمعية رسميًا يوم الأحد في هيدار 2004 بالتقويم الإثيوبي، في الحرم المؤقت بمدينة ولكيتي، بمشاركة أقل من 199 طالبًا. وقاد التأسيس الأخ إبراهيم بحورين بصفته الأمير العام، والأخ خضر مولوغيتا بصفته نائب الأمير، إلى جانب أخوات مخلصات. وحتى بعد إزالة أول مصلّى بناه الطلاب، واصلوا تلاوة القرآن وأنشطة الجماعة بصبر ومثابرة." },
  { year: "2005 بالتقويم الإثيوبي", title: "الانتقال إلى حرم غوبري ومسجد القماش", text: "رحّب المجتمع المسلم في غوبري بالطلاب في مسجد عبد الرحمن وأقام لهم مأدبة صدقة. ومع القيود المفروضة على أماكن الصلاة داخل الحرم، حصل الطلاب على ساحة مفتوحة خلفه وبنوا مسجدًا تاريخيًا من القماش، وعملوا فيه من صلاة الصبح إلى المغرب بمساندة الأخوات. ثم فككوه بأيديهم والدموع في أعينهم عندما أُمروا بإزالته." },
  { year: "2006–2010 بالتقويم الإثيوبي", title: "سنوات الصبر ومسجد مِقّة وافتتاح المسجد الجديد", text: "لمدة ثلاث سنوات، صلى الطلاب وتعلموا في العراء في البرد والمطر والشمس، وعقدوا مجالس علمية في مسجد أنسا. ثم اشتروا أرضًا أمام الحرم بمبلغ 17,000 بر إثيوبي وأقاموا عليها مسجد مِقّة ووسّعوه. وبفضل تبرعات الأخوات بالذهب والفضة، وجمع 800,000 بر إثيوبي في أديس أبابا ومساجد الأقاليم، اشتروا أرضًا مساحتها 2,000 متر مربع. وبدعم من أهل الخير في أديس أبابا افتُتح المسجد الجديد في 12 غِنبوْت 2009 بالتقويم الإثيوبي، ثم بدأت أعمال التسوير وتوسعة أماكن الوضوء منذ 2010." },
  { year: "الإرث والعطاء", title: "تكريم المؤسسين وأهل الخير", text: "يُذكر بكل تقدير أعضاء المجلس الإسلامي، والمجتمع المسلم في غوبري والمنطقة، وأهل الخير في أديس أبابا والأقاليم، والطلاب المؤسسون والمتخرجون الذين بذلوا جهودهم لأجل مسجد الأنصار وجمعية WKUMSJ." },
];

const valuesOromo = [
  { title: "Dhugummaa", text: "Hojii keenya hundumaa niyyaa qulqulluu fi jaalala Rabbiitiin jalqabna; hojii keenyaas kunuunsa fi gara laafinaan raawwanna." },
  { title: "Miseensummaa", text: "Barataan hundi Masjid Al-Ansar keessatti salaachuu, barachuu fi hawaasa keessatti beekamuu qaba." },
  { title: "Beekumsa", text: "Qa'idaa fi Hifzii irraa hanga barnoota digriitti, amantii fi barnoota keessatti waliin guddanna." },
  { title: "Tajaajila fi Iftoomina", text: "Darul Khair fi Baytul Maal karaa ta'een barattootaa fi olloota keenyaaf itti gaafatamummaadhaan tajaajilla." },
];

const valuesArabic = [
  { title: "الإخلاص", text: "نبدأ أعمالنا بنيّة خالصة لله، ونحرص على أن تتجلى العناية والرحمة في أفعالنا." },
  { title: "الانتماء والأخوّة", text: "يستحق كل طالب مكانًا للصلاة والتعلّم والشعور بالانتماء في مسجد الأنصار." },
  { title: "المعرفة", text: "من القاعدة وحفظ القرآن إلى دروس المقررات الجامعية، ننمو معًا في الدين والدراسة." },
  { title: "الخدمة والشفافية", text: "من خلال دار الخير وبيت المال، نخدم الطلاب والجيران بمسؤولية وشفافية." },
];

function PageChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language } = useLanguage();
  const isAm = language === "am";
  const isOm = language === "om";
  const isAr = language === "ar";
  const arabicChrome: Record<string, string> = {
    "Close menu": "إغلاق القائمة",
    "Open menu": "فتح القائمة",
    "Join us": "انضموا إلينا",
    "Wolkite University logo": "شعار جامعة ولكيتي",
    "Wolkite Muslim Student Association": "جمعية الطلاب المسلمين بجامعة ولكيتي",
    "Making room for faith,": "نهيّئ مساحة للإيمان،",
    "friendship, and good work.": "والأخوّة والعمل الصالح.",
    "Stay connected": "ابقوا على تواصل",
    "Official Telegram (@wkumuslims)": "قناة تيليغرام الرسمية (@wkumuslims)",
    "TikTok (@wku.muslim.studen)": "تيك توك (@wku.muslim.studen)",
    "Rooted in faith. Open to the world.": "راسخون في الإيمان، منفتحون على العالم.",
  };
  const t = (en: string, am: string, om: string, ar?: string) => isAm ? am : isOm ? om : isAr ? (ar ?? arabicChrome[en] ?? en) : en;
  return (
    <div className="inner-page-shell">
      <header className="inner-header">
        <div className="nav-wrap">
          <a className="brand" href="/" aria-label={t("Wolkite Muslim Student Association home", "ወደ ወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ መነሻ ገጽ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite - fuula mana", "الرئيسية لجمعية طلاب ولكيتي المسلمين")}>
            <img className="brand-logo" src="/wolkite-university-logo.jpg" alt={t("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite", "شعار جامعة ولكيتي")} />
            <span className="brand-copy">
              <strong>{t("Wolkite Muslim Student Association", "ወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</strong>
            </span>
          </a>
          <nav className={`inner-nav ${menuOpen ? "is-open" : ""}`} aria-label={t("Primary navigation", "ዋና ማውጫ", "Menyu jalqabaa", "القائمة الرئيسية")}>
            <a href="/about">{t("About", "ስለ እኛ", "Waa'ee keenya", "من نحن")}</a>
            <a href="/programs">{t("Programs", "ፕሮግራሞች", "Sagantaalee", "البرامج")}</a>
            <a href="/gallery">{t("Gallery", "ማዕከለ ስዕላት", "Kuusaa suuraa", "المعرض")}</a>
            <a href="/donate">{t("Donate", "ይለግሱ", "Arjoomi", "تبرع")}</a>
            <a href="/" onClick={() => setMenuOpen(false)}>{t("Home", "መነሻ", "Mana", "الرئيسية")}</a>
            <a href="/#news">{t("News", "ዜና", "Oduu", "الأخبار")}</a>
            <a href="/#contact">{t("Contact", "ያግኙን", "Nu qunnamaa", "تواصل معنا")}</a>
            <a className="inner-admin-link" href="/admin">{t("Admin login", "የአስተዳዳሪ መግቢያ", "Seensa bulchiinsaa", "دخول الإدارة")}</a>
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            <a className="nav-join" href="/#support">
              {t("Join us", "ይቀላቀሉን", "Nu waliin ta'aa")} <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-toggle inner-menu-toggle"
              aria-label={menuOpen ? t("Close menu", "ማውጫውን ዝጋ", "Menyu cufi") : t("Open menu", "ማውጫውን ክፈት", "Menyu bani")}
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
              <img className="brand-logo" src="/wolkite-university-logo.jpg" alt={t("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite")} />
              <span className="brand-copy">
                <strong>{t("Wolkite Muslim Student Association", "ወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite")}</strong>
              </span>
            </a>
            <p>
              {t("Making room for faith,", "ለእምነት ቦታ እንፍጠር፣", "Amantiidhaaf bakka haa uumuu,")}
              <br />
              {t("friendship, and good work.", "ለወዳጅነትና ለመልካም ሥራ።", "hiriyummaa fi hojii gaariidhaaf.")}
            </p>
          </div>
          <div>
            <div className="section-kicker light-kicker">{t("Stay connected", "ከእኛ ጋር ይገናኙ", "Nu waliin qunnamaa")}</div>
            <a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer">
              {t("Official Telegram (@wkumuslims)", "ይፋዊ ቴሌግራም (@wkumuslims)", "Telegram mootummaa (@wkumuslims)")} <Send size={14} />
            </a>
            <a href={WKUMSJ_LINKS.tiktok} target="_blank" rel="noopener noreferrer">
              {t("TikTok (@wku.muslim.studen)", "ቲክቶክ (@wku.muslim.studen)", "TikTok (@wku.muslim.studen)")} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="inner-footer-note">
            <Sparkles size={15} /> {t("Rooted in faith. Open to the world.", "በእምነት ሥር የሰደደ፤ ለዓለም ክፍት።", "Amantiin hundeeffame; addunyaaf banaa.")}
          </div>
        </div>
        <FooterNavigation />
        <div className="page-width inner-footer-bottom">
          <span>{t("© 2026 Wolkite Muslim Student Association (WKUMSJ)", "© 2026 ወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ (WKUMSJ)", "© 2026 Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite (WKUMSJ)", "© 2026 جمعية الطلاب المسلمين بجامعة ولكيتي (WKUMSJ)")}</span>
          <span>English / አማርኛ / Afaan Oromo / العربية</span>
        </div>
      </footer>
    </div>
  );
}

export default function About() {
  const { language } = useLanguage();
  const isAm = language === "am";
  const isOm = language === "om";
  const isAr = language === "ar";

  return (
    <PageChrome>
      <main className="about-page" id="top">
        <section className="inner-hero about-hero">
          <div className="page-width inner-hero-grid">
            <div>
              <div className="eyebrow light-eyebrow">
                <span className="eyebrow-dot" /> 02 / {isAm ? "ስለ ጀመዓው (WKUMSJ)" : isOm ? "Waa'ee WKUMSJ" : isAr ? "عن الجمعية" : "About WKUMSJ"}
              </div>
              <h1>
                {isAm ? (
                  <>
                    በፅናት የተገነባ
                    <br />
                    <em>የእምነት እና የእውቀት</em>
                    <br />
                    ማህበረሰብ።
                  </>
                ) : isOm ? (
                  <>Hawaasa<br /><em>amantii fi beekumsa</em><br />irratti hundaa'e.</>
                ) : isAr ? (
                  <>مجتمعٌ<br /><em>بُني على</em><br />الصبر والمثابرة.</>
                ) : (
                  <>
                    A community
                    <br />
                    <em>built on</em>
                    <br />
                    perseverance.
                  </>
                )}
              </h1>
              <p>
                {isAm
                  ? "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ (WKUMSJ) ከህዳር 2004 ዓ.ም ጀምሮ ለአምልኮ፣ ለእውቀት፣ ለወንድማማችነትና ለበጎ አድራጎት የተቋቋመ የተማሪዎች ቤት ነው።"
                  : isOm ? "Jama'aan Barattoota Muslimaa Yunivarsiitii Wolkite (WKUMSJ) bara 2004 A.L.I. irraa eegalee Masjid Al-Ansar keessatti waaqeffannaa, beekumsa, obbolummaa fi tajaajilaaf mana barattootaa ta'ee hundeeffame." : isAr ? "تأسست جمعية الطلاب المسلمين بجامعة ولكيتي (WKUMSJ) في عام 2004 بالتقويم الإثيوبي، وهي بيتٌ طلابي للعبادة والعلم والأخوة والخدمة في مسجد الأنصار." : "Founded in Hidar 2004 E.C., Wolkite University Muslim Students Jema (WKUMSJ) is a student-led home for worship, knowledge, brotherhood/sisterhood, and service at Masjid Al-Ansar."}
              </p>
            </div>
            <div className="inner-hero-orbit">
              <div className="orbit-word">{isAm ? "ብርሃን" : isOm ? "Ifa" : "نُور"}</div>
              <div className="orbit-caption">
                {isAm ? "እምነት" : isOm ? "amantii" : isAr ? "إيمانٌ" : "faith"}
                <br />
                {isAm ? "በተግባር" : isOm ? "hojiirra" : isAr ? "في العمل" : "in action"}
              </div>
            </div>
          </div>
        </section>

        <section className="page-width about-intro">
          <div className="section-kicker">{isAm ? "አደረጃጀት እና አመራር" : isOm ? "Hoggansa fi gurmaa'ina" : isAr ? "القيادة والتنظيم" : "Leadership & organization"} <span /></div>
          <div className="about-intro-grid">
            <h2>
              {isAm ? (
                <>
                  የጀመዓው
                  <br />
                  <em>አመራር መዋቅር።</em>
                </>
              ) : isOm ? (
                <>Tajaajila<br /><em>waliinii qindeessuu.</em></>
              ) : isAr ? (
                <>منظمون<br /><em>للخدمة المشتركة.</em></>
              ) : (
                <>
                  Organized for
                  <br />
                  <em>shared service.</em>
                </>
              )}
            </h2>
            <div>
              <p>
                {isAm
                  ? "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ በዋና አመራር እና በአራት ዋና ዋና ዘርፎች ተደራጅቶ ይሰራል። በየዓመቱ የአመራር ለውጥ ሲደረግ የአዲሱ ዋና አሚር/አሚራ፣ ምክትል አሚር/አሚራ እና የዘርፍ አመራሮች ዝርዝር በአድሚን ዳሽቦርድ በኩል ይዘምናል።"
                  : isOm ? "WKUMSJ garee hoggansa hojii fi dameewwan ijoo afuriin geggeeffama. Jijjiirama hoggansaa waggaa waggaatti taasifamu keessatti maqaan fi itti gaafatamummaan hoggantootaa ni haaromfama." : isAr ? "تُدار جمعية الطلاب المسلمين بجامعة ولكيتي (WKUMSJ) من قِبل فريق قيادة تنفيذي وأربعة قطاعات رئيسية. وفي كل عام عند انتقال القيادة، يتم تحديث أسماء ومسؤوليات الأمير/الأميرة العام ونائب الأمير/الأميرة وقادة القطاعات عبر لوحة الإدارة." : "WKUMSJ is led by an executive leadership team and four core sectors. Each year during leadership transitions, the names and responsibilities of the Chief Amir/Amira, Deputy Amir/Amira, and sector leaders are updated through the Admin Dashboard."}
              </p>
              <p>
                {isAm
                  ? "በእህቶች በኩልም ራሱን የቻለ ዋና አሚራና ምክትል አሚራ ያሏቸው ሲሆን፣ በአራቱም ዘርፎች ስር የየዘርፉ አሚራዎችና አባላት ከወንዶቹ ጋር በሙሉ ተመሳሳይ ስርዓት ይንቀሳቀሳሉ።"
                  : isOm ? "Kutaan obboleettotaa hogganaa fi bakka bu'aa mataa isaa qaba; dameewwan afran keessatti caasaa fi seera hojii wal qixa ta'een hojjetu." : isAr ? "ويحتفظ قسم الأخوات بهيكل موازٍ يضم أميرته العامة ونائبتها وأميرات القطاعات الأربع — ويعمل وفق المبادئ وسير العمل نفسه تماماً." : "The Sisters' Section maintains a parallel structure with its own Chief Amira, Deputy Amira, and sector Amiras across all four sectors — operating under the exact same principles and workflow."}
              </p>
            </div>
          </div>
          <div className="mission-cards">
            {LEADERSHIP_ROLES.map((role, index) => (
              <article key={role.roleEn}>
                <span className="card-index">0{index + 1}</span>
                {index === 0 ? <ShieldCheck size={22} /> : <BookOpen size={22} />}
                <h3>{isAm ? role.roleAm : isOm ? leadershipOromo[index].title : isAr ? ["الأمير العام والأميرة العامة", "نائب الأمير ونائبة الأميرة"][index] : role.roleEn}</h3>
                <p>{isAm ? role.textAm : isOm ? leadershipOromo[index].text : isAr ? ["قيادة الأنشطة العامة للجماعة، وعقد اجتماعات الشورى، وتمثيل الجمعية داخل الحرم الجامعي وخارجه، والإشراف على المالية مع بيت المال.", "النيابة عن الأمير/الأميرة العام عند غيابهما، وتقييم أداء القطاعات، وإعداد التقارير، وتنسيق المراسلات والسجلات الرسمية."][index] : role.textEn}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-width about-sectors-section">
          <div className="section-kicker">{isAm ? "አራቱ ዋና ዋና ዘርፎች" : isOm ? "Dameewwan ijoo afran" : isAr ? "القطاعات الأربعة الرئيسية" : "The four core sectors"} <span /></div>
          <div className="values-heading">
            <h2>
              {isAm ? (
                <>
                  በተግባር የሚታይ
                  <br />
                  <em>የጀመዓ ስራ።</em>
                </>
              ) : isOm ? (
                <>Damee afur<br /><em>hojii irra jiran.</em></>
              ) : isAr ? (
                <>أربعة قطاعات<br /><em>تعمل لخدمة المجتمع.</em></>
              ) : (
                <>
                  Four sectors
                  <br />
                  <em>in motion.</em>
                </>
              )}
            </h2>
            <p>
              {isAm
                ? "እያንዳንዱ ዘርፍ የራሱ ንዑስ ክፍሎች ያሉት ሲሆን በወንዶችም በእህቶችም በትይዩ ይሰራል።"
                : isOm ? "Dameen hundi barattootaa fi hawaasa Gubre tajaajiluuf gareewwan addaa qaba." : isAr ? "يضم كل قطاع وحدات متخصصة لخدمة الطلاب والمجتمع المحيط في غوبري." : "Each sector carries specialized units serving students and the surrounding Gubre community."}
            </p>
          </div>
          <div className="sector-grid">
            {JEMA_SECTORS.map((sector, index) => (
              <article className="sector-card" key={sector.num}>
                <div className="sector-card-head">
                  <span className="sector-num">{sector.num}</span>
                  <h3>{isAm ? sector.titleAm : isOm ? sectorsOromo[index].title : isAr ? sectorsArabic[index].title : sector.titleEn}</h3>
                </div>
                <p>{isAm ? sector.summaryAm : isOm ? sectorsOromo[index].summary : isAr ? sectorsArabic[index].summary : sector.summaryEn}</p>
                <div className="sector-units">
                  {(isAm ? sector.unitsAm : isOm ? sectorsOromo[index].units : isAr ? sectorsArabic[index].units : sector.unitsEn).map((unit) => (
                    <span className="sector-unit-pill" key={unit}>
                      {unit}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="history-section">
          <div className="page-width">
            <div className="section-kicker">{isAm ? "የመስጂዱ እና የጀመዓው ታሪክ" : isOm ? "Seenaa Masjid Al-Ansar fi WKUMSJ" : isAr ? "تاريخ مسجد الأنصار وجمعية WKUMSJ" : "History of Masjid Al-Ansar & WKUMSJ"} <span /></div>
            <div className="history-heading">
              <h2>
                {isAm ? (
                  <>
                    ከ199 ተማሪዎች
                    <br />
                    <em>እስከ አል-አንሳር።</em>
                  </>
                ) : isOm ? (
                  <>Barattoota 199 irraa<br /><em>hanga Masjid Al-Ansaritti.</em></>
                ) : isAr ? (
                  <>من 199 طالبًا<br /><em>إلى مسجد الأنصار.</em></>
                ) : (
                  <>
                    From 199 students
                    <br />
                    <em>to Masjid Al-Ansar.</em>
                  </>
                )}
              </h2>
              <p>
                {isAm
                  ? "ህዳር 2004 ዓ.ም በወልቂጤ ጊዜያዊ ግቢ የተጀመረው ጉዞ በሰብር፣ በመስዋዕትነትና በአንድነት እዚህ ደርሷል።"
                  : isOm ? "Imalli bara 2004 A.L.I. Wolkite keessatti jalqabame obsaan, aarsaa fi tokkummaan har'a gahe." : isAr ? "بدأت الرحلة في هيدار 2004 بالتقويم الإثيوبي في حرم ولكيتي المؤقت، ووصلت إلى ما هي عليه اليوم بالصبر والتضحية والتكاتف." : "Every chapter from Hidar 2004 E.C. to today was written through patience, sacrifice, and community solidarity."}
              </p>
            </div>
            <div className="timeline">
              {HISTORY_TIMELINE.map((item, index) => (
                <article className="timeline-item" key={item.yearEn}>
                  <div className="timeline-marker">
                    <span>{index + 1}</span>
                  </div>
                  <div className="timeline-year">{isAm ? item.yearAm : isOm ? historyOromo[index].year : isAr ? historyArabic[index].year : item.yearEn}</div>
                  <div>
                    <h3>{isAm ? item.titleAm : isOm ? historyOromo[index].title : isAr ? historyArabic[index].title : item.titleEn}</h3>
                    <p>{isAm ? item.textAm : isOm ? historyOromo[index].text : isAr ? historyArabic[index].text : item.textEn}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mosque-history-note">
              <History size={20} />
              <div>
                  <strong>{isAm ? "የእህቶች ትይዩ መዋቅር" : isOm ? "Caasaa walqixa obboleettotaa" : isAr ? "الهيكل التنظيمي الموازي للأخوات" : "Sisters' Parallel Structure"}</strong>
                <p>
                  {isAm
                    ? "በእህቶች ጀመዓ በኩል ራሱን የቻለ ዋና አሚራ፣ ምክትል አሚራና የአራቱም ዘርፎች አሚራዎች በሙሉ ተመሳሳይ ስርዓትና መዋቅር ይሰራሉ።"
                    : isOm ? "Jama'aan obboleettotaa hoggansa mataa isaa qaba; dameewwan barnootaa, da'waa, hawaasummaa fi Baytul Maal keessatti caasaa walqixa ta'een hojjetu." : isAr ? "تعمل جماعة الأخوات بهيكل مستقل يضم الأميرة العامة ونائبتها وأميرات القطاعات الأربعة: التعليم والدعوة والشؤون الاجتماعية وبيت المال، مع تماثل كامل في التنظيم." : "The Sisters' Jema operates with its own Chief Amira, Deputy Amira, and sector Amiras across Academic, Da'wah, Social, and Baitul Mal with complete structural parity."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="page-width values-section">
          <div className="section-kicker">{isAm ? "የሚመሩን እሴቶች" : isOm ? "Duudhaa nu qajeelchan" : isAr ? "ما الذي يوجّهنا" : "What guides us"} <span /></div>
          <div className="values-heading">
            <h2>
              {isAm ? (
                <>
                  አራት መሰረታዊ
                  <br />
                  <em>እሴቶቻችን።</em>
                </>
                ) : isOm ? (
                  <>Karaa afur<br /><em>itti hirmaannu.</em></>
                ) : isAr ? (
                  <>أربع قيم<br /><em>نُجسّدها عمليًا.</em></>
                ) : (
                <>
                  Four ways we
                  <br />
                  <em>show up.</em>
                </>
              )}
            </h2>
            <p>
              {isAm
                ? "እሴቶቻችን እንዴት እንደምንቀበል፣ እንደምናስተምርና እንደምናገለግል ይቀርፃሉ።"
                : isOm ? "Duudhaaleen keenya simannaa, gurmaa'ina, barsiisuu fi tajaajila keenya qajeelchu." : isAr ? "قيمنا عملية؛ فهي ترسم طريقة استقبالنا وتنظيمنا وتعليمنا وخدمتنا." : "Our values are practical. They shape how we welcome, organize, teach, and serve."}
            </p>
          </div>
          <div className="values-grid">
            {values.map(({ icon: Icon, titleEn, titleAm, textEn, textAm }, index) => (
              <article key={titleEn}>
                <div className="value-top">
                  <span>0{index + 1}</span>
                  <Icon size={19} />
                </div>
                <h3>{isAm ? titleAm : isOm ? valuesOromo[index].title : isAr ? valuesArabic[index].title : titleEn}</h3>
                <p>{isAm ? textAm : isOm ? valuesOromo[index].text : isAr ? valuesArabic[index].text : textEn}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-width constitution-cta">
          <div>
            <div className="section-kicker light-kicker">{isAm ? "በግልፅነት የተገነባ" : isOm ? "Iftoomina irratti hundaa'e" : isAr ? "الشفافية نهجنا" : "Open by design"} <span /></div>
            <h2>
              {isAm ? "የምንወክለውን" : isOm ? "Waan nuti" : isAr ? "تعرّفوا على ما" : "Know what"}
              <br />
              <em>{isAm ? "የምንቆምለትን ይወቁ።" : isOm ? "dhaabbanne beekaa." : isAr ? "نمثّله." : "we stand for."}</em>
            </h2>
            <p>
              {isAm
                ? "የጀመዓውን ሕገ ደንብ ያንብቡ፤ ማህበረሰባችንን ተጠያቂና አቀባባይ የሚያደርጉትን መርሆች ይረዱ።"
                : isOm ? "Seera jama'aa dubbisi; qajeelfamoota hawaasa keenya itti gaafatamummaa fi simannaa qabu taasisan hubadhu." : isAr ? "اقرؤوا دستور الجماعة وتعرّفوا إلى المبادئ التي تحفظ مجتمعنا مسؤولًا ومرحّبًا بالجميع." : "Read the jema constitution and understand the principles that keep our community accountable and welcoming."}
            </p>
          </div>
          <button className="round-download" onClick={() => toast.info(isAm ? "የሕገ ደንቡ ማውረድ በቅርቡ ይገኛል።" : isOm ? "Seerri jama'aa yeroo dhiyootti buufachuuf ni argama." : isAr ? "سيُتاح تنزيل دستور الجماعة قريبًا." : "Constitution download coming soon")}>
            <BookOpen size={19} />
            <span>
              {isAm ? "ሕገ ደንቡን" : isOm ? "Seera" : isAr ? "اقرؤوا" : "Read the"}
              <br />
              {isAm ? "ያንብቡ" : isOm ? "dubbisi" : isAr ? "الدستور" : "constitution"}
            </span>
            <ChevronRight size={17} />
          </button>
        </section>
      </main>
    </PageChrome>
  );
}
