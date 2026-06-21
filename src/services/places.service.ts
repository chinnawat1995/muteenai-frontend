import type { Place } from "@/@types";
import { PlaceStatus } from "@/enums";

/**
 * Mock data source. Replace with a real API client when the backend lands —
 * the query hooks in `@/hooks/usePlaces` already isolate callers from this.
 */
const PLACES: Place[] = [
  {
    id: "wat-arun",
    name: "วัดอรุณราชวราราม",
    fullName: "วัดอรุณราชวราราม ราชวรมหาวิหาร",
    distanceKm: 1.2,
    rating: 4.8,
    reviewCount: 2150,
    status: PlaceStatus.Open,
    closesAt: "18:00",
    openAt: "05:30",
    entryFeeBaht: 50,
    shrineCount: 9,
    categories: ["all", "money"],
    tags: [
      { label: "ขอพรการงาน", tone: "saffron" },
      { label: "เสริมบารมี", tone: "violet" },
      { label: "ความเจริญรุ่งเรือง", tone: "green" },
    ],
    about:
      "พระปรางค์วัดอรุณ สัญลักษณ์อันงดงามของกรุงเทพมหานคร เป็นวัดเก่าแก่ที่ผู้คนนิยมมากราบไหว้ขอพรเรื่องหน้าที่การงาน ความเจริญก้าวหน้า และเสริมบารมี โดยเฉพาะการขอพรให้ชีวิตรุ่งโรจน์ดั่งแสงอรุณ",
    howToPray: [
      "เตรียมธูป 9 ดอก เทียน 1 คู่ และดอกบัว สักการะพระประธานในพระอุโบสถ",
      "ตั้งจิตอธิษฐานขอพรเรื่องการงานและความสำเร็จ ระลึกถึงคุณงามความดี",
      "ปิดทองพระปรางค์ และเวียนเทียนรอบองค์พระเพื่อความเป็นสิริมงคล",
    ],
    offerings: [
      { name: "ธูปเทียนทอง", sub: "ชุดบูชา", gradient: "linear-gradient(160deg,#f0c14b,#c9772f)" },
      { name: "ดอกบัวสด", sub: "บูชาพระ", gradient: "linear-gradient(160deg,#ef7d8e,#b5485a)" },
      { name: "ทองคำเปลว", sub: "ปิดทอง", gradient: "linear-gradient(160deg,#e7c25c,#a8862a)" },
    ],
    address: "158 ถนนวังเดิม แขวงวัดอรุณ เขตบางกอกใหญ่ กรุงเทพฯ 10600",
    reviews: [
      {
        id: "r1",
        author: "ปนัดดา ส.",
        avatarGradient: "linear-gradient(135deg,#7a5cc4,#4a2f8f)",
        rating: 5,
        timeAgo: "2 วันก่อน",
        text: "มาขอพรเรื่องงาน ได้ผลจริง บรรยากาศสงบมาก ประทับใจค่ะ 🙏",
      },
      {
        id: "r2",
        author: "ก้องภพ ว.",
        avatarGradient: "linear-gradient(135deg,#3e7c6a,#245c4e)",
        rating: 5,
        timeAgo: "1 สัปดาห์ก่อน",
        text: "วิวสวยมาก ตอนเย็นแสงทองสวยสุด ๆ เหมาะมาไหว้พระและถ่ายรูป",
      },
    ],
    heroGradient: "linear-gradient(170deg,#f4a259,#e8943a 42%,#b5485a)",
    photoGradients: [
      "linear-gradient(160deg,#f0a85a,#c9772f)",
      "linear-gradient(160deg,#7a5cc4,#4a2f8f)",
      "linear-gradient(160deg,#3e7c6a,#245c4e)",
      "linear-gradient(160deg,#e7c25c,#b5485a)",
    ],
    photoCount: 24,
  },
  {
    id: "san-chao-pho-suea",
    name: "ศาลเจ้าพ่อเสือ",
    fullName: "ศาลเจ้าพ่อเสือ เสาชิงช้า",
    distanceKm: 2.6,
    rating: 4.7,
    reviewCount: 980,
    status: PlaceStatus.Open,
    closesAt: "17:00",
    openAt: "06:00",
    entryFeeBaht: 0,
    shrineCount: 5,
    categories: ["all", "money"],
    tags: [
      { label: "เสริมอำนาจบารมี", tone: "violet" },
      { label: "ค้าขายร่ำรวย", tone: "saffron" },
    ],
    about:
      "ศาลเจ้าพ่อเสือเป็นศาลเจ้าจีนเก่าแก่ใจกลางพระนคร ผู้คนนิยมมากราบไหว้ขอพรเรื่องอำนาจวาสนาและการค้าขาย",
    howToPray: [
      "จุดธูปไหว้เจ้าพ่อเสือ ตั้งจิตอธิษฐานขอพร",
      "ถวายไข่ต้มและหมูสามชั้นตามความเชื่อ",
      "รับน้ำมนต์เพื่อความเป็นสิริมงคล",
    ],
    offerings: [
      { name: "ไข่ต้ม", sub: "ของไหว้", gradient: "linear-gradient(160deg,#f0c14b,#c9772f)" },
      { name: "หมูสามชั้น", sub: "ของไหว้", gradient: "linear-gradient(160deg,#ef7d8e,#b5485a)" },
      { name: "ธูปมังกร", sub: "ชุดบูชา", gradient: "linear-gradient(160deg,#e7c25c,#a8862a)" },
    ],
    address: "468 ถนนตะนาว แขวงศาลเจ้าพ่อเสือ เขตพระนคร กรุงเทพฯ 10200",
    reviews: [],
    heroGradient: "linear-gradient(170deg,#9a73d6,#7a5cc4 45%,#4a2f8f)",
    photoGradients: [
      "linear-gradient(160deg,#7a5cc4,#4a2f8f)",
      "linear-gradient(160deg,#f0a85a,#c9772f)",
    ],
    photoCount: 12,
  },
  {
    id: "wat-mangkon",
    name: "วัดมังกรกมลาวาส",
    fullName: "วัดมังกรกมลาวาส (เล่งเน่ยยี่)",
    distanceKm: 3.1,
    rating: 4.9,
    reviewCount: 1640,
    status: PlaceStatus.Closing,
    closesAt: "18:00",
    openAt: "06:00",
    entryFeeBaht: 0,
    shrineCount: 7,
    categories: ["all", "love"],
    tags: [
      { label: "แก้ชง", tone: "green" },
      { label: "เสริมดวงความรัก", tone: "violet" },
    ],
    about:
      "วัดมังกรกมลาวาส หรือเล่งเน่ยยี่ เป็นวัดจีนที่มีชื่อเสียงเรื่องการแก้ปีชงและเสริมดวงชะตา",
    howToPray: [
      "ไหว้เทพเจ้าตามลำดับศาลเริ่มจากด้านหน้า",
      "เติมน้ำมันตะเกียงเพื่อต่อชะตา",
      "รับเซียมซีเสี่ยงทาย",
    ],
    offerings: [
      {
        name: "น้ำมันตะเกียง",
        sub: "ต่อชะตา",
        gradient: "linear-gradient(160deg,#f0c14b,#c9772f)",
      },
      { name: "ส้มมงคล", sub: "ของไหว้", gradient: "linear-gradient(160deg,#3e7c6a,#245c4e)" },
      { name: "ธูปหอม", sub: "ชุดบูชา", gradient: "linear-gradient(160deg,#e7c25c,#a8862a)" },
    ],
    address: "423 ถนนเจริญกรุง แขวงป้อมปราบ เขตป้อมปราบศัตรูพ่าย กรุงเทพฯ 10100",
    reviews: [],
    heroGradient: "linear-gradient(170deg,#5fae97,#3e7c6a 45%,#245c4e)",
    photoGradients: [
      "linear-gradient(160deg,#3e7c6a,#245c4e)",
      "linear-gradient(160deg,#e7c25c,#b5485a)",
    ],
    photoCount: 18,
  },
];

const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPlaces(category = "all"): Promise<Place[]> {
  await wait();
  if (category === "all") return PLACES;
  return PLACES.filter((p) => p.categories.includes(category));
}

export async function fetchPlace(id: string): Promise<Place> {
  await wait();
  const place = PLACES.find((p) => p.id === id);
  if (!place) throw new Error(`Place not found: ${id}`);
  return place;
}
