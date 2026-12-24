import "dotenv/config";
import { getDb } from "./db";
import { listAllNews, listAllPrograms, createNews, createProgram } from "./contentDb";

const news = [
  { slug: "weekly-halaqah", title: "Small circles, lasting change: the new weekly halaqah", titleAmharic: "ትንንሽ የቁርአን ክበቦች፣ ዘላቂ ለውጥ", excerpt: "A gentle, consistent space to recite, understand, and carry one ayah into the week.", excerptAmharic: "ቁርአንን ለመቅራት፣ ለመረዳት እና ትምህርቱን ወደ ሳምንቱ ለመውሰድ የሚያግዝ ቦታ።", imageUrl: "/manus-storage/public/async-images/PWdMSk1wL0d4rgb27h30Xq/image-2.webp", dateLabel: "14 Sep 2024", isPublished: true },
  { slug: "friday-lecture", title: "Mercy in motion: reflections from our Friday lecture", titleAmharic: "ምሕረት በተግባር፦ ከዓርብ ንግግራችን ማስታወሻ", excerpt: "Conversations with teachers and guests on faith, campus life, and the world around us.", excerptAmharic: "ከመምህራን እና እንግዶች ጋር ስለ እምነት፣ የካምፓስ ሕይወት እና ዓለማችን የምንወያይበት።", imageUrl: "/manus-storage/public/async-images/PWdMSk1wL0d4rgb27h30Xq/image-3.webp", dateLabel: "06 Sep 2024", isPublished: true },
  { slug: "ramadan-iftar-fund", title: "A table for everyone: our Ramadan iftar fund opens", titleAmharic: "ለሁሉም የሚሆን ማዕድ፦ የረመዳን ኢፍጣር ፈንድ ተከፈተ", excerpt: "Iftar, night prayer, and simple acts of care throughout the blessed month.", excerptAmharic: "በተባረከው ወር የኢፍጣር፣ የሌሊት ሶላት እና የእንክብካቤ ተግባራት።", imageUrl: "/manus-storage/public/async-images/PWdMSk1wL0d4rgb27h30Xq/image-4.webp", dateLabel: "29 Aug 2024", isPublished: true },
];

const programs = [
  { slug: "quran-circles", title: "Quran circles", titleAmharic: "የቁርአን ክበቦች", category: "Weekly · Small groups", categoryAmharic: "ሳምንታዊ · ትንንሽ ቡድኖች", description: "A gentle, consistent space to recite, understand, and carry one ayah into the week.", descriptionAmharic: "ቁርአንን ለመቅራት፣ ለመረዳት እና ትምህርቱን ወደ ሳምንቱ ለመውሰድ የሚያግዝ ቦታ።", schedule: "Every Monday · 5:30 PM", scheduleAmharic: "ሰኞ · ከቀኑ 11:30", location: "Library room 2", locationAmharic: "የቤተ መጻሕፍት ክፍል 2", icon: "book-open", sortOrder: 1, isPublished: true },
  { slug: "islamic-lectures", title: "Islamic lectures", titleAmharic: "የእስልምና ንግግሮች", category: "Monthly · Main hall", categoryAmharic: "ወርሃዊ · ዋና አዳራሽ", description: "Conversations with teachers and guests on faith, campus life, and the world around us.", descriptionAmharic: "ከመምህራን እና እንግዶች ጋር ስለ እምነት፣ የካምፓስ ሕይወት እና ዓለማችን የምንወያይበት።", schedule: "Every Wednesday · 6:00 PM", scheduleAmharic: "ረቡዕ · ከምሽቱ 12:00", location: "Main hall", locationAmharic: "ዋና አዳራሽ", icon: "video", sortOrder: 2, isPublished: true },
  { slug: "friday-khutbah", title: "Friday khutbah", titleAmharic: "የዓርብ ኹጥባ", category: "Every Friday · 1:15 PM", categoryAmharic: "ዓርብ · 7:15", description: "A weekly reset for the heart, with a khutbah grounded in the questions students are carrying.", descriptionAmharic: "ተማሪዎች በልባቸው ለሚሸከሙት ጥያቄ የተመሰረተ ሳምንታዊ የልብ እረፍት።", schedule: "Every Friday · 1:15 PM", scheduleAmharic: "ዓርብ · 7:15", location: "Masjid Al-Ansar", locationAmharic: "መስጂድ አል-አንሳር", icon: "compass", sortOrder: 3, isPublished: true },
  { slug: "ramadan-program", title: "Ramadan program", titleAmharic: "የረመዳን ፕሮግራም", category: "Seasonal · All community", categoryAmharic: "ወቅታዊ · ለሁሉም", description: "Iftar, night prayer, Quran reflection, and simple acts of care throughout the blessed month.", descriptionAmharic: "በተባረከው ወር ኢፍጣር፣ የሌሊት ሶላት፣ የቁርአን ማሰላሰል እና የእንክብካቤ ተግባራት።", schedule: "Seasonal · See events", scheduleAmharic: "ወቅታዊ · ዝርዝሩን ይመልከቱ", location: "Campus mosque", locationAmharic: "የካምፓስ መስጂድ", icon: "moon-star", sortOrder: 4, isPublished: true },
  { slug: "eid-gatherings", title: "Eid gatherings", titleAmharic: "የዒድ ስብሰባዎች", category: "Twice yearly · Campus", categoryAmharic: "በዓመት ሁለት ጊዜ · ካምፓስ", description: "Prayer, food, photos, and a warm welcome for students spending Eid away from home.", descriptionAmharic: "ከቤተሰባቸው ርቀው ዒድን ለሚያሳልፉ ተማሪዎች ሶላት፣ ምግብ እና ሞቅ ያለ አቀባበል።", schedule: "Twice yearly · See events", scheduleAmharic: "በዓመት ሁለት ጊዜ · ዝርዝሩን ይመልከቱ", location: "Campus mosque", locationAmharic: "የካምፓስ መስጂድ", icon: "heart-handshake", sortOrder: 5, isPublished: true },
  { slug: "new-student-orientation", title: "New student orientation", titleAmharic: "የአዲስ ተማሪዎች አቀባበል", category: "Start of semester · Campus", categoryAmharic: "የሴሚስተር መጀመሪያ · ካምፓስ", description: "A low-pressure introduction to the jema, campus prayer spaces, and ways to get involved.", descriptionAmharic: "ለጄማው፣ ለካምፓስ የሶላት ቦታዎች እና ለመሳተፍ መንገዶች ቀላል መግቢያ።", schedule: "Start of semester · See events", scheduleAmharic: "የሴሚስተር መጀመሪያ · ዝርዝሩን ይመልከቱ", location: "Student center", locationAmharic: "የተማሪዎች ማዕከል", icon: "users-round", sortOrder: 6, isPublished: true },
];

async function seed() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const existingNews = await listAllNews();
  const existingPrograms = await listAllPrograms();
  if (existingNews.length === 0) for (const item of news) await createNews(item);
  if (existingPrograms.length === 0) for (const item of programs) await createProgram(item);
  console.log(`Content ready: ${Math.max(existingNews.length, news.length)} news, ${Math.max(existingPrograms.length, programs.length)} programs`);
}

seed().then(() => process.exit(0)).catch((error) => { console.error(error); process.exit(1); });
