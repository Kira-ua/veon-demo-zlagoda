// Готує кадри з оригіналів клієнта (../audit/assets) у src/assets. Оригінали не змінюються.
// Лише кадрування: без фільтрів, затемнення й домальовування. Запуск: node scripts/prepare-images.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const sharp = createRequire(import.meta.url)("sharp");
const SRC = path.resolve("..", "audit", "assets");
const OUT = path.resolve("src", "assets");

// left/top/right/bottom: частки кадру, які відрізаємо.
const CROPS = {
  // Праворуч на дверях табличка з номером.
  "steps/fasad-travnia.jpg": { from: "2026_05_2.jpg", left: 0.143, right: 0.54 },
  "steps/podviria-serpen.jpg": { from: "2026_08_12.jpg", left: 0.308, right: 0.137 },
  "steps/monolit-serpen.jpg": { from: "2026_08_5.jpg" },
  "khid/2026-08-1.jpg": { from: "2026_08_7.jpg" },
  "khid/2026-08-2.jpg": { from: "2026_08_4.jpg" },
  "khid/2026-06-1.jpg": { from: "2026_06_3.jpg" },
  "khid/2026-06-2.jpg": { from: "2026_06_8.jpg" },
  "khid/2026-05-1.jpg": { from: "2026_05_5.jpg" },
  "khid/2026-05-2.jpg": { from: "2026_05_3.jpg" },
  // На рендерах відрізаємо вшиту зелену плашку.
  "kvartaly/lemkivskyi.jpg": { from: "2020_05_accamera-6-min-new.jpg", top: 0.13 },
  "kvartaly/patriot.jpg": { from: "2020_06_1a-min.jpg", top: 0.14 },
  "kvartaly/pasichnianskyi-dvir.jpg": { from: "2021_03_3-min-1.jpg", left: 0.41 },
};
const COPY = {
  "logo/zlagoda-bud.png": "2024_02_zlagoda-bud-logo.png",
  "logo/yarkovytsia.png": "2026_03_logo-yark-scaled-e1774422705450.png",
  "plans/1k-36-66.jpg": "plan_4-1-6-pidyizd-08.jpg",
  "plans/1k-37-71.jpg": "plan_4-9-10-pidyizd-06.jpg",
  "plans/1k-39-44.jpg": "2024_03_4-11-12-pidyizd-02.jpg",
  "plans/1k-45-03.jpg": "plan_4-1-6-pidyizd-04.jpg",
  "plans/1k-47-14.jpg": "plan_4-1-6-pidyizd-06.jpg",
  "plans/2k-54-88.jpg": "plan_4-7-8-pidyizd-02.jpg",
  "plans/2k-55-39.jpg": "2024_03_1-pid.jpg",
  "plans/2k-56-59.jpg": "plan_4-11-12-pidyizd-08.jpg",
  "plans/2k-62-90.jpg": "plan_4-1-6-pidyizd-22.jpg",
  "plans/2k-64-64.jpg": "plan_4-7-8-pidyizd-04.jpg",
  "plans/2k-66-66.jpg": "plan_4-11-12-pidyizd-04.jpg",
  "plans/2k-69-71.jpg": "2024_03_4-1-6-pidyizd-03.jpg",
  "plans/3k-85-44.jpg": "plan_4-11-12-pidyizd-06.jpg",
};
const dest = (f) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); return p; };

for (const [to, c] of Object.entries(CROPS)) {
  const img = sharp(path.join(SRC, c.from));
  const { width, height } = await img.metadata();
  const left = Math.round(width * (c.left ?? 0));
  const top = Math.round(height * (c.top ?? 0));
  await img.extract({ left, top, width: width - left - Math.round(width * (c.right ?? 0)), height: height - top })
    .jpeg({ quality: 92 }).toFile(dest(to));
}
for (const [to, from] of Object.entries(COPY)) fs.copyFileSync(path.join(SRC, from), dest(to));
await sharp(path.join(SRC, "2024_03_map-1.png")).flatten({ background: "white" }).resize(2000).jpeg({ quality: 90 }).toFile(dest("genplan.jpg"));
// Значок вкладки: знак із логотипа на графіті.
const mark = await sharp(path.join(SRC, "2024_02_zlagoda-bud-logo.png")).extract({ left: 0, top: 0, width: 68, height: 68 }).resize(52).png().toBuffer();
await sharp({ create: { width: 64, height: 64, channels: 4, background: "#23272B" } }).composite([{ input: mark, gravity: "centre" }]).png().toFile(dest("logo/favicon.png"));
