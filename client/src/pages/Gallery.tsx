import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Images, MapPin, Menu, Play, Quote, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import LanguageToggle from "@/components/LanguageToggle";
import FooterNavigation from "@/components/FooterNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { WKUMSJ_LINKS } from "@/data/wkumsjData";

type GalleryItem = {
  id?: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  titleArabic?: string | null;
  category: "Image" | "Memory" | "Video";
  date: string;
  image: string;
  mediaUrl?: string | null;
  size: "tall" | "wide" | "standard";
  description: string;
  descriptionAmharic?: string | null;
  descriptionOromo?: string | null;
  descriptionArabic?: string | null;
};

const archiveItems: GalleryItem[] = Array.from({ length: 52 }, (_, index) => ({
  title: `Masjid Al-Ansar community archive ${String(index + 1).padStart(2, "0")}`,
  titleAmharic: `የመስጊድ አል-አንሳር ማህበረሰብ ማህደር ${String(index + 1).padStart(2, "0")}`,
  category: "Image",
  date: "Community archive",
  image: `/images/mosque-gallery/gallery-${String(index + 1).padStart(2, "0")}.jpg`,
  size: "standard",
  description: "A community moment from the Masjid Al-Ansar gallery archive.",
  descriptionAmharic: "ከመስጊድ አል-አንሳር ማህበረሰብ ማህደር የተወሰደ ትዝታ።",
}));

const filters = ["All", "Image", "Memory", "Video"] as const;
type Filter = (typeof filters)[number];

function getCategory(type: "image" | "video" | "memory") {
  return type === "image" ? "Image" : type === "video" ? "Video" : "Memory";
}

const amharicCategory: Record<GalleryItem["category"], string> = {
  Image: "ምስል",
  Memory: "ትዝታ",
  Video: "ቪዲዮ",
};

const arabicCategory: Record<GalleryItem["category"], string> = { Image: "صورة", Memory: "ذكرى", Video: "فيديو" };
const arabicFilter: Record<Filter, string> = { All: "الكل", Image: "صورة", Memory: "ذكرى", Video: "فيديو" };

const amharicFilter: Record<Filter, string> = {
  All: "ሁሉም",
  Image: "ምስል",
  Memory: "ትዝታ",
  Video: "ቪዲዮ",
};

const oromoCategory: Record<GalleryItem["category"], string> = { Image: "Suuraa", Memory: "Yaadannoo", Video: "Viidiyoo" };
const oromoFilter: Record<Filter, string> = { All: "Hunda", Image: "Suuraa", Memory: "Yaadannoo", Video: "Viidiyoo" };

function isDirectVideo(url: string) {
  return /\.(mp4|webm)(\?|$)/i.test(url) || url.includes("/manus-storage/");
}

export default function Gallery() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselLayout, setCarouselLayout] = useState({ range: 2, offset: 220, mobile: false });
  const pointerStartX = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const reducedMotion = useReducedMotion();
  const { language } = useLanguage();
  const isAmharic = language === "am";
  const isOromo = language === "om";
  const isArabic = language === "ar";
  const copy = isArabic ? {
    brand: "جمعية الطلاب المسلمين بجامعة ولكيتي",
    home: "الرئيسية",
    about: "من نحن",
    programs: "البرامج",
    gallery: "المعرض",
    donate: "تبرع",
    contact: "تواصل معنا",
    admin: "دخول الإدارة",
    join: "انضم إلينا",
    eyebrow: "04 / معرض المجتمع",
    heroFirst: "لحظات",
    heroSecond: "صنعتنا.",
    heroDescription: "صور وذكريات وقصص ملهمة من العبادة والتعلم والخدمة والحياة في جامعة ولكيتي.",
    communityLineOne: "مجتمع",
    communityLineTwo: "واحد",
    manyStories: "قصص متعددة",
    archiveKicker: "الأرشيف",
    archiveFirst: "الحياة في",
    archiveSecond: "الجماعة.",
    all: "الكل",
    image: "صورة",
    memory: "ذكرى",
    video: "فيديو",
    previous: "السابق",
    next: "التالي",
    showing: "عرض",
    of: "من",
    noItems: "لا توجد عناصر في هذا التصنيف بعد.",
    studentVoices: "أصوات الطلاب",
    voiceQuote: "«لم نصل بنفس القصة، لكننا وجدنا مكاناً نشارك فيه الفصل القادم.»",
    footerMessage: "نصنع مساحة للإيمان والأخوة والعمل الصالح.",
    stayConnected: "ابق على تواصل",
    officialTelegram: "تيليجرام الرسمي (@wkumuslims)",
    tiktok: "تيك توك",
    footerNote: "متجذرون في الإيمان. منفتحون على العالم.",
    languages: "English / አማርኛ / Afaan Oromo / العربية",
    close: "إغلاق",
  } : isAmharic ? {
    brand: "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ማህበር",
    home: "መነሻ",
    about: "ስለ እኛ",
    programs: "ፕሮግራሞች",
    gallery: "ማዕከለ ስዕላት",
    donate: "ይለግሱ",
    contact: "ያግኙን",
    admin: "የአስተዳዳሪ መግቢያ",
    join: "ይቀላቀሉን",
    eyebrow: "04 / የማህበረሰብ ማዕከለ ስዕላት",
    heroFirst: "እኛን የፈጠሩን",
    heroSecond: "ትዝታዎች።",
    heroDescription: "ከአምልኮ፣ ከትምህርት፣ ከአገልግሎት እና ከወልቂጤ ዩኒቨርሲቲ ሕይወት የተሰበሰቡ ምስሎች፣ ትዝታዎች እና ቪዲዮዎች።",
    communityLineOne: "አንድ",
    communityLineTwo: "ማህበረሰብ",
    manyStories: "ብዙ ታሪኮች",
    archive: "ማህደሩ",
    galleryTitleFirst: "የጀማ",
    galleryTitleSecond: "ሕይወት።",
    filterLabel: "የማዕከለ ስዕላት ማጣሪያ",
    loading: "የማህበረሰቡ ምስሎች በመጫን ላይ…",
    description: "መግለጫ",
    type: "ዓይነት",
    date: "ቀን",
    number: "ቁጥር",
    archiveLabel: "ማህደር",
    carousel: "የማህበረሰብ ማዕከለ ስዕላት",
    previous: "ያለፈው ምስል",
    next: "ቀጣዩ ምስል",
    goTo: "ወደ ምስል",
    videoSoon: "ይህ የቪዲዮ ትዝታ በቅርቡ ይገኛል።",
    studentVoices: "የተማሪዎች ድምፅ",
    quote: "“በአንድ ታሪክ አልመጣንም፣ ግን ቀጣዩን ምዕራፍ አብረን የምንጋራበት ቦታ አገኘን።”",
    stayConnected: "ከእኛ ጋር ይገናኙ",
    officialTelegram: "ዋናው የቴሌግራም ቻናል",
    tiktok: "ቲክቶክ",
    footerMessage: "ለእምነት፣ ለወዳጅነት እና ለመልካም ተግባር ቦታ እየፈጠርን።",
    footerNote: "በእምነት የተመሠረተ። ለዓለም ክፍት።",
    languages: "እንግሊዝኛ / አማርኛ / ኦሮምኛ",
  } : isOromo ? {
    brand: "Waldaa Barattoota Muslimaa Yunivarsiitii Wolkite",
    home: "Mana",
    about: "Waa'ee keenya",
    programs: "Sagantaalee",
    gallery: "Kuusaa suuraa",
    donate: "Arjoomi",
    contact: "Nu qunnamaa",
    admin: "Seensa bulchiinsaa",
    join: "Nu waliin ta'aa",
    eyebrow: "04 / Kuusaa suuraa hawaasaa",
    heroFirst: "Yeroon",
    heroSecond: "nu ijaare.",
    heroDescription: "Suuraawwan, yaadannoowwanii fi seenaawwan waaqeffannaa, barnootaa, tajaajilaa fi jireenya Yunivarsiitii Wolkite irraa walitti qabaman.",
    communityLineOne: "Tokko",
    communityLineTwo: "hawaasa",
    manyStories: "Seenaawwan hedduu",
    archive: "Kuusaa",
    galleryTitleFirst: "Jireenya",
    galleryTitleSecond: "jama'aa.",
    filterLabel: "Kuusaa suuraa calali",
    loading: "Oduu hawaasaa fe'aa jira…",
    description: "Ibsa",
    type: "Gosa",
    date: "Guyyaa",
    number: "Lakk.",
    archiveLabel: "Kuusaa",
    carousel: "Kuusaa suuraa hawaasaa",
    previous: "Suuraa duraa",
    next: "Suuraa itti aanu",
    goTo: "Gara suuraa",
    videoSoon: "Yaadannoon viidiyoo kun yeroo dhiyootti ni argama.",
    studentVoices: "Sagalee barattootaa",
    quote: "“Seenaa tokkoon hin geenye, garuu boqonnaa itti aanu waliin qooddachuuf bakka arganne.”",
    stayConnected: "Nu waliin qunnamaa",
    officialTelegram: "Telegram mootummaa",
    tiktok: "TikTok",
    footerMessage: "Amantii, obbolummaa fi hojii gaariidhaaf bakka uumuu.",
    footerNote: "Amantiin bu'uureffame. Addunyaaf banaa.",
    languages: "Afaan Ingilizii / Afaan Amaaraa / Afaan Oromoo",
  } : {
    brand: "Wolkite Muslim Student Association",
    home: "Home",
    about: "About",
    programs: "Programs",
    gallery: "Gallery",
    donate: "Donate",
    contact: "Contact",
    admin: "Admin login",
    join: "Join us",
    eyebrow: "04 / Community gallery",
    heroFirst: "Moments that",
    heroSecond: "made us.",
    heroDescription: "Images, memories, and moving stories from worship, learning, service, and life at Wolkite University.",
    communityLineOne: "One",
    communityLineTwo: "community",
    manyStories: "Many stories",
    archive: "The archive",
    galleryTitleFirst: "Life in",
    galleryTitleSecond: "the jema.",
    filterLabel: "Filter gallery",
    loading: "Loading community updates…",
    description: "Description",
    type: "Type",
    date: "Date",
    number: "No.",
    archiveLabel: "Archive",
    carousel: "Community gallery",
    previous: "Previous image",
    next: "Next image",
    goTo: "Go to image",
    videoSoon: "This video memory will be available soon",
    studentVoices: "Student voices",
    quote: "“We did not arrive with the same story, but we found a place to share the next chapter.”",
    stayConnected: "Stay connected",
    officialTelegram: "Official Telegram (@wkumuslims)",
    tiktok: "TikTok (@wku.muslim.studen)",
    footerMessage: "Making room for faith, friendship, and good work.",
    footerNote: "Rooted in faith. Open to the world.",
    languages: "English / አማርኛ / Afaan Oromo",
  };
  const galleryQuery = trpc.content.listGallery.useQuery();

  const databaseItems: GalleryItem[] = galleryQuery.data?.map((item, index): GalleryItem => ({
    id: item.id,
    title: isArabic ? (item.titleArabic || item.title) : isAmharic ? (item.titleAmharic || item.title) : isOromo ? (item.titleOromo || (item.title.startsWith("Masjid Al-Ansar community archive") ? `Kuusaa hawaasaa Masjid Al-Ansar ${String(index + 1).padStart(2, "0")}` : item.title)) : item.title,
    titleAmharic: item.titleAmharic,
    titleOromo: item.titleOromo,
    titleArabic: item.titleArabic,
    category: getCategory(item.mediaType),
    date: isAmharic && item.dateLabel.toLowerCase() === "community archive" ? "የማህበረሰብ ማህደር" : isOromo && item.dateLabel.toLowerCase() === "community archive" ? "Kuusaa hawaasaa" : item.dateLabel,
    image: item.thumbnailUrl || item.mediaUrl || archiveItems[index % archiveItems.length].image,
    mediaUrl: item.mediaUrl,
    size: "standard",
    description: isArabic ? (item.descriptionArabic || item.description) : isAmharic ? (item.descriptionAmharic || item.description) : isOromo ? (item.descriptionOromo || item.description) : item.description,
    descriptionAmharic: item.descriptionAmharic,
    descriptionOromo: item.descriptionOromo,
    descriptionArabic: item.descriptionArabic,
  })) ?? [];
  // Keep every supplied archive photo visible, while admin-published records appear first.
  const localizedArchiveItems = isArabic ? archiveItems.map((item) => ({ ...item, title: `أرشيف مجتمع مسجد الأنصار ${item.title.slice(-2)}`, date: "أرشيف المجتمع", description: "لحظة من مجتمع مسجد الأنصار محفوظة في أرشيف المعرض." })) : isAmharic ? archiveItems.map((item) => ({ ...item, title: item.titleAmharic!, date: "የማህበረሰብ ማህደር", description: item.descriptionAmharic! })) : isOromo ? archiveItems.map((item, index) => ({ ...item, title: `Kuusaa hawaasaa Masjid Al-Ansar ${String(index + 1).padStart(2, "0")}`, date: "Kuusaa hawaasaa", description: "Yaadannoo jireenyaa kuusaa Masjid Al-Ansar hawaasa irraa qoodame." })) : archiveItems;
  const items = databaseItems.length ? [...databaseItems, ...localizedArchiveItems] : localizedArchiveItems;
  const visibleItems = filter === "All" ? items : items.filter((item) => item.category === filter);
  const currentIndex = Math.min(activeIndex, Math.max(visibleItems.length - 1, 0));
  const visibleCards = visibleItems
    .map((item, index) => ({ item, index, distance: index - currentIndex }))
    .filter(({ distance }) => Math.abs(distance) <= carouselLayout.range);
  const dotCount = Math.min(7, visibleItems.length);
  const dotStart = Math.max(0, Math.min(currentIndex - Math.floor(dotCount / 2), visibleItems.length - dotCount));
  const dots = Array.from({ length: dotCount }, (_, index) => dotStart + index);
  const cardTransition = reducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 260, damping: 28 };

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width <= 600) setCarouselLayout({ range: 1, offset: Math.max(270, width - 70), mobile: true });
      else if (width <= 900) setCarouselLayout({ range: 1, offset: 190, mobile: false });
      else setCarouselLayout({ range: 2, offset: 220, mobile: false });
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    if (activeIndex >= visibleItems.length) setActiveIndex(0);
  }, [activeIndex, visibleItems.length]);

  const openItem = (item: GalleryItem) => {
    if (item.category === "Video" && !item.mediaUrl) {
      toast.info(copy.videoSoon);
      return;
    }
    setSelected(item);
  };

  const handleCarouselKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(visibleItems.length - 1, index + 1));
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 45) return;
    event.preventDefault();
    suppressClick.current = true;
    window.setTimeout(() => { suppressClick.current = false; }, 500);
    setActiveIndex((index) => Math.max(0, Math.min(visibleItems.length - 1, index + (delta < 0 ? 1 : -1))));
  };

  const handleCardClick = (item: GalleryItem, index: number) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (index !== currentIndex) setActiveIndex(index);
    else openItem(item);
  };

  return (
    <div className="inner-page-shell">
      <header className="inner-header"><div className="nav-wrap">
        <a className="brand" href="/" aria-label={isAmharic ? `${copy.brand} መነሻ` : isOromo ? `${copy.brand} mana` : "Wolkite Muslim Student Association home"}><img className="brand-logo" src="/wolkite-university-logo.jpg" alt={isAmharic ? "የወልቂጤ ዩኒቨርሲቲ አርማ" : isOromo ? "Asxaa Yunivarsiitii Wolkite" : "Wolkite University logo"} /><span className="brand-copy"><strong>{copy.brand}</strong></span></a>
        <nav className={`inner-nav ${menuOpen ? "is-open" : ""}`} aria-label={isAmharic ? "ዋና ምናሌ" : isOromo ? "Menyu jalqabaa" : "Primary navigation"}><a href="/about">{copy.about}</a><a href="/programs">{copy.programs}</a><a href="/gallery" className="is-current" aria-current="page">{copy.gallery}</a><a href="/donate">{copy.donate}</a><a href="/" onClick={() => setMenuOpen(false)}>{copy.home}</a><a href="/#contact">{copy.contact}</a><a className="inner-admin-link" href="/admin">{copy.admin}</a></nav>
        <div className="nav-actions"><LanguageToggle /><a className="nav-join" href="/#support">{copy.join} <ArrowUpRight size={15} /></a><button className="menu-toggle inner-menu-toggle" aria-label={isAmharic ? (menuOpen ? "ምናሌውን ዝጋ" : "ምናሌውን ክፈት") : isOromo ? (menuOpen ? "Menyu cufi" : "Menyu bani") : (menuOpen ? "Close menu" : "Open menu")} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
      </div></header>

      <main id="top" className="gallery-page">
        <section className="gallery-hero"><div className="gallery-hero-glow" /><div className="page-width gallery-hero-grid"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}><div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> {copy.eyebrow}</div><h1>{language !== "en" ? <>{copy.heroFirst}<br /><em>{copy.heroSecond}</em></> : <>Moments that<br /><em>made us.</em></>}</h1><p>{copy.heroDescription}</p></motion.div><motion.div className="gallery-hero-mark" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}><Images size={28} /><strong>{copy.communityLineOne}<br />{copy.communityLineTwo}</strong><span>{copy.manyStories}</span></motion.div></div></section>

        <section className="page-width gallery-section"><div className="gallery-toolbar"><div><div className="section-kicker">{copy.archive} <span /></div><h2>{language !== "en" ? <>{copy.galleryTitleFirst}<br /><em>{copy.galleryTitleSecond}</em></> : <>Life in<br /><em>the jema.</em></>}</h2></div><div className="gallery-filters" role="group" aria-label={copy.filterLabel}>{filters.map((item) => <button key={item} className={filter === item ? "is-active" : ""} onClick={() => { setFilter(item); setActiveIndex(0); }}>{isArabic ? arabicFilter[item] : isAmharic ? amharicFilter[item] : isOromo ? oromoFilter[item] : item}</button>)}</div></div>
          {galleryQuery.isLoading && <div className="gallery-loading">{copy.loading}</div>}
          <div className="gallery-carousel" role="region" aria-roledescription="carousel" aria-label={copy.carousel} tabIndex={0} onKeyDown={handleCarouselKeyDown} onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStartX.current = null; }}>
            <div className="gallery-grid">
              {visibleCards.map(({ item, index, distance }) => {
                const isActive = distance === 0;
                const absDistance = Math.abs(distance);
                const scale = isActive ? 1 : carouselLayout.mobile ? 0.9 : absDistance === 1 ? 0.88 : 0.78;
                const opacity = isActive ? 1 : absDistance === 1 ? 0.75 : 0.5;
                const blur = isActive ? 0 : absDistance === 1 ? 2 : 4;

                return (
                  <div className="gallery-card-anchor" key={`${item.id ?? "archive"}-${item.title}`}>
                    <motion.article
                      className="gallery-card"
                      role="group"
                      data-active={isActive}
                      aria-roledescription="slide"
                      aria-label={isAmharic ? `ምስል ${index + 1} ከ ${visibleItems.length}: ${item.title}` : isOromo ? `Suuraa ${index + 1} keessaa ${visibleItems.length}: ${item.title}` : `${index + 1} of ${visibleItems.length}: ${item.title}`}
                      onFocusCapture={() => { if (index !== currentIndex) setActiveIndex(index); }}
                      animate={{
                        x: distance * carouselLayout.offset,
                        y: absDistance * 12,
                        scale,
                        opacity,
                        filter: `blur(${blur}px)`,
                        zIndex: 10 - absDistance,
                      }}
                      transition={cardTransition}
                    >
                      <button className="gallery-card-main" type="button" aria-label={isAmharic ? `${item.title} ክፈት` : isOromo ? `${item.title} bani` : `Open ${item.title}`} aria-current={isActive ? "true" : undefined} onClick={() => handleCardClick(item, index)}>
                        <div className="gallery-card-image">
                          <img src={item.image} alt="" loading="lazy" decoding="async" onError={(event) => { if (event.currentTarget.src !== `${window.location.origin}/images/mosque-gallery/gallery-01.jpg`) event.currentTarget.src = "/images/mosque-gallery/gallery-01.jpg"; }} />
                          {item.category === "Video" && <span className="gallery-card-video-mark"><Play size={18} fill="currentColor" /></span>}
                        </div>
                        <div className="gallery-card-copy">
                          <h3>{item.title}</h3>
                          <div className="gallery-card-info"><MapPin size={14} aria-hidden="true" /><span>{item.date}</span></div>
                          <div className="gallery-card-description"><strong>{copy.description}</strong><p>{item.description}</p></div>
                          <div className="gallery-card-stats">
                            <span><small>{copy.type}</small><strong>{isArabic ? arabicCategory[item.category] : isAmharic ? amharicCategory[item.category] : isOromo ? oromoCategory[item.category] : item.category}</strong></span>
                            <span><small>{copy.date}</small><strong>{item.date}</strong></span>
                            <span><small>{copy.number}</small><strong>{String(index + 1).padStart(2, "0")} / {String(visibleItems.length).padStart(2, "0")}</strong></span>
                          </div>
                        </div>
                      </button>
                      <div className="gallery-card-footer">
                        <div><small>{copy.archiveLabel}</small><strong>Masjid Al-Ansar</strong></div>
                        <button className="gallery-card-action" type="button" aria-label={isAmharic ? `${item.title} ክፈት` : isOromo ? `${item.title} bani` : `Open ${item.title}`} onClick={() => { if (suppressClick.current) { suppressClick.current = false; return; } openItem(item); }}>
                          {item.category === "Video" ? <Play size={22} fill="currentColor" /> : <ArrowUpRight size={24} />}
                        </button>
                      </div>
                    </motion.article>
                  </div>
                );
              })}
            </div>
            <button className="gallery-carousel-arrow gallery-carousel-prev" type="button" aria-label={copy.previous} disabled={currentIndex === 0} onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}><ArrowLeft size={20} /></button>
            <button className="gallery-carousel-arrow gallery-carousel-next" type="button" aria-label={copy.next} disabled={currentIndex >= visibleItems.length - 1} onClick={() => setActiveIndex((index) => Math.min(visibleItems.length - 1, index + 1))}><ArrowRight size={20} /></button>
            <div className="gallery-carousel-dots" aria-label={isAmharic ? "ምስል ይምረጡ" : isOromo ? "Suuraa filadhu" : "Choose gallery image"}>{dots.map((index) => <button key={index} type="button" className={index === currentIndex ? "is-active" : ""} aria-label={`${copy.goTo} ${index + 1}`} aria-current={index === currentIndex ? "true" : undefined} onClick={() => setActiveIndex(index)} />)}</div>
          </div>
        </section>

        <section className="page-width gallery-quote"><Quote size={26} /><div><span>{copy.studentVoices}</span><blockquote>{copy.quote}</blockquote></div><Sparkles size={20} /></section>
      </main>

      <AnimatePresence>{selected && <motion.div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="gallery-lightbox-card" initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }} onClick={(event) => event.stopPropagation()}><button className="gallery-lightbox-close" aria-label={isAmharic ? "ዝጋ" : isOromo ? "Cufi" : "Close"} onClick={() => setSelected(null)}><X size={20} /></button>{selected.category === "Video" && selected.mediaUrl ? (isDirectVideo(selected.mediaUrl) ? <video src={selected.mediaUrl} poster={selected.image} controls autoPlay /> : <iframe src={selected.mediaUrl} title={selected.title} allow="autoplay; fullscreen" />) : <img src={selected.image} alt={selected.title} />}<div><span>{isArabic ? arabicCategory[selected.category] : isAmharic ? amharicCategory[selected.category] : isOromo ? oromoCategory[selected.category] : selected.category} · {selected.date}</span><h2>{selected.title}</h2><p>{selected.description}</p></div></motion.div></motion.div>}</AnimatePresence>
      <footer className="inner-footer"><div className="page-width inner-footer-grid"><div><a className="brand" href="/"><img className="brand-logo" src="/wolkite-university-logo.jpg" alt={isAmharic ? "የወልቂጤ ዩኒቨርሲቲ አርማ" : "Wolkite University logo"} /><span className="brand-copy"><strong>{copy.brand}</strong></span></a><p>{copy.footerMessage}</p></div><div><div className="section-kicker light-kicker">{copy.stayConnected}</div><a href={WKUMSJ_LINKS.telegramMain} target="_blank" rel="noopener noreferrer">{copy.officialTelegram}{isAmharic ? " (@wkumuslims)" : ""}</a><a href={WKUMSJ_LINKS.tiktok} target="_blank" rel="noopener noreferrer">{copy.tiktok} (@wku.muslim.studen)</a></div><div className="inner-footer-note"><Sparkles size={15} /> {copy.footerNote}</div></div><FooterNavigation /><div className="page-width inner-footer-bottom"><span>© 2026 {copy.brand}</span><span>{copy.languages}</span></div></footer>
    </div>
  );
}
