// Дані головної: лише з design/concept.md і veon/client.json.
import type { ImageMetadata } from "astro";
import stepFacade from "../assets/steps/fasad-travnia.jpg";
import stepYard from "../assets/steps/podviria-serpen.jpg";
import stepFrame from "../assets/steps/monolit-serpen.jpg";
import aug1 from "../assets/khid/2026-08-1.jpg";
import aug2 from "../assets/khid/2026-08-2.jpg";
import jun1 from "../assets/khid/2026-06-1.jpg";
import jun2 from "../assets/khid/2026-06-2.jpg";
import may1 from "../assets/khid/2026-05-1.jpg";
import may2 from "../assets/khid/2026-05-2.jpg";
import lemkivskyi from "../assets/kvartaly/lemkivskyi.jpg";
import patriot from "../assets/kvartaly/patriot.jpg";
import pasichnianskyi from "../assets/kvartaly/pasichnianskyi-dvir.jpg";
import p3666 from "../assets/plans/1k-36-66.jpg";
import p3771 from "../assets/plans/1k-37-71.jpg";
import p3944 from "../assets/plans/1k-39-44.jpg";
import p4503 from "../assets/plans/1k-45-03.jpg";
import p4714 from "../assets/plans/1k-47-14.jpg";
import p5488 from "../assets/plans/2k-54-88.jpg";
import p5539 from "../assets/plans/2k-55-39.jpg";
import p5659 from "../assets/plans/2k-56-59.jpg";
import p6290 from "../assets/plans/2k-62-90.jpg";
import p6464 from "../assets/plans/2k-64-64.jpg";
import p6666 from "../assets/plans/2k-66-66.jpg";
import p6971 from "../assets/plans/2k-69-71.jpg";
import p8544 from "../assets/plans/3k-85-44.jpg";

export const site = {
  name: "Злагода-Буд",
  title: "Квартири в ЖК «Каскад-Ярко», Івано-Франківськ | Злагода-Буд",
  description:
    "Квартири від забудовника в мікрорайоні Каскад: черги будівництва, планування від 36,66 до 85,44 м², фото будівництва. Відділ продажу: 067 210 08 00.",
  futureNote: "Сторінка з’явиться в повній версії сайту",
};

export const phone = { label: "067 210 08 00", href: "tel:+380672100800" };
export const otherPhones = [
  { label: "050 378 40 70", href: "tel:+380503784070" },
  { label: "095 169 69 16", href: "tel:+380951696916" },
  { label: "(0342) 711-712", href: "tel:+380342711712" },
];
export const email = "kaskad76000@gmail.com";
export const office = {
  lines: ["Івано-Франківськ,", "вул. Василіянок, 15, 4 поверх"],
  map: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Івано-Франківськ, вул. Василіянок, 15")}`,
};
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/kaskad_yarko/" },
  { label: "Facebook", href: "https://www.facebook.com/KaskadYarko" },
  { label: "TikTok БК «Ярковиця»", href: "https://www.tiktok.com/@yarkovytsya.com.ua" },
];

export const nav = [
  { label: "Черги", href: "#cherhy" },
  { label: "Планування", href: "#planuvannya" },
  { label: "Умови", href: "#rozterminuvannya" },
  { label: "Хід будівництва", href: "#khid" },
  { label: "Локація", href: "#lokatsiya" },
  { label: "Контакти", href: "#kontakty" },
];

export interface Step { n: number; short: string; state: string; photo?: ImageMetadata; alt?: string }
// Порядок зліва направо: від порожнього місця до готового будинку.
export const steps: Step[] = [
  { n: 5, short: "Бронювання", state: "Бронювання відкрито" },
  { n: 3, short: "Моноліт", state: "Моноліт: секції 1\u2060–\u20603 на рівні 7\u2060–\u20609\u00a0поверху, звіт за серпень\u00a02026", photo: stepFrame, alt: "Моноліт багатоповерхового будинку і баштовий кран, серпень 2026" },
  { n: 2, short: "Фасад", state: "Завершується утеплення фасаду, звіт за червень\u00a02026", photo: stepYard, alt: "Білий фасад із бурштиновими рамами навколо вікон і подвір’я, серпень 2026" },
  { n: 1, short: "Сертифікат", state: "Отримано сертифікат готовності", photo: stepFacade, alt: "Біло-графітовий фасад із бурштиновими вставками вздовж тротуару, травень 2026" },
];
export const stepsNote = "Фото комплексу, травень і серпень 2026. Етапи черг за звітами забудовника";

export const phases = [
  { n: 1, status: "Отримано сертифікат готовності", meta: [], action: "Запитати про наявність" },
  { n: 2, status: "Завершуються утеплення фасаду, оздоблення під’їздів і благоустрій", meta: ["Станом на червень 2026"], action: "Дізнатися про 2 чергу" },
  { n: 3, status: "Моноліт: секції 1\u2060–\u20603 на рівні 7\u2060–\u20609\u00a0поверху", meta: ["Станом на серпень 2026", "вул. Василя Симоненка"], action: "Запитати умови 3 черги" },
  { n: 5, status: "Бронювання відкрито, здача в\u00a0ІІ\u00a0півріччі\u00a02029", meta: ["вул. Бугая, 39"], action: "Дізнатися про бронювання" },
];

export interface Plan { area: string; phase: 1 | 2; image: ImageMetadata }
export interface PlanType { key: string; label: string; plans: Plan[] }
export const planTypes: PlanType[] = [
  { key: "1", label: "1 кімната", plans: [
    { area: "36,66", phase: 1, image: p3666 }, { area: "37,71", phase: 2, image: p3771 }, { area: "39,44", phase: 2, image: p3944 },
    { area: "45,03", phase: 1, image: p4503 }, { area: "47,14", phase: 1, image: p4714 } ] },
  { key: "2", label: "2 кімнати", plans: [
    { area: "54,88", phase: 2, image: p5488 }, { area: "55,39", phase: 1, image: p5539 }, { area: "56,59", phase: 2, image: p5659 },
    { area: "62,90", phase: 1, image: p6290 }, { area: "64,64", phase: 2, image: p6464 }, { area: "66,66", phase: 2, image: p6666 },
    { area: "69,71", phase: 1, image: p6971 } ] },
  { key: "3", label: "3 кімнати", plans: [{ area: "85,44", phase: 2, image: p8544 }] },
];
export const defaultPlan = { type: "2", area: "69,71" };

export const months = [
  { key: "2026-08", label: "Серпень 2026", text: ["3 черга. Секція 1: 7 поверх, секція 2: перекриття 9 поверху, секція 3: перекриття 7 поверху. Мурують стіни."],
    photos: [{ image: aug1, alt: "Монолітні поверхи будинку, цегляні стіни нижніх поверхів і кран, серпень 2026" }, { image: aug2, alt: "Біло-графітовий фасад із бурштиновими рамами навколо вікон, серпень 2026" }] },
  { key: "2026-06", label: "Червень 2026", text: ["2 черга: завершується утеплення фасаду, триває благоустрій.", "3 черга. Секція 1: 5 поверх, секції 2\u2060–\u20603: 7 поверх."],
    photos: [{ image: jun1, alt: "Монолітні поверхи будинку, кран і арматура на майданчику, червень 2026" }, { image: jun2, alt: "Моноліт будинку з колонами наступного поверху, вигляд здалеку, червень 2026" }] },
  { key: "2026-05", label: "Травень 2026", text: ["2 черга: утеплення фасаду, підведення комунікацій.", "3 черга. Секція 1: 3 поверх, секції 2\u2060–\u20603: перекриття 6 поверху."],
    photos: [{ image: may1, alt: "Монолітні поверхи будинку, кран і будівельні матеріали, травень 2026" }, { image: may2, alt: "Біло-графітовий фасад із бурштиновими рамами навколо вікон, травень 2026" }] },
];

export const distances = [
  { m: 150, text: "Зупинка на вул. В. Симоненка" },
  { m: 300, text: "Школа й дитячий садок" },
  { m: 500, text: "Річка Бистриця Надвірнянська" },
];

export const quarters = [
  { name: "Лемківський", address: "вул. Пасічна, 15", image: lemkivskyi, alt: "Візуалізація кварталу «Лемківський»" },
  { name: "Патріот", address: "вул. Довженка, 21", image: patriot, alt: "Візуалізація кварталу «Патріот»" },
  { name: "Пасічнянський двір", address: "вул. Пасічна, 44", image: pasichnianskyi, alt: "Візуалізація кварталу «Пасічнянський двір»" },
];
