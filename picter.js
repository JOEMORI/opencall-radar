// Picter 公開列表（https://submit.picter.com/）的整理結果，由每週排程更新
// 每一件開放中或即將開放的徵件都要在這裡：
//   radar: data.js 裡對應的 id（已收進雷達）
//   skip: 沒收的原因（例如「運動比賽」「限美國學生」「付費沙龍」）
//   兩個都空 = 還沒查核，插件會標成「還沒查核」
// id 是 Picter 網址 quickInfo= 後面那串；due 是 UTC 時間（Picter 列表顯示的就是 UTC）
// fee 照 Picter 寫：Free / Variable / Voluntary / 金額加幣別
self.PICTER_CHECKED = "2026-12-24";
self.PICTER = [
  { id: "284bfb95-a4d5-4ec6-96cc-480a9ac7551a", title: "Revela't 2027 Open Call for Projects", due: "2026-12-31T22:59Z", fee: "Variable", status: "open", radar: "revelat" },
  { id: "98d1851e-9fd7-4caf-8d81-4b8f1a77fda4", title: "Share the Experience", due: "2027-01-01T04:59Z", fee: "Free", status: "open", skip: "限美國業餘攝影師，國家公園風景比賽" },
  { id: "ddc9a966-4e46-458a-97ca-089c27ef549b", title: "Guest Room: Aida Redžepagić & Jelena Janković", due: "2027-01-01T22:59Z", fee: "Voluntary", status: "open", radar: "dergreif-guestroom-sarajevo" },
  { id: "741a4de0-a39e-4408-a17d-8df536e8820a", title: "Luis Ferreira Alves International Photography Competition | A Contemporary Look at Architecture 2026", due: "2027-01-01T23:59Z", fee: "Free", status: "open", radar: "luis-ferreira-alves" },
  { id: "46ea1dc6-24b8-4b24-8fcd-6cad5eb14a6a", title: "Comic Relief", due: "2027-01-04T22:59Z", fee: "Voluntary", status: "open", radar: "dergreif-pulse" },
  { id: "9df74dbb-e620-49f0-956d-fcf127892872", title: "2027 Aperture Portfolio Prize", due: "2027-01-06T22:00Z", fee: "Free", status: "open", radar: "aperture-portfolio" },
  { id: "6b6559f5-371e-4329-9e51-a596e16a62c1", title: "Queer Festival Heidelberg 2027", due: "2027-01-06T22:59Z", fee: "Free", status: "open", radar: "queer-festival-heidelberg" },
  { id: "2b8e1583-6d5f-4cfd-ae38-29fb316c7fa0", title: "Open Call GFI | Premio Luigi Ghirri 2027", due: "2027-01-06T22:59Z", fee: "Free", status: "open", skip: "限義大利籍或在義大利居住，35 歲以下" },
  { id: "d50de6d9-2487-4f7c-b966-30d32333d029", title: "STERN-Preis 2027 – Photo Story of the Year", due: "2027-01-08T22:59Z", fee: "Free", status: "open", skip: "限已刊登於德語媒體的報導" },
  { id: "e3d02a39-6322-4cd2-a966-b33059d25c86", title: "Kranj Foto Fest Open Call for Exhibitions 2027", due: "2027-01-10T22:59Z", fee: "Variable", status: "open", radar: "kranj-foto" },
  { id: "f92d030d-f23d-4962-9380-01414fd1cff9", title: "Winston Taylor Irish Photo Prize 2027", due: "2027-01-10T23:59Z", fee: "Free", status: "open", skip: "限愛爾蘭居民或愛爾蘭籍" },
  { id: "eabcef0a-57ec-4541-b526-fab784c80fa7", title: "Pictures of the Year International 84", due: "2027-01-11T05:59Z", fee: "US$50 payment via poy.org", status: "open", radar: "poyi" },
  { id: "d6d26614-9851-4f88-ab75-2e7a0a1de219", title: "IPFA Award 2026 – Your Images in Photo Festivals Worldwide", due: "2027-01-11T22:59Z", fee: "Variable", status: "open", radar: "ipfa-award" },
  { id: "01e3a4a1-2c65-484b-8d96-586a25f01b12", title: "2027 World Press Photo Contest", due: "2027-01-13T12:00Z", fee: "Free", status: "open", radar: "wpp" },
  { id: "e48594ad-c5c4-4b31-9a64-b35c740be0b6", title: "OFF RAW PHOTO FEST 2027 EXHIBITION OPEN CALL", due: "2027-01-17T22:59Z", fee: "Variable", status: "open", skip: "付費工作坊週附帶的收費展覽徵件，查不到入選待遇" },
  { id: "2ae6857b-28cb-45a0-a38b-f2e93b3993dd", title: "National Press Photographers Association Best of Photojournalism 2027", opens: "2026-12-28T17:00Z", fee: "$90; free for NPPA members", status: "upcoming", skip: "美國新聞攝影協會年賽，非會員 US$90（新聞類只保留 WPP 與 POYI）" },
  { id: "10f28b28-99f6-4a8a-bd9d-2ef4ef272473", title: "Smartphone Photography Competition 2026", due: "2027-01-20T15:59Z", fee: "Free", status: "open", skip: "手機攝影比賽，非機構徵件" },
  { id: "f22a6af4-a6aa-4ca9-ad46-e1c35e8bc015", title: "C/O Berlin Talent Award 2028 – Artist", due: "2027-01-25T11:00Z", opens: "2027-01-05T11:00Z", fee: "Free", status: "upcoming", radar: "co-berlin-talent" },
  { id: "d8b7e0fa-5742-42ea-b51c-d12b95126c80", title: "C/O Berlin Talent Award 2028 – Writer", due: "2027-01-25T11:00Z", opens: "2027-01-05T11:00Z", fee: "Free", status: "upcoming", skip: "攝影理論寫作獎，不屬四類（藝術家組已收 co-berlin-talent）" },
  { id: "beebc648-5683-4833-918c-241b94aadff8", title: "Human Impact Awards 2026", due: "2027-01-31T23:59Z", fee: "Free", status: "open", skip: "限英國居民，品牌比賽" },
  { id: "16078c2a-eef3-4ab1-842b-e2e3914e8e86", title: "White House News Photographers Association Annual Student Contest 2027", due: "2027-02-02T04:59Z", fee: "40 USD", status: "open", skip: "美國新聞攝影協會學生賽，需入會" },
  { id: "4b9bf6db-7347-4283-9b38-84375084aa10", title: "Artists on Photography 2027/2028", due: "2027-02-05T22:59Z", fee: "Free", status: "open", radar: "stadtmuseum-aop" },
  { id: "76ac1e66-bca8-4ec6-b1b0-a65ff665c75b", title: "BELFAST PHOTO FESTIVAL 2027 OPEN SUBMISSION", due: "2027-02-05T23:59Z", fee: "Variable", status: "open", radar: "belfast-photo" },
  { id: "23e0a285-b8f5-47ee-817f-62bb0b2d7e4d", title: "2027 NPPF College Scholarships", due: "2027-02-07T22:59Z", fee: "Free", status: "open", skip: "限美國四年制大學在學生" },
  { id: "15b46809-3514-47b7-acda-df9be8f69a35", title: "Der Greif x Belgrade Photo Month: \"Reborn\" Screening", due: "2027-02-10T22:59Z", fee: "Voluntary", status: "open", radar: "dergreif-belgrade" },
  { id: "d39e1e74-51e9-448e-b16b-7830ac14ded5", title: "camerAmore 2027", due: "2027-02-15T22:59Z", fee: "Free", status: "open", skip: "器材雜誌協會（TIPA）比賽，非機構徵件" },
  { id: "f7e85c6d-4220-4898-a043-95d926b4a2b3", title: "Centre for British Photography: Realisation Grants 2027", opens: "2027-01-04T00:01Z", fee: "Free", status: "upcoming", skip: "限在英國創作的攝影師" },
  { id: "537e187a-3cf5-407f-822a-6be17131dcd1", title: "Form Photo Award x Photofairs Shanghai", due: "2027-03-15T22:59Z", fee: "Variable", status: "open" },
  { id: "cd272caa-8e86-4284-9e3f-ab6ef2da7629", title: "The Hasselblad Foundation Photo Book Grants 2027", opens: "2026-12-31T23:01Z", fee: "Free", status: "upcoming", radar: "hasselblad-photobook" },
  { id: "8c8728b2-f436-4884-832a-941b721bffde", title: "The Hasselblad Foundation Nature Photography Grant 2027", opens: "2026-12-31T23:01Z", fee: "Free", status: "upcoming", skip: "自然生態攝影獎助" },
  { id: "7b87f707-e116-4bdb-9ba6-e038fcde833d", title: "SATURDAY REVIEW INTERNATIONAL PHOTOGRAPHY EXHIBITION 2027: \"THE HUMAN FAMILY\"", due: "2027-03-16T04:59Z", fee: "5 EUR", status: "open", skip: "美國雜誌社收費小型比賽（每件 €5），非機構徵件" },
  { id: "39cea786-8989-4da0-87c9-34357b63d007", title: "2027 Anja Niedringhaus Courage in Photojournalism Award", due: "2027-04-01T03:59Z", fee: "Free", status: "open", skip: "限以新聞攝影為全職工作的女性與非二元記者" }
];
