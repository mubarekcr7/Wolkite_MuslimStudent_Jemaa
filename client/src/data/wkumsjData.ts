export const WKUMSJ_LINKS = {
  telegramMain: "https://t.me/wkumuslims",
  tiktok: "https://www.tiktok.com/@wku.muslim.studen",
  telegramDawah: "https://t.me/ansar_on_telegram",
  telegramLibrary: "https://t.me/WKUMSJ_IQRA_Library",
  facebookPlaceholder: "#contact",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=8.2130,37.8027",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=37.7957%2C8.2070%2C37.8097%2C8.2190&layer=mapnik&marker=8.2130%2C37.8027",
};

export const WKUMSJ_CONTACT = {
  addressEn: "In front of Wolkite University Main Campus (Gubre) · Masjid Al-Ansar & Jema Office",
  addressAm: "ወልቂጤ ዩኒቨርሲቲ ዋና ግቢ (ጉብሬ) ፊት ለፊት · መስጂድ አል-አንሳር እና የጀመዓው ቢሮ",
};

export type BankAccountOption = {
  id: string;
  nameEn: string;
  nameAm: string;
  shortName: string;
  tagEn: string;
  tagAm: string;
  accountNameEn: string;
  accountNameAm: string;
  accountNumber: string;
  isPlaceholder?: boolean;
  tone: "gold" | "sand" | "sage";
};

export const DONATION_ACCOUNTS: BankAccountOption[] = [
  {
    id: "cbe",
    nameEn: "Commercial Bank of Ethiopia (CBE)",
    nameAm: "የኢትዮጵያ ንግድ ባንክ (CBE)",
    shortName: "CBE",
    tagEn: "Official Jema Account · Mobile & Branch",
    tagAm: "ኦፊሴላዊ የጀመዓው ሂሳብ · ሞባይል እና ቅርንጫፍ",
    accountNameEn: "Wolkite University Muslim Students Temarioch",
    accountNameAm: "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ",
    accountNumber: "1000722510619",
    isPlaceholder: false,
    tone: "gold",
  },
  {
    id: "abyssinia",
    nameEn: "Bank of Abyssinia (BoA)",
    nameAm: "አቢሲኒያ ባንክ (Bank of Abyssinia)",
    shortName: "Abyssinia",
    tagEn: "Official Jema Account",
    tagAm: "ኦፊሴላዊ የጀመዓው ሂሳብ",
    accountNameEn: "Wolkite University Muslim Student Jemea",
    accountNameAm: "የወልቂጤ ዩኒቨርሲቲ ሙስሊም ተማሪዎች ጀመዓ",
    accountNumber: "1003533550001",
    isPlaceholder: false,
    tone: "sand",
  },
];

export const DONATION_PURPOSES = [
  {
    titleEn: "Masjid Al-Ansar expansion & wudu facilities",
    titleAm: "የመስጂዱ ማስፋፊያ፣ ግንባታና የውዱእ ቦታ",
    textEn:
      "Expansion and construction of Masjid Al-Ansar, building additional wudu areas, ongoing maintenance, and daily masjid expenses.",
    textAm:
      "ለመስጂዱ ማስፋፊያና ግንባታ፣ ለተጨማሪ የውዱእ ቦታ ግንባታ፣ ለመስጂዱ ጥገና እንዲሁም ለተለያዩ የመስጂድ ወጪዎች ይውላል።",
  },
  {
    titleEn: "Social welfare & Darul Khair support",
    titleAm: "ማህበራዊ ዘርፍ እና ዳሩል ኸይር ድጋፍ",
    textEn:
      "Supporting needy students and the local community with Ramadan packages, food/grocery aid, sustainable livelihood opportunities, and housing assistance.",
    textAm:
      "ለተቸገሩ ተማሪዎችና ለአካባቢው ማህበረሰብ ድጋፍ (የረመዳን ፓኬጆችና የአስቤዛ/ምግብ እርዳታ)፣ ቋሚ ገቢ የሚያገኙበትን ስራ ለማመቻቸትና መኖሪያ ቤት ለሌላቸው ለመኖሪያ ቤት ግንባታ ያግዛል።",
  },
  {
    titleEn: "Da'wah, Qir'at & academic materials",
    titleAm: "ዳዕዋ፣ ቂርዓት እና የትምህርት ቁሳቁስ (በግልፅነት)",
    textEn:
      "Funding Da'wah & Qir'at programs and academic study resources, with every birr transparently recorded in the Baitul Mal ledger.",
    textAm:
      "ለዳዕዋና ቂርዓት ስራዎች እና ለአካዳሚ የትምህርት መረጃ ቁሳቁሶች የሚውል ሲሆን፣ ገቢውና ወጪው በበይተልማል ዘርፍ በመዝገብ ተመዝግቦ በግልፅነት ይቀርባል።",
  },
];

export const LEADERSHIP_ROLES = [
  {
    roleEn: "Chief Amir & Chief Amira",
    roleAm: "ዋና አሚር እና ዋና አሚራ",
    textEn:
      "Lead the jema's overall activities, convene Shura (council) meetings, represent WKUMSJ on and off campus, and oversee finances together with Baitul Mal.",
    textAm:
      "የጀመዓውን አጠቃላይ እንቅስቃሴ በበላይነት ይመራሉ፣ ሹራዎችን (ስብሰባዎችን) ይጠራሉ፣ ጀመዓውን በግቢ ውስጥም ሆነ ከግቢ ውጭ ይወክላሉ እንዲሁም የጀመዓውን ገንዘብ ከበይተልማል ጋር ይቆጣጠራሉ።",
  },
  {
    roleEn: "Deputy Amir & Deputy Amira",
    roleAm: "ምክትል አሚር እና ምክትል አሚራ",
    textEn:
      "Act on behalf of the Chief Amir/Amira in their absence, evaluate sector performance, compile reports, and coordinate official letters and records.",
    textAm:
      "ዋና አሚሩ/ሯ በሌሉበት በውክልና ይሰራሉ፣ የዘርፎችን የስራ አፈፃፀም ይገመግማሉ፣ ሪፖርቶችን ያሰባስባሉ እንዲሁም የወጪና ገቢ ደብዳቤዎችንና መዛግብትን ያስተባብራሉ።",
  },
];

export const JEMA_SECTORS = [
  {
    num: "01",
    titleEn: "Academic (Education) Sector",
    titleAm: "የአካዳሚ (ትምህርት) ዘርፍ",
    summaryEn:
      "Freshman & Degree course tutorials across departments and dorm study groups, capacity-building trainings, past exams/sheets, and the Islamic & academic library.",
    summaryAm:
      "ለፍሬሽማን እና ለዲግሪ ተማሪዎች በየዲፓርትመንቱና በየዶርሙ የቲቶሪያል ትምህርቶችና የጥናት ቡድኖች፣ ተማሪዎችን የሚያበቁ ስልጠናዎች፣ ያለፉ ፈተናዎች/ሺት እና የዲንና የአካዳሚ ቤተ-መፅሀፍት አገልግሎት።",
    unitsEn: ["Tutorial Unit", "Study Materials & Past Exams Unit", "Library Unit"],
    unitsAm: ["የቲቶሪያል ክፍል", "የማቴሪያል ክፍል", "የቤተ-መፅሀፍት ክፍል"],
  },
  {
    num: "02",
    titleEn: "Da'wah & Knowledge Sector",
    titleAm: "የዳዕዋና እውቀት ዘርፍ",
    summaryEn:
      "Qur'an Qir'at from Qa'idah to Hifz, Kitab lessons in Aqidah, Fiqh, Nahw, and Sirah (after Fajr, Dhuhr, Asr, and Maghrib–Isha), weekly Da'wah, pamphlets, Ziyarah, and Ruqyah.",
    summaryAm:
      "ከቃኢዳ እስከ ሂፍዝ የቁርዓን ትምህርት፣ በአቂዳ፣ በፊቅህ፣ በነህው እና በሲራ የኪታብ ደርሶች (ከፈጅር፣ ዙሁር፣ ዐስር እና መግሪብ–ዒሻእ)፣ ሳምንታዊ ዳዕዋ፣ ስነ-ፅሁፍ፣ ዚያራ እና ሩቃ።",
    unitsEn: ["Da'wah Unit", "Qir'at Unit", "Literature & Pamphlet Unit", "Ziyarah Unit", "Ruqyah Unit"],
    unitsAm: ["የዳዕዋ ክፍል", "የቂርዓት ክፍል", "የስነ-ፅሁፍና ፓምፕሌት ክፍል", "የዚያራ ክፍል", "የሩቃ ክፍል"],
  },
  {
    num: "03",
    titleEn: "Social Sector (with Darul Khair)",
    titleAm: "የማህበራዊ ዘርፍ (ከዳሩል ኸይር ጋር በቅንጅት)",
    summaryEn:
      "Community outreach identifying needy students & locals, food/grocery aid, Ramadan packages, sustainable income projects, housing support, plus health, brotherhood/sisterhood, relations, and sports.",
    summaryAm:
      "የተቸገሩ ተማሪዎችንና የአካባቢውን ማህበረሰብ መደገፍ፣ የአስቤዛና ምግብ እርዳታ፣ የረመዳን ፓኬጆች፣ ቋሚ ገቢና የመኖሪያ ቤት ግንባታ ድጋፍ፤ ከዳሩል ኸይር ጋር በቅንጅት የሚሰራ።",
    unitsEn: ["Health Unit", "Brotherhood, Sisterhood & Info Unit", "Relations Unit", "Sports Unit", "Charity / Darul Khair Unit"],
    unitsAm: ["የጤና ክፍል", "የወንድማማችነት፣ እህትማማችነትና መረጃ ክፍል", "የግንኙነት ክፍል", "የስፖርት ክፍል", "የበጎ አድራጎት / ዳሩል ኸይር ክፍል"],
  },
  {
    num: "04",
    titleEn: "Economy / Baitul Mal Sector",
    titleAm: "የኢኮኖሚ / በይተልማል ዘርፍ",
    summaryEn:
      "Finding sponsors (Ahlul Khair), running income-generating initiatives, managing monthly contributions and transparent ledgers, protecting jema assets, mobilization, and procurement.",
    summaryAm:
      "ስፖንሰሮችን (አህለል ኸይሮችን) ማፈላለግ፣ የገቢ ማስገኛ ስራዎችን መስራት፣ ወርሃዊ መዋጮና የሂሳብ መዝገብ በግልፅነት መያዝ፣ የጀመዓ ንብረቶችን መጠበቅ፣ ቅስቀሳ እና ግብይት።",
    unitsEn: ["Finance Unit", "Sponsor Unit", "Property / Asset Unit", "Mobilization Unit", "Procurement Unit"],
    unitsAm: ["የገንዘብ ክፍል", "የስፖንሰር ክፍል", "የንብረት ክፍል", "የቅስቀሳ ክፍል", "የግብይት ክፍል"],
  },
];

export const HISTORY_TIMELINE = [
  {
    yearEn: "Hidar 2004 E.C.",
    yearAm: "ህዳር 2004 ዓ.ም",
    titleEn: "Founding of WKUMSJ",
    titleAm: "የጀመዓው ምስረታ ጅማሮ",
    textEn:
      "Officially founded on Sunday, Hidar 2004 E.C. at the temporary Wolkite town campus with fewer than 199 students, led by Brother Ibrahim Behureyn (Chief Amir) and Brother Khedir Mulugeta (Deputy Amir) alongside dedicated sisters. Even after the first student-built prayer space was demolished, students continued Qir'at and jema activities with perseverance.",
    textAm:
      "እለተ እሁድ ህዳር 2004 ዓ.ም በወልቂጤ ከተማ በነበረው ጊዜያዊ ግቢ ከ199 በማይበልጡ ተማሪዎች በወንድም ኢብራሂም በሁረይን ዋና አሚርነት እና በወንድም ኸድር ሙሉጌታ ምክትል አሚርነት ከእህቶች ወደር የለሽ ሚና ጋር በይፋ ተመሰረተ።",
  },
  {
    yearEn: "2005 E.C.",
    yearAm: "2005 ዓ.ም",
    titleEn: "Move to Gubre Campus & the Canvas Mosque",
    titleAm: "ወደ ጉብሬ ዋና ግቢ መዘዋወር እና የሸራው መስጂድ",
    textEn:
      "Welcomed by the Gubre Muslim community at Abdurahman Mosque with a sadaqah feast. Facing campus prayer-space restrictions, students secured an open field behind campus and built a historic canvas mosque from Subhi to Maghrib with sisters' khidmah — later dismantling it in tears by their own hands when ordered removed.",
    textAm:
      "ወደ ጉብሬ ዋና ግቢ ሲዘዋወሩ የጉብሬ ሙስሊም ማህበረሰብ በአብዱራህማን መስጂድ ደማቅ አቀባበል አደረገላቸው። ከግቢው ጀርባ ባዶ ሜዳ ላይ ተማሪዎች ከሱብሂ እስከ መግሪብ ሰርተው የሸራ መስጂድ ቢገነቡም በትዕዛዝ ሲታዘዝ በእንባ በራሳቸው እጅ አፈረሱት።",
  },
  {
    yearEn: "2006–2010 E.C.",
    yearAm: "2006–2010 ዓ.ም",
    titleEn: "Years of Patience, Meqa Mosque & Inauguration",
    titleAm: "የፅናት ዓመታት፣ የመቃ መስጂድ እና የአሁኑ መስጂድ ምረቃ",
    textEn:
      "For 3 years students prayed and studied outdoors in cold, rain, and sun, holding muhadarahs at Anasa Mosque. They acquired and expanded Meqa Mosque in front of campus (17,000 Birr land purchase), then through sisters' gold/silver donations and 800,000 Birr raised across Addis Ababa and regional mosques bought 2,000 m². With Addis Ababa Ahlul Khair support, the new masjid was inaugurated on Ginbot 12, 2009 E.C., followed by fencing and wudu expansion from 2010 E.C. onward.",
    textAm:
      "ለ3 ዓመታት በብርድ፣ በዝናብና በፀሐይ ሜዳ ላይ ሶላትና ቂርዓት ቀጥለው በአናሳ መስጂድ ሙሀደራ አደረጉ። የመቃ መስጂድን በ17,000 ብር አስፋፍተው፣ በእህቶች የወርቅና ብር ልገሳና በ800,000 ብር ድጋፍ 2,000 ካሬ ሜትር ተገዛ፤ ግንቦት 12/09/2009 ዓ.ም አዲሱ መስጂድ ተመረቀ።",
  },
  {
    yearEn: "Legacy",
    yearAm: "ባለውለታዎች",
    titleEn: "Honoring Founders & Benefactors",
    titleAm: "ባለውለታዎች እና አስተዋፅኦ ያደረጉ ሰዎች",
    textEn:
      "Mejlis bodies, the Gubre and local Muslim community, Addis Ababa and regional Ahlul Khair supporters, and founding and graduating students who sacrificed for Masjid Al-Ansar and WKUMSJ are forever remembered with honor.",
    textAm:
      "የመጅሊስ አካላት፣ የጉብሬና የአካባቢው ሙስሊም ማህበረሰብ፣ የአዲስ አበባና የክልል አህለል ኸይሮች እንዲሁም መስዋዕትነት የከፈሉ መስራችና ተመራቂ ተማሪዎች ዘወትር በክብር ይዘከራሉ።",
  },
];
