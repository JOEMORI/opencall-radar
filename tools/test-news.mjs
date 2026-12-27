// 用真的新聞標題測試（2026/12 抓的），看哪些該進線索、哪些不該
import assert from "node:assert/strict";
globalThis.self = globalThis;
await import("../source-scanner.js");
const src = { id: "x", news: true, kind: "hub", scanMethod: "rss", tags: ["photo", "curator", "residency", "photobook", "photocur"] };
const one = t => OpenCallScanner.parseFeed(`<rss><channel><item><title>${t} - 某報</title><link>https://news.example/${encodeURIComponent(t)}</link><pubDate>${new Date().toUTCString()}</pubDate></item></channel></rss>`, "https://news.example/rss", src)[0]?.category;
const yes = {
  "C-LAB受邀策畫德國孤獨城堡學院第23屆線上駐村 開放國際徵件": "residency",
  "鬧工作室：【2099 鬧工作室 NOW studio 展演徵件 OPEN CALL】": "photo",
  "攝影作品典藏徵購公告": "photo", "攝影集出版徵件": "photobook",
  "제주문화예술재단 '예술곶 산양' 입주작가 7명 모집": "residency", "제2회 '포토 더미북 어워드' 공모 요강 공개": "photobook",
  "Appel à candidatures : 5e Biennale de la Photographie du 13e": "photo", "Un appel à candidatures pour le prochain festival photo": "photo",
  "Open call documentaire foto-opdracht 2099": "photo", "Open call for photography curators 2099": "photocur"
};
for (const [t, c] of Object.entries(yes)) assert.equal(one(t), c, t);
for (const t of ["新北動保處招募多元專長志工 盼用攝影助毛寶貝找家", "舊金山創業駐村計畫招募 50 名國際創業者", "攝影徵件已截止", "攝影器材採購案公開招標", "제주웹툰캠퍼스 입주작가 모집",
  "Appel à candidatures pour la labellisation de projets d’avenir agricole", "Applications open for forestry scholarships", "Entries open for popular Durban charity swim"]) assert.equal(one(t), undefined, t);
console.log(`新聞標題測試通過（該收 ${Object.keys(yes).length}、不該收 8）`);
