import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Copy,
  Facebook,
  HeartHandshake,
  Instagram,
  Library,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoonStar,
  Play,
  Quote,
  Send,
  Sparkles,
  Sunrise,
  UsersRound,
  Video,
  X,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import FooterNavigation from "@/components/FooterNavigation";
import { WKUMSJ_CONTACT, WKUMSJ_LINKS } from "@/data/wkumsjData";
import JoinForm from "@/components/JoinForm";

const heroImage = "/images/masjid-al-ansar.jpg";
const mosqueImage = "/images/masjid-al-ansar.jpg";
const newsImages = {
  halaqah: "/images/green-dome-dawn.jpg",
  lecture: "/images/sky-dome-birds.jpg",
  iftar: "/images/arches-lanterns.jpg",
};

const fallbackPrayerTimes = [
  { name: "Fajr", time: "05:12", icon: Sunrise },
  { name: "Dhuhr", time: "12:41", icon: SunIcon },
  { name: "Asr", time: "15:58", icon: Compass },
  { name: "Maghrib", time: "18:22", icon: MoonStar },
  { name: "Isha", time: "19:34", icon: MoonStar },
];

function getWolkiteNowMinutes(): number {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return hour * 60 + minute;
}

function getNextPrayerIndex(times: { time: string }[], nowMinutes: number): number {
  for (let i = 0; i < times.length; i++) {
    const [h, m] = times[i].time.split(":").map(Number);
    if (!Number.isNaN(h) && !Number.isNaN(m) && h * 60 + m > nowMinutes) {
      return i;
    }
  }
  return 0;
}

const quickLinks = [
  { labelEn: "Events", labelAm: "ዝግጅቶች", labelOm: "Sagantaalee", labelAr: "الفعاليات", detailEn: "Gather, learn, belong", detailAm: "ተሰባሰቡ፣ ይማሩ፣ ይተሳሰሩ", detailOm: "Walitti qabamaa, baradhaa, miseensa ta'aa", detailAr: "اجتمع، تعلّم، وانتمِ", icon: CalendarDays, href: "/programs", external: false },
  { labelEn: "Lectures", labelAm: "ትምህርቶች", labelOm: "Barnoota", labelAr: "المحاضرات", detailEn: "Knowledge in motion", detailAm: "እውቀት በተግባር", detailOm: "Beekumsa hojiirra oolchu", detailAr: "علمٌ يُعمل به", icon: Video, href: WKUMSJ_LINKS.telegramDawah, external: true },
  { labelEn: "Library", labelAm: "ቤተ መጻሕፍት", labelOm: "Maktaba", labelAr: "المكتبة", detailEn: "Quran, Hadith & more", detailAm: "ቁርአን፣ ሐዲስ እና ሌሎችም", detailOm: "Qur'aana, Hadiisa fi kanneen biroo", detailAr: "القرآن والحديث والمزيد", icon: Library, href: WKUMSJ_LINKS.telegramLibrary, external: true },
  { labelEn: "Donate", labelAm: "ይለግሱ", labelOm: "Arjoomi", labelAr: "تبرع", detailEn: "Give with purpose", detailAm: "በዓላማ ይለግሱ", detailOm: "Kaayyoo gaariif arjoomi", detailAr: "عطاءٌ بهدف", icon: HeartHandshake, href: "/donate", external: false },
];

const fallbackNews = [
  {
    image: newsImages.halaqah,
    tag: "Community",
    excerpt: "",
    date: "14 Sep 2024",
    title: "Small circles, lasting change: the new weekly halaqah",
    accent: "#d5e6c7",
  },
  {
    image: newsImages.lecture,
    tag: "Knowledge",
    excerpt: "",
    date: "06 Sep 2024",
    title: "Mercy in motion: reflections from our Friday lecture",
    accent: "#f1dfb2",
  },
  {
    image: newsImages.iftar,
    tag: "Together",
    excerpt: "",
    date: "29 Aug 2024",
    title: "A table for everyone: our Ramadan iftar fund opens",
    accent: "#d7dce6",
  },
];

const fallbackNewsOm = [
  { ...fallbackNews[0], tag: "Hawaasa", title: "Walga'ii xixiqqaa, jijjiirama guddaa: halaqaan torban torbanii" },
  { ...fallbackNews[1], tag: "Beekumsa", title: "Rahmata hojii irra ooluu: yaadannoo barnoota Jimaataa" },
  { ...fallbackNews[2], tag: "Waliin", title: "Nyaata nama hundaaf: deeggarsi iftaara Ramadaanaa jalqabe" },
];

function SunIcon(props: React.ComponentProps<"svg">) {
  return <Sparkles {...props} />;
}

function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15Z" />
    </svg>
  );
}

function scrollToTarget(target: string) {
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const newsTrackRef = useRef<HTMLDivElement>(null);
  const [prayerTimes, setPrayerTimes] = useState(fallbackPrayerTimes);
  const [nowMinutes, setNowMinutes] = useState(getWolkiteNowMinutes);
  const { language } = useLanguage();
  const isAm = language === "am";
  const isOm = language === "om";
  const isAr = language === "ar";
  const tr = (en: string, am: string, om: string, ar: string) => (isAm ? am : isOm ? om : isAr ? ar : en);

  useEffect(() => {
    let active = true;
    fetch("https://api.aladhan.com/v1/timings?latitude=8.2872&longitude=37.7819&method=3")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const timings = data?.data?.timings;
        if (!active || !timings) return;
        const clean = (val: string) => String(val ?? "").split(" ")[0];
        setPrayerTimes([
          { name: "Fajr", time: clean(timings.Fajr) || "05:12", icon: Sunrise },
          { name: "Dhuhr", time: clean(timings.Dhuhr) || "12:41", icon: SunIcon },
          { name: "Asr", time: clean(timings.Asr) || "15:58", icon: Compass },
          { name: "Maghrib", time: clean(timings.Maghrib) || "18:22", icon: MoonStar },
          { name: "Isha", time: clean(timings.Isha) || "19:34", icon: MoonStar },
        ]);
      })
      .catch(() => {});

    const timer = window.setInterval(() => {
      setNowMinutes(getWolkiteNowMinutes());
    }, 60_000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const wolkiteDateLabel = new Intl.DateTimeFormat(isAm ? "am-ET" : isAr ? "ar-SA" : "en-US", {
    timeZone: "Africa/Addis_Ababa",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
  const nextPrayerIndex = getNextPrayerIndex(prayerTimes, nowMinutes);
  const newsQuery = trpc.content.listNews.useQuery({ limit: 3 });
  const news = (newsQuery.data ?? []).map((item, index) => ({
    image: item.imageUrl || Object.values(newsImages)[index % 3],
    tag: isAr ? "المجتمع" : isAm ? "ማህበረሰብ" : isOm ? "Hawaasa" : "Community",
    date: item.dateLabel,
    title: isAr ? (item.titleArabic || item.title) : language === "am" ? (item.titleAmharic || item.title) : isOm ? (item.titleOromo || item.title) : item.title,
    excerpt: isAr ? (item.excerptArabic || item.excerpt) : language === "am" ? (item.excerptAmharic || item.excerpt) : isOm ? (item.excerptOromo || item.excerpt) : item.excerpt,
    accent: ["#d5e6c7", "#f1dfb2", "#d7dce6"][index % 3],
  }));

  const closeMenu = () => setMenuOpen(false);
  const handleNav = (target: string) => {
    closeMenu();
    scrollToTarget(target);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("CBE · 1000722510619");
      toast.success(language === "am" ? "የCBE ሂሳብ ቁጥር ተቀድቷል" : "CBE account number copied");
    } catch {
      toast.info("CBE · 1000722510619");
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" onClick={() => handleNav("#top")} aria-label={tr("Wolkite Muslim Student Association home", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ መነሻ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite - fuula mana", "الرئيسية لجمعية طلاب ولكيتي المسلمين")}>
            <img className="brand-logo" src="/wolkite-university-logo.jpg" alt={tr("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite", "شعار جامعة ولكيتي")} />
            <span className="brand-copy">
              <strong>{tr("Wolkite Muslim Student Association", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</strong>

            </span>
          </a>
          <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label={tr("Primary navigation", "ዋና ማውጫ", "Menyu jalqabaa", "القائمة الرئيسية")}>
            <a href="/about">{tr("About", "ስለ እኛ", "Waa'ee keenya", "من نحن")}</a>
            <a href="/programs">{tr("Programs", "ፕሮግራሞች", "Sagantaalee", "البرامج")}</a>
            <a href="/gallery">{tr("Gallery", "ማዕከለ ስዕላት", "Kuusaa suuraa", "المعرض")}</a>
            <a href="/donate">{tr("Donate", "ይለግሱ", "Arjoomi", "تبرع")}</a>
            <a href="#news" onClick={() => handleNav("#news")}>{tr("News", "ዜና", "Oduu", "الأخبار")}</a>
            <a href="#contact" onClick={() => handleNav("#contact")}>{tr("Contact", "ያግኙን", "Nu qunnamaa", "تواصل معنا")}</a>
            <a className="nav-admin" href="/admin">{tr("Admin login", "የአስተዳዳሪ መግቢያ", "Seensa bulchiinsaa", "دخول الإدارة")}</a>
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            <button className="nav-join" onClick={() => handleNav("#support")}>{tr("Join us", "ይቀላቀሉን", "Nu waliin ta'aa", "انضم إلينا")} <ArrowUpRight size={15} /></button>
            <button className="menu-toggle" aria-label={menuOpen ? tr("Close menu", "ማውጫውን ዝጋ", "Menyu cufi", "إغلاق القائمة") : tr("Open menu", "ማውጫውን ክፈት", "Menyu bani", "فتح القائمة")} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-noise" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> {tr("A place to grow in faith", "በእምነት የምንበቅልበት ቦታ", "Amantiin keessatti guddachuuf bakka", "مكان للنمو في الإيمان")}</div>
              <h1>{isAm ? <>በእምነት የተተከለ።<br /><em>ለዓለም ክፍት።</em></> : isOm ? <>Amantiin hundeeffamne.<br /><em>Addunyaaf banaa.</em></> : isAr ? <>متجذرون في الإيمان.<br /><em>منفتحون على العالم.</em></> : <>Rooted in faith.<br /><em>Open to the world.</em></>}</h1>
              <p className="hero-lede">{tr("A community of Muslim students at Wolkite University, learning, serving, and building a better tomorrow together.", "በወልቂጤ ዩኒቨርሲቲ የሚማሩ፣ የሚያገለግሉ እና የተሻለ ነገን በጋራ የሚገነቡ የሙስሊም ተማሪዎች ማህበረሰብ።", "Hawaasa barattoota Muslimaa Yunivarsiitii Wolkite keessatti baratan, tajaajilan, boru gaarii waliin ijaaran.", "مجتمع من الطلاب المسلمين في جامعة ولكيتي، نتعلم ونخدم ونبني غداً أفضل معاً.")}</p>
              <div className="hero-actions">
                <button className="button button-sun" onClick={() => handleNav("#support")}>{tr("Join the community", "ማህበረሰቡን ይቀላቀሉ", "Hawaasatti makami", "انضم إلى المجتمع")} <ArrowUpRight size={17} /></button>
                <button className="button button-ghost" onClick={() => handleNav("#events")}>{tr("Explore events", "ፕሮግራሞችን ይመልከቱ", "Sagantaalee ilaali", "استكشف الفعاليات")} <ArrowDownRight size={17} /></button>
              </div>
              <div className="hero-meta">
                <div className="avatar-stack" aria-hidden="true"><span>Y</span><span>A</span><span>M</span><span>+</span></div>
                <span>{tr("Students making room for one another", "ተማሪዎች ለሌሎች ቦታ የሚሰጡበት", "Barattoonni waliif bakka uumuu", "طلاب يصنعون مساحة لبعضهم البعض")}</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Masjid Al-Ansar at Wolkite University">
              <div className="hero-image-wrap">
                <img src={heroImage} alt="Masjid Al-Ansar at Wolkite University" />
                <div className="image-wash" />
                <div className="image-label"><MapPin size={13} /> Masjid Al-Ansar · Wolkite</div>
              </div>
              <div className="floating-note note-bottom"><span className="note-number">05</span><span>{isAm ? <>የዕለት ሶላቶች<br /><small>አንድ የጋራ ምት</small></> : isOm ? <>salaata guyyaa<br /><small>sirna tokko waliin</small></> : isAr ? <>صلوات يومية<br /><small>إيقاع واحد مشترك</small></> : <>daily prayers<br /><small>one shared rhythm</small></>}</span></div>
              <div className="art-ring" />
            </div>
          </div>
            <div className="scroll-cue"><span>{tr("Scroll to explore", "ለማሰስ ወደ ታች ይውረዱ", "Ilaaluuf gadi siqi", "مرر للاستكشاف")}</span><span className="scroll-line" /></div>
        </section>

        <section className="welcome-band page-width" id="about">
          <div className="section-kicker">01 <span /> {tr("About the jema", "ስለ ጀመዓው", "Waa'ee jama'aa", "عن الجماعة")}</div>
          <div className="welcome-grid">
            <div className="welcome-heading"><h2>{isAm ? <>ካምፓስ<br /><em>ልዩ</em> ይሆናል<br />አባል ሲሆኑ።</> : isOm ? <>Kaampasiin<br /><em>adda</em> ta'a<br />yeroo miseensa taatu.</> : isAr ? <>الحرم الجامعي<br /><em>يبدو مختلفاً</em><br />عندما تنتمي.</> : <>A campus feels<br /><em>different</em> when<br />you belong.</>}</h2></div>
            <div className="welcome-text"><p>{tr("Wolkite Muslim Student Association is a home for worship, friendship, and purposeful action. We make space for students to ask better questions, care for their neighbors, and keep their faith close through every season of campus life.", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ ለአምልኮ፣ ለወንድማማችነት እና ለበጎ ሥራ የተዘጋጀ ቤት ነው። ተማሪዎች የተሻሉ ጥያቄዎችን እንዲጠይቁ፣ ጎረቤቶቻቸውን እንዲንከባከቡ እና በካምፓስ ሕይወት ውስጥ እምነታቸውን እንዲጠብቁ ቦታ እንፈጥራለን።", "Waldaan Barattoota Muslimaa Yunivarsiitii Wolkite bakka waaqeffannaa, hiriyummaa fi hojii kaayyoo qabuuti. Barattoonni gaaffii gaarii gaafatan, ollaa isaanii kunuunsan, amantii isaanii cimsatan bakka ni qopheessina.", "جمعية الطلاب المسلمين بجامعة ولكيتي هي بيت للعبادة والأخوة والعمل الهادف. نوفر مساحة للطلاب لطرح أسئلة أفضل، ورعاية جيرانهم، والحفاظ على إيمانهم في كل مراحل الحياة الجامعية.")}</p><a className="text-link" href="/about">{tr("Read our story", "ታሪካችንን ያንብቡ", "Seenaa keenya dubbisi", "اقرأ قصتنا")} <ChevronRight size={16} /></a></div>
            <div className="welcome-stat"><span className="stat-number">01</span><span className="stat-label">{isAm ? <>አንድ ማህበረሰብ<br />ብዙ ጉዞዎች</> : isOm ? <>Hawaasa<br />imala hedduu</> : isAr ? <>مجتمع واحد<br />رحلات متعددة</> : <>community<br />many journeys</>}</span></div>
          </div>
        </section>

        <section className="mosque-section page-width" id="mosque">
          <div className="mosque-photo-wrap"><img src={mosqueImage} alt={isOm ? "Masjid Al-Ansar minaree fi mooraa magariisaa wajjin" : "Masjid Al-Ansar with its minaret and green courtyard"} /><span className="mosque-photo-label"><MapPin size={13} /> Wolkite, Ethiopia</span></div>
          <div className="mosque-copy"><div className="section-kicker">02 <span /> {tr("Our mosque", "የእኛ መስጊድ", "Masjiida keenya", "مسجدنا")}</div><h2>{isAm ? "የእኛ የእምነት ቤት።" : isOm ? "Mana amantii keenya." : isAr ? <>مكانٌ<br /><em>تعود إليه.</em></> : <>A place to<br /><em>return to.</em></>}</h2><p>{tr("This is our mosque — a calm home for prayer, learning, friendship, and the everyday moments that make campus feel like a community.", "ይህ መስጊድ ለወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች የሶላት፣ የጓደኝነት እና የመማር ቤት ነው።", "Masjiidni kun barattoota Muslimaa Yunivarsiitii Wolkiteef mana salaataa, hiriyummaa fi barnootaati.", "هذا هو مسجدنا — بيتٌ هادئ للصلاة والتعلم والأخوة واللحظات اليومية التي تجعل الحرم الجامعي مجتمعاً حقيقياً.")}</p><div className="mosque-details"><span><Building2 size={16} /> {tr("Masjid Al-Ansar", "መስጂድ አል-አንሳር", "Masjid Al-Ansar", "مسجد الأنصار")}</span><span><MapPin size={16} /> {tr("Wolkite University campus", "የወልቂጤ ዩኒቨርሲቲ ካምፓስ", "Kaampasii Yunivarsiitii Wolkite", "حرم جامعة ولكيتي")}</span></div><a className="text-link" href="/gallery">{tr("See community memories", "የማህበረሰብ ትውስታዎችን ይመልከቱ", "Yaadannoowwan hawaasaa ilaali", "شاهد ذكريات المجتمع")} <ChevronRight size={16} /></a></div>
        </section>

        <section className="prayer-section" id="prayer-times">
          <div className="page-width prayer-inner">
            <div className="prayer-intro"><div className="section-kicker light-kicker">03 <span /> {tr("Today in Wolkite", "ዛሬ በወልቂጤ", "Har'a Wolkite keessatti", "اليوم في ولكيتي")}</div><h2>{isAm ? <>የሶላት<br /><em>ሰዓታት።</em></> : isOm ? <>Yeroo<br /><em>salaataa.</em></> : isAr ? <>أوقات<br /><em>الصلاة.</em></> : <>Keep the<br /><em>rhythm.</em></>}</h2><p>{tr("Prayer times for Wolkite", "የወልቂጤ የሶላት ሰዓታት", "Yeroo salaataa Wolkiteef", "مواقيت الصلاة في ولكيتي")}<br />{wolkiteDateLabel}</p></div>
            <div className="prayer-list">{prayerTimes.map(({ name, time, icon: Icon }, index) => <div className={`prayer-card ${index === nextPrayerIndex ? "is-next" : ""}`} key={name}><Icon size={17} /><span className="prayer-name">{isAm ? ["ፈጅር", "ዙህር", "አስር", "መግሪብ", "ኢሻ"][index] : isOm ? ["Fajrii", "Zuhrii", "Asrii", "Maghrib", "Ishaa"][index] : isAr ? ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"][index] : name}</span><strong>{time}</strong>{index === nextPrayerIndex && <span className="next-label">{tr("next", "ቀጣይ", "Itti aanu", "التالي")}</span>}</div>)}</div>
          </div>
        </section>

        <section className="quick-section page-width" id="events">
          <div className="section-head"><div><div className="section-kicker">04 <span /> {tr("Find your place", "የሚስማማዎትን ያግኙ", "Bakka kee filadhu", "اعثر على مكانك")}</div><h2>{isAm ? <>ለሁሉም<br /><em>ልብ የሚሆን።</em></> : isOm ? <>Onneen hundi<br /><em>wanti isaaf jira.</em></> : isAr ? <>شيءٌ لكل<br /><em>قلب.</em></> : <>Something for<br /><em>every heart.</em></>}</h2></div><p>{tr("Whether you are here to learn, listen, give, or simply find a familiar face — start anywhere.", "ለመማር፣ ለማዳመጥ፣ ለመለገስ ወይም የሚያውቁትን ፊት ለማግኘት እዚህ ከሆኑ፣ ከዚህ ይጀምሩ።", "Barachuuf, dhaggeeffachuuf, arjoomuuf yookaan nama beektan argachuuf as dhuftee? As irraa jalqabi.", "سواء كنت هنا للتعلم أو الاستماع أو العطاء أو للقاء إخوتك — ابدأ من أي مكان.")}</p></div>
          <div className="quick-grid">{quickLinks.map(({ labelEn, labelAm, labelOm, labelAr, detailEn, detailAm, detailOm, detailAr, icon: Icon, href, external }, index) => <a className={`quick-card quick-card-${index + 1}`} key={labelEn} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}><span className="quick-icon"><Icon size={20} /></span><span><strong>{tr(labelEn, labelAm, labelOm, labelAr)}</strong><small>{tr(detailEn, detailAm, detailOm, detailAr)}</small></span><ArrowUpRight className="quick-arrow" size={20} /></a>)}</div>
        </section>

        <section className="news-section page-width" id="news">
          <div className="section-head news-head"><div><div className="section-kicker">05 <span /> {tr("From the community", "ከማህበረሰቡ", "Hawaasa keessaa", "من المجتمع")}</div><h2>{isAm ? <>የጀመዓው<br /><em>ዜናዎች።</em></> : isOm ? <>Oduu<br /><em>jama'aa.</em></> : isAr ? <>أخبار<br /><em>الجماعة.</em></> : <>Notes from<br /><em>the jema.</em></>}</h2></div><button className="text-link" onClick={() => toast.info(tr("All news coming soon", "ሁሉም ዜናዎች በቅርቡ ይገኛሉ", "Oduun hundi yeroo dhiyootti ni argama", "جميع الأخبار قريباً"))}>{tr("See all news", "ሁሉንም ዜናዎች ይመልከቱ", "Oduu hunda ilaali", "عرض جميع الأخبار")} <ChevronRight size={16} /></button></div>
          <div className="news-grid" ref={newsTrackRef}>{news.map((item) => <article className="news-card" key={item.title}><div className="news-image"><img src={item.image} alt="" /><span className="news-tag" style={{ backgroundColor: item.accent }}>{item.tag}</span></div><div className="news-info"><span className="news-date">{item.date}</span><h3>{item.title}</h3>{item.excerpt && <p className="news-excerpt" dir={isAr ? "rtl" : "ltr"}>{item.excerpt}</p>}<button className="read-more" onClick={() => toast.info(tr("Article coming soon", "ጽሑፉ በቅርቡ ይገኛል", "Oduun kun yeroo dhiyootti ni argama", "المقال قريباً"))}>{tr("Read story", "ታሪኩን ያንብቡ", "Oduu dubbisi", "اقرأ القصة")} <ArrowUpRight size={15} /></button></div></article>)}</div>
          <div className="mobile-swap-controls" aria-label="Swap news cards">
            <button type="button" className="swap-btn" aria-label="Previous image" onClick={() => newsTrackRef.current?.scrollBy({ left: -290, behavior: "smooth" })}><ChevronLeft size={18} /></button>
            <button type="button" className="swap-btn" aria-label="Next image" onClick={() => newsTrackRef.current?.scrollBy({ left: 290, behavior: "smooth" })}><ChevronRight size={18} /></button>
          </div>
        </section>

        <section className="hadith-section" id="resources">
          <div className="hadith-pattern" />
          <div className="page-width hadith-inner"><Quote className="quote-mark" size={32} /><div><div className="section-kicker light-kicker">06 <span /> {tr("A thought for today", "የዛሬ ሐሳብ", "Yaada har'aa", "خاطرة اليوم")}</div><blockquote dir="rtl" className="hadith-arabic">خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ</blockquote><p className="hadith-translation">{tr("The best among you are those who learn the Qur’an and teach it.", "ከእናንተ የተሻለው ቁርአንን የተማረና ያስተማረ ነው።", "Isin keessaa kan caalu Qur'aana baratee fi barsiisuudha.", "خيركم من تعلّم القرآن وعلّمه.")}</p><cite>— {tr("Prophet Muhammad ﷺ · Sahih al-Bukhari 5027 · ", "ነቢዩ ሙሐመድ ﷺ · ሰሒሕ አል-ቡኻሪ 5027 · ", "Nabii Muhammad ﷺ · Sahiih al-Bukhaarii 5027 · ", "النبي محمد ﷺ · صحيح البخاري 5027 · ")}<a href="https://sunnah.com/bukhari:5027" target="_blank" rel="noreferrer">{tr("Source", "ምንጭ", "Madda", "المصدر")}</a></cite></div><button className="round-button" onClick={() => toast.success(tr("May it stay with you today", "ይህ ሐሳብ ከእርስዎ ጋር ይቆይ", "Yaadni kun har'a si waliin haa turu", "نسأل الله أن ينفعك بها اليوم"))} aria-label={tr("Save hadith", "ሐዲሱን አስቀምጥ", "Hadiisa olkaa'i", "حفظ الحديث")}><HeartHandshake size={20} /></button></div>
        </section>

        <section className="support-section page-width" id="support">
          <div className="support-card support-join-card"><div className="join-community-image"><img src="/images/jema-gathering.jpg" alt={tr("Muslim students gathered at Wolkite University", "በወልቂጤ ዩኒቨርሲቲ የተሰባሰቡ ሙስሊም ተማሪዎች", "Barattoonni Muslimaa Yunivarsiitii Wolkite walga'anii", "طلاب مسلمون مجتمعون في جامعة ولكيتي")} /><span>{tr("One community", "አንድ ማህበረሰብ", "Hawaasa tokko", "مجتمع واحد")}</span></div><JoinForm /></div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="page-width footer-top"><div className="footer-brand"><a className="brand footer-logo" href="#top" onClick={() => handleNav("#top")}><img className="brand-logo" src="/wolkite-university-logo.jpg" alt={tr("Wolkite University logo", "የወልቂጤ ዩኒቨርሲቲ አርማ", "Asxaa Yunivarsiitii Wolkite", "شعار جامعة ولكيتي")} /><span className="brand-copy"><strong>{tr("Wolkite Muslim Student Association", "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ", "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite", "جمعية الطلاب المسلمين بجامعة ولكيتي")}</strong></span></a><p>{isAr ? <>نصنع مساحة للإيمان،<br />والأخوة والعمل الصالح.</> : isOm ? <>Amantiidhaaf,<br />hiriyummaa fi hojii gaariidhaaf.</> : isAm ? <>ለእምነት፣ ለወንድማማችነትና<br />ለመልካም ስራ የተዘጋጀ ቤት።</> : <>Making room for faith,<br />friendship, and good work.</>}</p><div className="social-row"><a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer" aria-label={tr("Official Telegram", "ዋናው የቴሌግራም ቻናል", "Telegram mootummaa", "تيليجرام الرسمي")} title="Official Telegram (@wkumuslims)"><Send size={16} /></a><a href={WKUMSJ_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok (@wku.muslim.studen)"><TikTokIcon /></a><a href={WKUMSJ_LINKS.telegramDawah} target="_blank" rel="noopener noreferrer" aria-label={tr("Da'wah Telegram", "የዳዕዋ ቴሌግራም", "Telegram da'waa", "تيليجرام الدعوة")} title="Masjid Al-Ansar Da'wah (@ansar_on_telegram)"><BookOpen size={16} /></a><a href={WKUMSJ_LINKS.telegramLibrary} target="_blank" rel="noopener noreferrer" aria-label={tr("IQRA Library Telegram", "የኢቅራእ ቤተ መጻሕፍት ቴሌግራም", "Maktaba IQRA Telegram", "مكتبة اقرأ على تيليجرام")} title="WKUMSJ IQRA Library"><Library size={16} /></a></div></div><div className="footer-map"><iframe className="footer-map-iframe" title={tr("Map of Masjid Al-Ansar at Wolkite University", "በወልቂጤ ዩኒቨርሲቲ የመስጂድ አል-አንሳር ካርታ", "Kaartaa Masjid Al-Ansar Yunivarsiitii Wolkite", "خريطة مسجد الأنصار في جامعة ولكيتي")} src={WKUMSJ_LINKS.osmEmbedUrl} loading="lazy" /><a className="map-open-link" href={WKUMSJ_LINKS.mapsUrl} target="_blank" rel="noopener noreferrer">{tr("Open in Maps", "በካርታ ይክፈቱ", "Kaartaa irratti bani", "افتح في الخرائط")} <ArrowUpRight size={12} /></a><div className="map-label"><strong>{tr("Masjid Al-Ansar", "መስጂድ አል-አንሳር", "Masjid Al-Ansar", "مسجد الأنصار")}</strong><span>{tr("In front of Wolkite University Main Campus (Gubre)", "ወልቂጤ ዩኒቨርሲቲ ዋና ግቢ (ጉብሬ) ፊት ለፊት", "Fuula kaampasii guddaa Yunivarsiitii Wolkite (Gubre) dura", "أمام الحرم الرئيسي لجامعة ولكيتي (غوبري)")}</span></div></div><div className="footer-contact"><div className="section-kicker light-kicker">{tr("Come say salam", "ያግኙን", "Nu qunnamaa", "تواصل معنا")}</div><a href={WKUMSJ_LINKS.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> {tr(WKUMSJ_CONTACT.addressEn, WKUMSJ_CONTACT.addressAm, "Wolkite, kaampasii Gubre fuuldura", "ولكيتي، أمام الحرم الجامعي في غوبري")}</a><a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer"><Send size={15} /> t.me/wkumuslims</a></div></div><FooterNavigation /><div className="page-width footer-bottom"><span>{tr("© 2026 Wolkite Muslim Student Association (WKUMSJ)", "© 2026 የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ (WKUMSJ)", "© 2026 Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite (WKUMSJ)", "© 2026 جمعية الطلاب المسلمين بجامعة ولكيتي (WKUMSJ)")}</span><span>{tr("Made with intention", "በቅን ዓላማ የተዘጋጀ", "Kaayyoodhaan hojjetame", "صُنع بإخلاص")} <Sparkles size={13} /></span><span>English / አማርኛ / Afaan Oromo / العربية</span></div>
      </footer>
    </div>
  );
}
