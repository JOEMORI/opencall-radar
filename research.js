/* 機構頁的歷屆收件與案例。每筆都回原站核對過，checked 是核對日期；對不上或查不到的不收。
   rows：同一機構同一計畫用同一個 series。open 是開始收件日，官網沒寫就留空，不拿截止日倒推。 */
self.RADAR_RESEARCH = {
  "rows": [
    { "id": "n-worldpress", "series": "World Press Photo 年度比賽", "open": "2025-12-01", "close": "2026-01-17", "note": "2026 屆", "checked": "2026-12-26", "url": "https://www.worldpressphoto.org/media-center/media-release/2025/2026-world-press-photo-contest-now-open-to-enter" },
    { "id": "n-worldpress", "series": "World Press Photo 年度比賽", "open": "2026-12-01", "close": "2027-01-13", "note": "2027 屆", "checked": "2026-12-26", "url": "https://www.worldpressphoto.org/media-center/media-release/2026/date-advisory-2027-contest-entries-open" },
    { "id": "n-arcus", "series": "ARCUS 藝術家駐村", "open": "2025-02-21", "close": "2025-03-25", "note": "2025 屆，全額補助", "checked": "2026-12-26", "url": "https://www.arcus-project.com/en/news/opencall_2026_en/" },
    { "id": "n-arcus", "series": "ARCUS 藝術家駐村", "open": "2026-02-17", "close": "2026-03-19", "note": "2026 屆，駐村 9/11 到 12/9 共 90 天", "checked": "2026-12-26", "url": "https://www.arcus-project.com/en/news/open-call-2026/" },
    { "id": "n-solitude", "series": "Solitude Fellowship", "open": "2023-09-01", "close": "2023-11-30", "note": "2024–26 屆，6 到 12 個月", "checked": "2026-12-26", "url": "https://www.akademie-solitude.de/en/news/ausschreibung-der-solitude-stipendien-2024-2026/" },
    { "id": "n-solitude", "series": "Solitude Fellowship", "open": "2025-10-15", "close": "2025-11-14", "note": "2026–28 屆，改成兩階段，這是第一階段；每月 €1,300，6 或 9 個月", "checked": "2026-12-26", "url": "https://www.akademie-solitude.de/en/news/ausschreibung-der-solitude-stipendien-2026-2028/" },
    { "id": "n-tokas", "series": "TOKAS 國際駐村", "open": "2026-05-19", "close": "2026-06-16", "note": "2027 年駐村：創作者、策展人、研究三類，各類資格不同", "checked": "2026-12-26", "url": "https://www.tokyoartsandspace.jp/en/archive/news/2026/data-20260430-1692.html" },
    { "id": "n-sgphoto", "series": "SAM Residencies", "open": "2024-03-31", "close": "2024-05-31", "note": "第 3 期，開始日採用公告日", "checked": "2026-12-26", "url": "https://www.singaporeartmuseum.sg/Residencies/Announcements/Open-Call-2024" },
    { "id": "n-sgphoto", "series": "SAM Residencies", "open": "2026-08-01", "close": "2026-09-30", "note": "第 4 期，不限國籍，藝術家與策展研究都收；國際申請者 1 到 3 個月", "checked": "2026-12-26", "url": "https://www.singaporeartmuseum.sg/residencies/announcements/open-call-cycle-4" },
    { "id": "n-khoj", "series": "Khoj 國際駐村", "open": "", "close": "2026-06-07", "note": "新德里 6 週，印度與國際藝術家都收；旅費、日支費與製作費由主辦負擔", "checked": "2026-12-26", "url": "https://khojstudios.org/opportunity/khoj-international-residency/" }
  ],
  "works": [
    { "id": "n-tokas", "year": "2020、2022", "artist": "CHEN I-Hsuen（台灣）", "title": "國際交換駐村與 TOKAS Project", "note": "結合攝影、紀錄片與表演，關注環境中的物件與公權力的關係", "checked": "2026-12-26", "url": "https://tokyoartsandspace.jp/en/creator/index/C/1462.html" },
    { "id": "n-sgphoto", "year": "2025", "artist": "Sian-Jie YE", "title": "2025 年 6 到 8 月駐村", "note": "用表演、裝置與鏡頭媒材，從店屋住民的生活史看新加坡的基礎建設", "checked": "2026-12-26", "url": "https://www.singaporeartmuseum.sg/Residencies/Our-Residents/Sian-Jie-YE" },
    { "id": "rps-japan", "year": "2026", "artist": "Yufan Lu", "title": "Return", "note": "RPS 京都 PAPEROLES 第一位獲補助者，用熱像儀拍攝過世祖母的家", "checked": "2026-12-26", "url": "https://reminders-project.org/en/paperolesgrant_yufanlu_en/" },
    { "id": "picto-foundation", "year": "2026", "artist": "Frédéric Delangle", "title": "第 6 屆 PICTO LAB", "note": "把史前刻畫的線條直接刻在相紙上", "checked": "2026-12-26", "url": "https://www.pictofoundation.fr/laureat-picto-lab-2026-frederic-delangle/" },
    { "id": "n-benrido", "year": "2024", "artist": "Maja Daniels", "title": "GERTRUD（大獎）", "note": "森林裡的擺拍加上當地舊照片，重寫 1667 年瑞典獵巫的起點", "checked": "2026-12-26", "url": "https://www.benrido.co.jp/haribanaward/the-winners-of-the-hariban-award-2024/" }
  ],
  "programs": [
    { "id": "n-rimbun", "title": "國際藝術家自費駐村", "note": "東協以外的藝術家可申請，最少一個月，每月 MYR 5,000 或 7,000 另加 8% 稅；提案要跟東南亞植物、環境或文化有關。官網寫 2026 年已滿", "checked": "2026-12-26", "url": "https://rimbundahan.org/arts/residencies/open-residencies-for-international-artists/" },
    { "id": "n-cemeti", "title": "Regular Residency", "note": "每年 3 到 5 月。2027 年的國際名額由荷蘭 Mondriaan Fonds 支持，只收住在荷蘭的藝術家", "checked": "2026-12-26", "url": "https://cemeti.art/residency/?type=regular" }
  ]
};
