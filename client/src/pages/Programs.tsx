import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Compass,
  HeartHandshake,
  Menu,
  MessageCircle,
  MoonStar,
  Send,
  Sparkles,
  UsersRound,
  Video,
  X,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import FooterNavigation from "@/components/FooterNavigation";
import { WKUMSJ_LINKS } from "@/data/wkumsjData";

const fallbackPrograms = [
  {
    icon: BookOpen,
    imageUrl: undefined,
    labelEn: "Academic Tutorials & Trainings",
    labelAm: "አካዳሚክ ቲቶሪያልና ስልጠናዎች",
    metaEn: "Dynamic · Freshman & Degree",
    metaAm: "ተለዋዋጭ · ፍሬሽማን እና ዲግሪ",
    titleEn: "Tutorials, exam prep & skill trainings.",
    titleAm: "የኮርስ ቲቶሪያሎችና የፈተና ዝግጅት።",
    textEn: "Scheduled department & dorm tutorials for Freshman and Degree students (such as pre-exam Psychology prep) plus capacity trainings.",
    textAm: "ለፍሬሽማንና ለዲግሪ ተማሪዎች በቀንና በሰዓት የሚሰጡ ቲቶሪያሎች (ለምሳሌ የሳይኮሎጂ ቅድመ-ፈተና ዝግጅት) እና ስልጠናዎች።",
    tone: "sage",
  },
  {
    icon: Compass,
    imageUrl: undefined,
    labelEn: "Qur'an & Kitab Qir'at",
    labelAm: "የቁርዓንና የኪታብ ቂርዓት",
    metaEn: "Daily · Fajr, Asr & Maghrib–Isha",
    metaAm: "በየቀኑ · ፈጅር፣ ዐስር እና መግሪብ–ዒሻእ",
    titleEn: "From Qa'idah to Hifz & Kitab.",
    titleAm: "ከቃኢዳ እስከ ሂፍዝ እና የኪታብ ደርሶች።",
    textEn: "Qur'an recitation & memorization from Qa'idah to Hifz, plus Aqidah, Fiqh, Nahw, and Sirah lessons after Fajr, Asr, and Maghrib–Isha.",
    textAm: "ከቃኢዳ እስከ ሂፍዝ የቁርዓን ትምህርት እንዲሁም በአቂዳ፣ ፊቅህ፣ ነህው እና ሲራ የኪታብ ደርሶች።",
    tone: "sand",
  },
  {
    icon: Video,
    imageUrl: undefined,
    labelEn: "Weekly Da'wah Program",
    labelAm: "ሳምንታዊ የዳዕዋ ፕሮግራም",
    metaEn: "Every Thursday · Masjid Al-Ansar",
    metaAm: "በየሳምንቱ ሐሙስ · መስጂድ አል-አንሳር",
    titleEn: "Gathering every Thursday.",
    titleAm: "በየሳምንቱ ሐሙስ የዳዕዋ መርሃ-ግብር።",
    textEn: "Our fixed weekly Thursday Da'wah program with invited du'at, reminders for the heart, and weekly hadith reflections.",
    textAm: "በየሳምንቱ ሐሙስ የሚካሄድ ቋሚ ሳምንታዊ የዳዕዋ ፕሮግራም እና የሳምንቱ ሀዲስ ትምህርት።",
    tone: "blue",
  },
  {
    icon: UsersRound,
    imageUrl: undefined,
    labelEn: "Freshman & Remedial Welcome",
    labelAm: "የአዲስ እና የሪሚዲያል አቀባበል",
    metaEn: "Annual · Start of Year",
    metaAm: "ዓመታዊ · የዓመቱ መጀመሪያ",
    titleEn: "A warm welcome to Gubre campus.",
    titleAm: "ለአዲስና ሪሚዲያል ተማሪዎች ደማቅ አቀባበል።",
    textEn: "Annual orientation and support programs welcoming Freshman and Remedial brothers and sisters into the WKUMSJ family.",
    textAm: "አዲስ ገቢ እና ሪሚዲያል ወንድምና እህት ተማሪዎችን መቀበል፣ ከጀመዓው ጋር ማስተዋወቅና መደገፍ።",
    tone: "gold",
  },
  {
    icon: MoonStar,
    imageUrl: undefined,
    labelEn: "Istiqbal Ramadan, Iftar & Eid",
    labelAm: "የረመዳንና የዒድ ፕሮግራሞች",
    metaEn: "Annual · Ramadan & Eid",
    metaAm: "ዓመታዊ · ረመዳን እና ዒድ",
    titleEn: "Iftar, 27th Night & Darul Khair.",
    titleAm: "ኢፍጣር፣ የ27ኛው ሌሊት እና የረመዳን ፓኬጆች።",
    textEn: "Istiqbal Ramadan, daily masjid iftar, 27th Night fundraising, Darul Khair Ramadan food packages, and joyful Eid gatherings.",
    textAm: "የኢስቲቅባል ረመዳን፣ የመስጂድ ኢፍጣር፣ የ27ኛው ሌሊት ገቢ ማሰባሰቢያ፣ በዳሩል ኸይር የረመዳን ፓኬጆችና የዒድ ፕሮግራም።",
    tone: "rose",
  },
  {
    icon: HeartHandshake,
    imageUrl: undefined,
    labelEn: "GC Farewell & Program Archive",
    labelAm: "የተመራቂዎች ሽኝትና የቀድሞ ማህደር",
    metaEn: "Annual · Gallery & Archive",
    metaAm: "ዓመታዊ · ፎቶ እና ቪዲዮ ማህደር",
    titleEn: "Honoring graduates & memories.",
    titleAm: "የተመራቂ ተማሪዎች (GC) ሽኝትና ማህደር።",
    textEn: "Graduating Class (GC) farewell ceremonies and a preserved archive of photos, videos, and milestones in our Gallery.",
    textAm: "የተመራቂ ተማሪዎች (GC) የሽኝት ፕሮግራም እና ከዚህ በፊት የተነሱ ፎቶዎችና ቪዲዮዎች ማህደር።",
    tone: "slate",
  },
];

const iconMap = { "book-open": BookOpen, video: Video, compass: Compass, "moon-star": MoonStar, "heart-handshake": HeartHandshake, "users-round": UsersRound };

const schedule = [
  ["Daily", "Qur'an & Kitab Qir'at", "After Fajr, Asr & Maghrib–Isha", "Masjid Al-Ansar"],
  ["Weekdays", "Freshman & Degree Tutorials", "Scheduled by Dept. & Dorm", "Study Halls / Dorms"],
  ["Thursday", "Weekly Da'wah Program", "Weekly Gathering", "Masjid Al-Ansar"],
  ["Friday", "Jumu'ah Khutbah & Prayer", "1:15 PM", "Masjid Al-Ansar"],
];

const scheduleAm = [
  ["በየቀኑ", "የቁርአንና የኪታብ ቂርዓት", "ከፈጅር፣ ከዐስር እና ከመግሪብ–ዒሻ በኋላ", "መስጂድ አል-አንሳር"],
  ["በሳምንቱ የሥራ ቀናት", "ለፍሬሽማንና ለዲግሪ ተማሪዎች የትምህርት ድጋፍ", "በዲፓርትመንትና በማደሪያ መርሃ ግብር መሠረት", "የጥናት አዳራሾች / ማደሪያ ቤቶች"],
  ["ሐሙስ", "ሳምንታዊ የዳዕዋ ፕሮግራም", "ሳምንታዊ ጉባኤ", "መስጂድ አል-አንሳር"],
  ["ዓርብ", "የጁምዓ ኹጥባና ሶላት", "ከሰዓት በኋላ 1:15", "መስጂድ አል-አንሳር"],
];

const scheduleAr = [
  ["يومياً", "حلقات القرآن والكتب", "بعد الفجر والعصر والمغرب–العشاء", "مسجد الأنصار"],
  ["أيام الدراسة", "دروس التقوية والاختبارات", "حسب القسم والسكن", "قاعات الدراسة / السكن"],
  ["الخميس", "برنامج الدعوة الأسبوعي", "لقاء أسبوعي", "مسجد الأنصار"],
  ["الجمعة", "خطبة وصلاة الجمعة", "1:15 مساءً", "مسجد الأنصار"],
];

const fallbackProgramsAr = [
  { label: "الدروس الأكاديمية والتدريب", meta: "مرن · المستجدون والدرجة العلمية", title: "دروس تقوية، تحضير للاختبارات وتدريب مهارات.", text: "دروس مجدولة حسب القسم والسكن لطلاب السنة الأولى والدرجة العلمية بالإضافة إلى تدريبات بناء القدرات." },
  { label: "حلقات القرآن والكتب", meta: "يومياً · الفجر والعصر والمغرب–العشاء", title: "من القاعدة النورانية إلى الحفظ والكتب.", text: "تلاوة القرآن وحفظه من القاعدة إلى الحفظ، مع دروس العقيدة والفقه والنحو والسيرة بعد الفجر والعصر والمغرب–العشاء." },
  { label: "برنامج الدعوة الأسبوعي", meta: "كل خميس · مسجد الأنصار", title: "لقاءٌ أسبوعي كل خميس.", text: "برنامجنا الأسبوعي الثابت يوم الخميس مع دعاة مدعوين، ومواعظ للقلوب، وتأملات حديثية أسبوعية." },
  { label: "استقبال المستجدين والتمهيدي", meta: "سنوياً · بداية العام", title: "ترحيبٌ حار في حرم غوبري.", text: "برامج توجيه ودعم سنوية للترحيب بالطلاب والطالبات المستجدين والتمهيديين في عائلة الجماعة." },
  { label: "استقبال رمضان والإفطار والعيد", meta: "سنوياً · رمضان والعيد", title: "الإفطار، ليلة 27 ودار الخير.", text: "استقبال رمضان، إفطار المسجد اليومي، حملة ليلة 27، سلال دار الخير الرمضانية، ولقاءات العيد المباركة." },
  { label: "وداع الخريجين وأرشيف البرامج", meta: "سنوياً · المعرض والأرشيف", title: "تكريم الخريجين وحفظ الذكريات.", text: "حفلات وداع الخريجين وأرشيف محفوظ للصور والفيديوهات والمحطات المميزة في معرضنا." },
];

const fallbackProgramsOm = [
  { label: "Barnoota deeggarsaa fi leenjii", meta: "Barataa haaraa fi digrii · akka barbaachisummaa", title: "Barnoota, qormaata fi dandeettii qopheessuu.", text: "Barattootaaf barnoota deeggarsaa, qophii qormaataa fi leenjii dandeettii ni kennina." },
  { label: "Qur'aana fi kitaaba qara'uu", meta: "Guyyaa guyyaan · Fajrii, Asrii fi Maghrib–Ishaa", title: "Qa'idaarraa hanga hifzii fi kitaabaatti.", text: "Qur'aana qara'uu fi hifz, akkasumas Aqidaa, Fiqhii, Nahwii fi Siiraa ni baranna." },
  { label: "Sagantaa da'waa torban torbanii", meta: "Kamisa hunda · Masjid Al-Ansar", title: "Kamisa hunda walitti qabamna.", text: "Da'waa torban torbanii, yaadachiisa qalbii fi barnoota hadiisaa ni qaba." },
  { label: "Simannaa barattoota haaraa", meta: "Waggaa hunda · Jalqaba waggaa", title: "Kaampasii Gubretti simannaa gaarii.", text: "Barattoota haaraa fi remedial gara maatii WKUMSJtti simannaa fi deeggarsa kennina." },
  { label: "Sagantaalee Ramadaanaa fi Iidii", meta: "Waggaa hunda · Ramadaanaa fi Iidii", title: "Iftaar, halkan 27ffaa fi Darul Khair.", text: "Iftaar masjiidaa, deeggarsa halkan 27ffaa, paakeejii nyaataa Ramadaanaa fi walga'ii Iidii." },
  { label: "Sirna eebbaa fi kuusaa sagantaalee", meta: "Waggaa hunda · Suuraa fi kuusaa", title: "Barattoota eebbifamanii fi yaadannoo kabajuu.", text: "Sirna gaggeessaa barattoota eebbifamanii fi kuusaa suuraa, viidiyoo fi seenaawwan keenya." },
];

const scheduleOm = [
  ["Guyyaa hunda", "Qur'aana fi kitaaba qara'uu", "Fajrii, Asrii fi Maghrib–Ishaa booda", "Masjid Al-Ansar"],
  ["Guyyoota hojii", "Barnoota deeggarsaa", "Kutaa fi dormii irratti hundaa'a", "Galma barnootaa / dormii"],
  ["Kamisa", "Sagantaa da'waa torban torbanii", "Walga'ii torban torbanii", "Masjid Al-Ansar"],
  ["Jimaata", "Khuxbaa fi salaata Jum'aa", "1:15 PM", "Masjid Al-Ansar"],
];

function PageChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language } = useLanguage();
  const isAm = language === "am";
  const isOm = language === "om";
  const isAr = language === "ar";
  const copy = (en: string, am: string, om: string, ar?: string) => (isAm ? am : isOm ? om : isAr ? (ar ?? en) : en);
  return <div className="inner-page-shell"><header className="inner-header"><div className="nav-wrap"><a className="brand" href="/"><img className="brand-logo" src="/wolkite-university-logo.jpg" alt={copy("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite", "شعار جامعة ولكيتي")} /><span className="brand-copy"><strong>{copy("Wolkite Muslim Student Association", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</strong></span></a><nav className={`inner-nav ${menuOpen ? "is-open" : ""}`} aria-label={copy("Primary navigation", "ዋና ማውጫ", "Menyu jalqabaa", "القائمة الرئيسية")}><a href="/about">{copy("About", "ስለ እኛ", "Waa'ee keenya", "من نحن")}</a><a href="/programs">{copy("Programs", "ፕሮግራሞች", "Sagantaalee", "البرامج")}</a><a href="/gallery">{copy("Gallery", "ማዕከለ ስዕላት", "Kuusaa suuraa", "المعرض")}</a><a href="/donate">{copy("Donate", "ይለግሱ", "Arjoomi", "تبرع")}</a><a href="/">{copy("Home", "መነሻ", "Mana", "الرئيسية")}</a><a href="/#news">{copy("News", "ዜና", "Oduu", "الأخبار")}</a><a href="/#contact">{copy("Contact", "ያግኙን", "Nu qunnamaa", "تواصل معنا")}</a><a className="inner-admin-link" href="/admin">{copy("Admin login", "የአስተዳዳሪ መግቢያ", "Seensa bulchiinsaa", "دخول الإدارة")}</a></nav><div className="nav-actions"><LanguageToggle /><a className="nav-join" href="/#support">{copy("Join us", "ይቀላቀሉን", "Nu waliin ta'aa", "انضم إلينا")} <ArrowUpRight size={15} /></a><button className="menu-toggle inner-menu-toggle" aria-label={menuOpen ? copy("Close menu", "ማውጫውን ዝጋ", "Menyu cufi", "إغلاق القائمة") : copy("Open menu", "ማውጫውን ክፈት", "Menyu bani", "فتح القائمة")} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div></div></header>{children}<footer className="inner-footer"><div className="page-width inner-footer-grid"><div><a className="brand" href="/"><img className="brand-logo" src="/wolkite-university-logo.jpg" alt={copy("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite", "شعار جامعة ولكيتي")} /><span className="brand-copy"><strong>{copy("Wolkite Muslim Student Association", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</strong></span></a><p>{copy("Making room for faith,", "ለእምነት ቦታ እንፍጠር፣", "Amantiidhaaf bakka haa uumuu,", "نصنع مساحة للإيمان،")}<br />{copy("friendship, and good work.", "ለወዳጅነትና ለመልካም ሥራ።", "obbolummaa fi hojii gaariidhaaf.", "والأخوة والعمل الصالح.")}</p></div><div><div className="section-kicker light-kicker">{copy("Stay connected", "ከእኛ ጋር ይገናኙ", "Nu waliin qunnamaa", "ابق على تواصل")}</div><a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer">{copy("Official Telegram", "ዋናው የቴሌግራም ቻናል", "Telegram mootummaa", "تيليجرام الرسمي")} (@wkumuslims) <Send size={14} /></a><a href={WKUMSJ_LINKS.tiktok} target="_blank" rel="noopener noreferrer">TikTok (@wku.muslim.studen) <ArrowUpRight size={14} /></a></div><div className="inner-footer-note"><Sparkles size={15} /> {copy("Rooted in faith. Open to the world.", "በእምነት የተመሠረተ። ለዓለም ክፍት።", "Amantiin bu'uureffame; addunyaaf banaa.", "متجذرون في الإيمان. منفتحون على العالم.")}</div></div><FooterNavigation /><div className="page-width inner-footer-bottom"><span>© 2026 {copy("Wolkite Muslim Student Association", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</span><span>English / አማርኛ / Afaan Oromo / العربية</span></div></footer></div>;
}

export default function Programs() {
  const { language } = useLanguage();
  const isAm = language === "am";
  const isOm = language === "om";
  const isAr = language === "ar";
  const copy = (en: string, am: string, om: string, ar?: string) => (isAm ? am : isOm ? om : isAr ? (ar ?? en) : en);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [suggestForm, setSuggestForm] = useState({
    title: "",
    category: "",
    schedule: "",
    location: "",
    description: "",
    proposerName: "",
    proposerContact: "",
  });
  const suggestMutation = trpc.content.suggestProgram.useMutation({
    onSuccess: () => {
      toast.success(isOm ? "Yaadni sagantaa keessanii ergameera!" : isAm ? "የፕሮግራም ሐሳብዎ ተልኳል!" : "Your program suggestion has been submitted for admin review!");
      setSuggestOpen(false);
      setSuggestForm({ title: "", category: "", schedule: "", location: "", description: "", proposerName: "", proposerContact: "" });
    },
    onError: (err) => toast.error(err.message || "Failed to submit suggestion"),
  });
  const programsQuery = trpc.content.listPrograms.useQuery();
  const programs = programsQuery.data?.length
    ? programsQuery.data.map((item) => ({ ...item, label: isAr ? (item.categoryArabic || item.category) : language === "am" ? (item.categoryAmharic || item.category) : isOm ? (item.categoryOromo || item.category) : item.category, meta: isAr ? (item.scheduleArabic || item.schedule) : language === "am" ? (item.scheduleAmharic || item.schedule) : isOm ? (item.scheduleOromo || item.schedule) : item.schedule, title: isAr ? (item.titleArabic || item.title) : language === "am" ? (item.titleAmharic || item.title) : isOm ? (item.titleOromo || item.title) : item.title, text: isAr ? (item.descriptionArabic || item.description) : language === "am" ? (item.descriptionAmharic || item.description) : isOm ? (item.descriptionOromo || item.description) : item.description, place: isAr ? (item.locationArabic || item.location) : language === "am" ? (item.locationAmharic || item.location) : isOm ? (item.locationOromo || item.location) : item.location, icon: iconMap[item.icon as keyof typeof iconMap] || BookOpen, tone: "sage" }))
    : fallbackPrograms.map((item, index) => ({
        icon: item.icon,
        imageUrl: item.imageUrl,
        label: language === "am" ? item.labelAm : language === "om" ? fallbackProgramsOm[index].label : isAr ? fallbackProgramsAr[index].label : item.labelEn,
        meta: language === "am" ? item.metaAm : language === "om" ? fallbackProgramsOm[index].meta : isAr ? fallbackProgramsAr[index].meta : item.metaEn,
        title: language === "am" ? item.titleAm : language === "om" ? fallbackProgramsOm[index].title : isAr ? fallbackProgramsAr[index].title : item.titleEn,
        text: language === "am" ? item.textAm : language === "om" ? fallbackProgramsOm[index].text : isAr ? fallbackProgramsAr[index].text : item.textEn,
        place: undefined,
        tone: item.tone,
      }));
  return <PageChrome><main id="top" className="programs-page"><section className="inner-hero programs-hero"><div className="page-width inner-hero-grid"><div><div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> 03 / {copy("Programs & activities", "ፕሮግራሞች እና እንቅስቃሴዎች", "Sagantaalee fi sochiiwwan", "البرامج والأنشطة")}</div><h1>{isAm ? <>ለሚጠቅም<br /><em>ጊዜ ይስጡ።</em></> : isOm ? <>Yeroo kee kenni<br /><em>wanta barbaachisuuf.</em></> : isAr ? <>خصّص وقتاً<br /><em>لما يهم.</em></> : <>Make time<br /><em>for what</em><br />matters.</>}</h1><p>{copy("Learning, worship, and friendship — practical ways to keep faith close through campus life.", "በካምፓስ ሕይወት እምነትን ለመጠበቅ የሚያግዙ የመማር፣ የአምልኮ እና የጓደኝነት መንገዶች።", "Barnoota, waaqeffannaa fi hiriyummaa — jireenya kaampasii keessatti amantii keenya cimsuuf karaa qabatamaa.", "التعلّم والعبادة والأخوة — طرق عملية لإبقاء الإيمان قريباً في الحياة الجامعية.")}</p><div className="hero-actions"><a className="button button-sun" href="#program-list">{copy("Browse programs", "ፕሮግራሞችን ይመልከቱ", "Sagantaalee ilaali", "تصفح البرامج")} <ArrowUpRight size={17} /></a><a className="button button-ghost" href="#weekly-schedule">{copy("View weekly schedule", "ሳምንታዊ መርሃ ግብር", "Sagantaa torban keessaa", "عرض الجدول الأسبوعي")} <ArrowUpRight size={17} /></a></div></div><div className="programs-hero-art"><div className="programs-hero-number">{programs.length.toString().padStart(2, "0")}</div><div className="programs-hero-word">{isOm ? <>waliin<br /><em>ta'uu</em></> : isAr ? <>طرق<br /><em>للانتماء</em></> : <>ways to<br /><em>belong</em></>}</div><div className="programs-hero-ring" /></div></div></section>
    <section className="page-width program-intro"><div className="section-kicker">{copy("A rhythm for campus", "የካምፓስ ሕይወት ምት", "Sagantaa kaampasiif ta'u", "إيقاع للحياة الجامعية")} <span /></div><div className="program-intro-grid"><h2>{isAm ? <>ወደ ማህበረሰቡ<br /><em>የሚያስገባ በር ይምረጡ።</em></> : isOm ? <>Karaa tokko<br /><em>gara hawaasaatti filadhu.</em></> : isAr ? <>اختر باباً<br /><em>إلى المجتمع.</em></> : <>Choose a doorway<br /><em>into community.</em></>}</h2><p>{copy("Some weeks call for quiet study. Others need a room full of voices, a shared plate, or one honest question. Our programs are designed to meet students where they are — and invite them one step further.", "አንዳንድ ሳምንታት ጸጥ ያለ ጥናት ይፈልጋሉ። ሌሎች ደግሞ የጋራ ውይይት፣ የጋራ ማዕድ ወይም አንድ ቅን ጥያቄ ይፈልጋሉ። ፕሮግራሞቻችን ተማሪዎችን ባሉበት ለመድረስ እና አንድ እርምጃ ወደፊት ለመጋበዝ የተዘጋጁ ናቸው።", "Torban tokko tokko qo'annoo tasgabbaa'aa barbaada. Yeroo biraa immoo walga'ii, nyaata waliinii ykn gaaffii dhugaa barbaachisa. Sagantaaleen keenya barattoota bakka jiranitti simatu.", "بعض الأسابيع تتطلب دراسة هادئة، وأخرى تحتاج إلى حوار ومشاركة أو سؤال صادق. برامجنا مصممة لتلتقي بالطلاب حيث هم وتدعوهم خطوة للأمام.")}</p></div></section>
    <section className="page-width program-list" id="program-list"><div className="program-list-head"><div><div className="section-kicker">{copy("What’s happening", "ምን እየተካሄደ ነው", "Maal hojjetamaa jira", "ماذا يحدث")} <span /></div><h2>{isAm ? <>እንዳሉ<br /><em>ይምጡ።</em></> : isOm ? <>Akka jirtutti<br /><em>kottu.</em></> : isAr ? <>تعال كما<br /><em>أنت.</em></> : <>Come as you<br /><em>are.</em></>}</h2></div><span className="program-count">{programs.length.toString().padStart(2, "0")} {copy("programs", "ፕሮግራሞች", "sagantaa", "برامج")}<br />{copy("all year round", "ዓመቱን ሙሉ", "waggaa guutuu", "طوال العام")}</span></div><div className="program-grid">{programs.map(({ icon: Icon, imageUrl, label, meta, title, text, place }, index) => <article className={`program-card program-${["sage", "sand", "blue", "gold", "rose", "slate"][index % 6]}`} key={label}>{imageUrl && <div className="program-card-image"><img src={imageUrl} alt="" /></div>}<div className="program-card-top"><span className="program-icon"><Icon size={20} /></span><span>{meta}</span></div><div><div className="program-label">{label}</div><h3>{title}</h3><p>{text}</p>{place && <small dir={isAr ? "rtl" : "ltr"}>{place}</small>}</div></article>)}</div></section>
    <section className="schedule-section" id="weekly-schedule"><div className="page-width"><div className="schedule-head"><div><div className="section-kicker light-kicker">{copy("Same time next week", "በሚቀጥለው ሳምንት በዚሁ ሰዓት", "Torban dhufu yeroo wal fakkaatu", "في نفس الموعد الأسبوع القادم")} <span /></div><h2>{isAm ? <>ሳምንታዊ<br /><em>መርሃ ግብር።</em></> : isOm ? <>Sagantaa<br /><em>torbanii.</em></> : isAr ? <>الجدول<br /><em>الأسبوعي.</em></> : <>Weekly<br /><em>schedule.</em></>}</h2></div><p>{copy("Keep this rhythm close, then check the Events page for seasonal gatherings and one-off workshops.", "ይህንን መርሃ ግብር ይከታተሉ፤ ለወቅታዊ ጉባኤዎችና ልዩ ስልጠናዎች የዝግጅቶችን ገጽ ይመልከቱ።", "Yeroo kana yaadadhu; sagantaalee yeroo murtaa'aniif fuula sagantaalee ilaali.", "احفظ هذا الجدول وتابع صفحة الفعاليات للتجمعات الموسمية وورش العمل.")}</p></div><div className="schedule-table"><div className="schedule-table-head"><span>{copy("Day", "ቀን", "Guyyaa", "اليوم")}</span><span>{copy("Program", "ፕሮግራም", "Sagantaa", "البرنامج")}</span><span>{copy("Time", "ሰዓት", "Yeroo", "الوقت")}</span><span>{copy("Place", "ቦታ", "Bakka", "المكان")}</span></div>{(programsQuery.data?.length ? programsQuery.data.map((item) => [isAm ? (item.scheduleAmharic || item.schedule) : item.schedule, isAm ? (item.titleAmharic || item.title) : item.title, isAm ? (item.scheduleAmharic || item.schedule) : item.schedule, isAm ? (item.locationAmharic || item.location) : item.location]) : (isAm ? scheduleAm : isOm ? scheduleOm : isAr ? scheduleAr : schedule)).map(([day, program, time, place]) => <div className="schedule-row" key={`${day}-${program}`}><strong>{day}</strong><span>{program}</span><span><Clock3 size={14} /> {time}</span><span><CalendarDays size={14} /> {place}</span></div>)}</div></div></section>
    <section className="page-width programs-cta"><div className="programs-cta-icon"><MessageCircle size={24} /></div><div><div className="section-kicker">{copy("Can’t find your thing?", "የሚፈልጉትን አላገኙም?", "Waan barbaaddu hin argannee?", "لم تجد ما تبحث عنه؟")} <span /></div><h2>{isAm ? <>ጥሩ ሐሳብ<br /><em>ያምጡ።</em></> : isOm ? <>Yaada gaarii<br /><em>fidii.</em></> : isAr ? <>قدم فكرة<br /><em>جيدة.</em></> : <>Bring a good idea<br /><em>to the table.</em></>}</h2><p>{copy("Programs grow when students notice a need and choose to respond.", "ተማሪዎች ክፍተትን አይተው ምላሽ ሲሰጡ ፕሮግራሞች ያድጋሉ።", "Barattoonni fedhii hawaasaa hubatanii deebii kennuuf yeroo filatan sagantaaleen ni guddatu.", "تنمو البرامج عندما يلاحظ الطلاب حاجة ويختارون الاستجابة لها.")}</p></div><button className="button button-dark" onClick={() => setSuggestOpen(true)}>{copy("Suggest a program", "ፕሮግራም ይጠቁሙ", "Sagantaa yaadi", "اقترح برنامجاً")} <ArrowUpRight size={16} /></button></section>
    {suggestOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setSuggestOpen(false)}>
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold">{copy("Suggest a program", "አዲስ ፕሮግራም ይጠቁሙ", "Sagantaa haaraa yaadi", "اقترح برنامجاً")}</h3>
            <button type="button" className="rounded-full p-1 text-slate-500 hover:bg-slate-100" onClick={() => setSuggestOpen(false)} aria-label={copy("Close", "ዝጋ", "Cufi", "إغلاق")}><X size={20} /></button>
          </div>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              suggestMutation.mutate(suggestForm);
            }}
          >
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Program title", "የፕሮግራም ርዕስ", "Mata duree sagantaa", "عنوان البرنامج")}</label>
              <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("e.g. Weekend Tajwid Circle", "ለምሳሌ፡ የቅዳሜና እሁድ ተጅዊድ ክበብ", "Fakkeenyaaf: Marsaa Tajwiidaa", "مثال: حلقة التجويد الأسبوعية")} value={suggestForm.title} onChange={(e) => setSuggestForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Category", "ምድብ", "Gosa", "الفئة")}</label>
                <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("e.g. Qur'an & Learning", "ለምሳሌ፡ ቁርአን እና ትምህርት", "Fakkeenyaaf: Qur'aana fi Barnoota", "مثال: القرآن والتعلم")} value={suggestForm.category} onChange={(e) => setSuggestForm((f) => ({ ...f, category: e.target.value }))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Schedule", "መርሃ ግብር", "Yeroo", "الموعد")}</label>
                <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("e.g. Saturdays 9:00 AM", "ለምሳሌ፡ ቅዳሜ 3:00 ሰዓት", "Fakkeenyaaf: Sanbata 9:00 AM", "مثال: السبت 9:00 صباحاً")} value={suggestForm.schedule} onChange={(e) => setSuggestForm((f) => ({ ...f, schedule: e.target.value }))} />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Location", "ቦታ", "Bakka", "المكان")}</label>
              <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("e.g. Masjid Al-Ansar", "ለምሳሌ፡ መስጂድ አል-አንሳር", "Fakkeenyaaf: Masjiida Al-Ansaar", "مثال: مسجد الأنصار")} value={suggestForm.location} onChange={(e) => setSuggestForm((f) => ({ ...f, location: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Description", "መግለጫ", "Ibsa", "الوصف")}</label>
              <textarea required rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("Describe the program idea and who it helps...", "የፕሮግራሙን ሐሳብና ማንን እንደሚጠቅም ይግለጹ...", "Yaada sagantichaa fi eenyuuf akka gargaaru ibsi...", "اشرح فكرة البرنامج ومن يستفيد منه...")} value={suggestForm.description} onChange={(e) => setSuggestForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Your name", "ስምዎ", "Maqaa kee", "اسمك")}</label>
                <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("Full name", "ሙሉ ስም", "Maqaa guutuu", "الاسم الكامل")} value={suggestForm.proposerName} onChange={(e) => setSuggestForm((f) => ({ ...f, proposerName: e.target.value }))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{copy("Phone or Telegram", "ስልክ ወይም ቴሌግራም", "Bilbila / Telegram", "الهاتف أو تيليجرام")}</label>
                <input required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder={copy("@username or +251...", "@username ወይም +251...", "@username ykn +251...", "@username أو +251...")} value={suggestForm.proposerContact} onChange={(e) => setSuggestForm((f) => ({ ...f, proposerContact: e.target.value }))} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50" onClick={() => setSuggestOpen(false)}>{copy("Cancel", "ሰርዝ", "Haqi", "إلغاء")}</button>
              <button type="submit" disabled={suggestMutation.isPending} className="rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-60">
                {suggestMutation.isPending ? copy("Submitting...", "በመላክ ላይ...", "Ergamaa jira...", "جارٍ الإرسال...") : copy("Submit suggestion", "ጥቆማውን ላክ", "Yaada ergi", "إرسال الاقتراح")}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
  </main></PageChrome>;
}
