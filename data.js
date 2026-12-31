// 徵件雷達資料檔 1.7.0
// 本雷達只收四個範圍：攝影、策展、攝影書、接受攝影創作者或策展人的駐村。
// 不限媒材、攝影可以投的徵件與獎項也收，for 填 photo，並標 anyMedium: true（駐村不用標）。
// gives: 錄取後會得到什麼，只填官方寫明的：money 經費或獎金、stay 住宿、travel 旅費、studio 工作室、show 展出、publish 出版；都沒有就填 []
// 來源 tier：core 每次都查、rotate 輪流查、scan 只靠插件掃描
// opensEst: YYYY-MM，推估項目往年開始收件的月份；沒有紀錄就不要填
// type: residency / opencall / venue / award / grant / workshop / photobook
// for: photo 攝影 / curator 策展（不再使用 any 或 research 作為實踐分類）
// region: tw 台灣 / ea 東亞 / sea 東南亞 / sa 南亞 / eu 歐洲 / global 全球
// deadline: YYYY-MM-DD（主辦方當地日期）；dueTime: HH:MM；tz: IANA 時區
// twEligible: yes / eu / nl / org / check；非 yes 必須填 twNote
// selfFunded: true 表示自費駐村，必須填費用金額與說明
// photocur: true 表示攝影策展（策展人或研究者能投，內容是攝影或影像）
// checked: 最後一次到主辦方官網核對的日期；via: 發現來源 id

self.DATA_UPDATED = "2026-12-31";

// 匯率：2026/12/28 臺灣銀行即期買賣中價（19:02 掛牌；MXN 依國際報價約略值）。
// 只用來估報名費高低，畫面一律顯示原幣
self.FX = {"TWD":1,"EUR":35.32,"USD":33.05,"JPY":0.2032,"GBP":42.23,"HKD":4.216,"MXN":1.67};
self.FX_DATE = "2026-12-28";

// 來源監測欄位：tags 代表應篩選的四大領域；scanMethod 是人工更新時的建議查找方式。
self.SOURCES = [
  {
    "id": "tasa",
    "checked": "2026-12-24",
    "name": "台灣藝文空間連線 TASA 徵件",
    "tier": "core",
    "url": "https://tasa-tw.org/open-call-zh",
    "region": "tw",
    "kind": "hub",
    "cadence": "thu",
    "note": "國內外駐村與徵件最齊，每則點開看；戲劇、文學、陶藝不收",
    "tags": [
      "photo",
      "curator",
      "residency",
      "photobook"
    ],
    "scanMethod": "website",
    "country": "TW"
  },
  {
    "id": "artres",
    "checked": "2026-12-28",
    "name": "文化部藝術進駐網 徵件列表",
    "tier": "core",
    "url": "https://artres.moc.gov.tw/zh/calls/list",
    "region": "tw",
    "kind": "hub",
    "cadence": "mon",
    "note": "國外駐村很多是自費，只收免費或有補助的",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "country": "TW"
  },
  {
    "id": "artemperor",
    "checked": "2026-12-15",
    "name": "非池中藝術網 徵件補助",
    "tier": "core",
    "url": "https://artemperor.tw/resources",
    "region": "tw",
    "kind": "hub",
    "cadence": "mon",
    "note": "替代空間徵件多，常要場租，看清楚費用",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "website",
    "country": "TW"
  },
  {
    "id": "ncaf",
    "checked": "2026-12-28",
    "name": "國藝會 補助",
    "tier": "core",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=62",
    "region": "tw",
    "kind": "fund",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "note": "常態補助、國際交流、策展專案各期",
    "country": "TW"
  },
  {
    "id": "moc-grants",
    "name": "文化部獎補助資訊網",
    "tier": "core",
    "url": "https://grants.moc.gov.tw/Web/",
    "region": "tw",
    "kind": "fund",
    "cadence": "mon",
    "note": "網站不開放程式讀取，Claude 看不到；有新公告多半會在國藝會與文化局轉貼",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "manual",
    "readable": false,
    "country": "TW"
  },
  {
    "id": "ncpi",
    "checked": "2026-12-28",
    "name": "國家攝影文化中心",
    "tier": "core",
    "url": "https://ncpi.ntmofa.gov.tw",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影專門機構，看最新消息有無徵件、典藏或研究計畫",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "kh-culture",
    "checked": "2026-12-28",
    "name": "高雄市文化局（藝文獎補助、文化中心展覽檔期）",
    "tier": "core",
    "url": "https://khcc.kcg.gov.tw/",
    "region": "tw",
    "kind": "fund",
    "cadence": "mon",
    "note": "視覺藝術獎補助分期受理；文化中心展覽檔期每年 4 月、9 月受理",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "artbank",
    "checked": "2026-12-28",
    "name": "藝術銀行 作品購入徵件",
    "tier": "core",
    "url": "https://artbank.tfaf.org.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "每年一次公開購藏，月份不固定（2025 年 6 月、2026 年 4 月）；網址已從國美館換到臺灣美術基金會",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "tw-fb",
    "name": "只發在臉書的單位（新竹市美術館、替代空間、TASA 粉專）",
    "tier": "core",
    "url": "https://www.facebook.com/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "readable": false,
    "note": "排程讀不到，看到就截圖給 Claude",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "manual",
    "country": "TW"
  },
  {
    "id": "artit",
    "checked": "2026-12-28",
    "name": "ART iT 公募",
    "tier": "core",
    "url": "https://www.art-it.asia/opencall/",
    "region": "asia",
    "kind": "hub",
    "cadence": "mon",
    "note": "日本獎項與駐村；很多限日本居住或要會日文",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website"
  },
  {
    "id": "airj",
    "checked": "2026-12-28",
    "name": "AIR_J 日本駐村資料庫",
    "tier": "core",
    "url": "https://air-j.info/en/",
    "region": "asia",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "note": "全日本駐村名錄，逐筆看有沒有補助",
    "country": "JP"
  },
  {
    "id": "otm-asia",
    "checked": "2026-12-28",
    "name": "On the Move 亞洲區",
    "tier": "core",
    "url": "https://on-the-move.org/regions/asia",
    "region": "asia",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "note": "亞洲區有經費的機會較多"
  },
  {
    "id": "culture360",
    "checked": "2026-12-28",
    "name": "culture360（ASEF）",
    "tier": "core",
    "url": "https://culture360.asef.org/opportunities/",
    "region": "asia",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "note": "亞歐基金會彙整，常有策展與交流計畫"
  },
  {
    "id": "an-asia",
    "checked": "2026-12-28",
    "name": "Artificial Nouveau 亞洲有補助的駐村與策展",
    "tier": "core",
    "url": "https://www.artificialnouveau.com/smalltools/grants/residencies-asia/",
    "region": "asia",
    "kind": "hub",
    "cadence": "mon",
    "note": "策展版：/curator-asia/",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website"
  },
  {
    "id": "picter",
    "checked": "2026-12-28",
    "name": "Picter 公開列表",
    "tier": "core",
    "url": "https://submit.picter.com/",
    "region": "global",
    "kind": "platform",
    "cadence": "thu",
    "note": "全收進 picter.js；有防機器人驗證，讀不到就跳過",
    "tags": [
      "photo",
      "curator",
      "residency",
      "photobook"
    ],
    "scanMethod": "website"
  },
  {
    "id": "phmuseum",
    "checked": "2026-12-24",
    "name": "PhMuseum 徵件",
    "tier": "core",
    "url": "https://phmuseum.com/awards?af=open&v=l&cp=0",
    "region": "global",
    "kind": "platform",
    "cadence": "thu",
    "tags": [
      "photo",
      "curator",
      "residency",
      "photobook"
    ],
    "scanMethod": "website",
    "note": "攝影專門平台，歐洲攝影節多",
    "defaultCategory": "photo"
  },
  {
    "id": "callforcurators",
    "checked": "2026-12-28",
    "name": "Call For Curators",
    "tier": "rotate",
    "url": "https://callforcurators.com/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "策展",
    "tags": [
      "curator",
      "photo",
      "photocur"
    ],
    "scanMethod": "website",
    "defaultCategory": "curator"
  },
  {
    "id": "ikt",
    "checked": "2026-12-28",
    "name": "IKT Curators' Corner",
    "tier": "rotate",
    "url": "https://www.iktsite.org/news/category/OPEN+CALL",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "策展",
    "tags": [
      "curator",
      "photo"
    ],
    "scanMethod": "website",
    "defaultCategory": "curator"
  },
  {
    "id": "eflux",
    "name": "e-flux announcements",
    "tier": "rotate",
    "url": "https://www.e-flux.com/announcements/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "機構大型徵件與研究獎助",
    "tags": [
      "curator",
      "photo",
      "residency",
      "photobook"
    ],
    "scanMethod": "website"
  },
  {
    "id": "transartists",
    "checked": "2026-12-28",
    "name": "TransArtists / Res Artis",
    "tier": "rotate",
    "url": "https://www.transartists.org/en/call-artists",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "未審核的公告板，自費與付費展很多",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website"
  },
  {
    "id": "otm",
    "name": "On the Move 截止日列表",
    "tier": "rotate",
    "url": "https://on-the-move.org/news/deadlines",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "note": "依截止日排的跨國機會",
    "checked": "2026-12-25"
  },
  {
    "id": "nl-fund",
    "checked": "2026-12-28",
    "name": "Mondriaan Fonds｜官方補助與駐村",
    "tier": "rotate",
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/",
    "region": "eu",
    "kind": "fund",
    "cadence": "mon",
    "note": "獨立監測 Mondriaan Fund 官方 grants 入口；包含藝術家、策展研究與駐村補助。每項資格仍需檢查是否要求荷蘭專業領域連結。",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "country": "NL"
  },
  {
    "id": "eu-fund",
    "name": "歐盟 Culture Moves Europe",
    "tier": "rotate",
    "url": "https://culture.ec.europa.eu/culture-moves-europe/call-for-individual-mobility",
    "region": "eu",
    "kind": "fund",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "note": "個人移動補助，要住在歐盟參與國"
  },
  {
    "id": "user",
    "name": "使用者提供（截圖、連結）",
    "tier": "core",
    "url": "",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "readable": false,
    "note": "使用者轉來的資訊，收錄前一樣回官網核對",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "manual",
    "country": "TW"
  },
  {
    "id": "tfam",
    "checked": "2026-12-28",
    "name": "臺北市立美術館｜徵件與策展",
    "tier": "core",
    "url": "https://www.tfam.museum/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "留意年度個展、策展支持及明確接受攝影的展覽徵件",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "kmfa",
    "checked": "2026-12-24",
    "name": "高雄市立美術館｜徵件與駐館",
    "tier": "core",
    "url": "https://www.kmfa.gov.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "只收攝影創作、攝影展覽或策展相關公告",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "ntmofa",
    "checked": "2026-12-28",
    "name": "國立臺灣美術館｜徵件與補助",
    "tier": "core",
    "url": "https://www.ntmofa.gov.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "只收攝影、影像攝影研究或攝影策展相關機會",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "tcam",
    "checked": "2026-12-28",
    "name": "臺中市立美術館｜徵件與策展支持",
    "tier": "core",
    "url": "https://www.tcam.museum/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "展覽與策展提案須確認攝影媒材／策展資格可申請",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "ntcam",
    "checked": "2026-12-24",
    "name": "新北市美術館｜徵件",
    "tier": "core",
    "url": "https://ntcart.museum/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "只收明確接受攝影創作或攝影策展的徵件",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "kdmofa",
    "checked": "2026-12-21",
    "name": "關渡美術館｜駐村與策展",
    "tier": "core",
    "url": "https://kdmofa.tnua.edu.tw/en/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影創作、攝影研究及策展交換計畫",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "air-taipei",
    "checked": "2026-12-24",
    "name": "臺北藝術進駐 AIR Taipei",
    "tier": "core",
    "url": "https://air-artistvillage.org.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "確認當屆攝影創作者及策展人申請資格",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "air-tainan",
    "checked": "2026-12-28",
    "name": "臺南藝術進駐",
    "tier": "core",
    "url": "https://air-culture.tainan.gov.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "總爺、蕭壠等計畫；確認攝影／影像創作者可申請",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "pier2",
    "checked": "2026-12-24",
    "name": "駁二藝術家進駐 PAIR",
    "tier": "core",
    "url": "https://pier2.org/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "只收攝影創作、攝影出版或攝影策展可申請的駐村計畫",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "clab-opencall",
    "checked": "2026-12-28",
    "name": "C-LAB 徵件系統",
    "tier": "core",
    "url": "https://open-call.clab.org.tw/",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "只收明確以攝影、鏡頭媒材或攝影策展為申請內容的計畫；排除聲音、純科技／裝置類徵件",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "official",
    "country": "TW"
  },
  {
    "id": "shortlisted-photo",
    "checked": "2026-12-28",
    "name": "Shortlisted｜Photography Open Calls",
    "tier": "rotate",
    "url": "https://shortlisted.art/open-calls/for-photography/",
    "region": "global",
    "kind": "hub",
    "cadence": "thu",
    "note": "攝影專區；只把明確接受攝影或策展的項目送入候選匣，最後回主辦方官網查證",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "residency",
      "photocur"
    ],
    "scanMethod": "directory",
    "defaultCategory": "photo"
  },
  {
    "id": "artconnect-photo",
    "checked": "2026-12-28",
    "name": "ArtConnect｜Opportunities for Photographers",
    "tier": "rotate",
    "url": "https://www.artconnect.com/opportunities/photographers",
    "region": "global",
    "kind": "hub",
    "cadence": "thu",
    "note": "攝影機會分類；過濾一般媒材徵件與非攝影補助，回官方查證",
    "tags": [
      "photo",
      "photobook",
      "residency"
    ],
    "scanMethod": "directory",
    "defaultCategory": "photo"
  },
  {
    "id": "callopen-photo",
    "checked": "2026-12-24",
    "name": "CallOpen｜Photography Opportunities",
    "tier": "rotate",
    "url": "https://callopen.art/open-calls/medium/photography",
    "region": "global",
    "kind": "hub",
    "cadence": "thu",
    "note": "攝影分類與駐村分類；檢查國籍、費用、是否提供住宿／津貼",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "directory",
    "defaultCategory": "photo"
  },
  {
    "id": "opportuning-photo",
    "checked": "2026-12-24",
    "name": "Opportuning｜Photography Opportunities",
    "tier": "rotate",
    "url": "https://opportuning.art/opportunities/photography",
    "region": "global",
    "kind": "hub",
    "cadence": "thu",
    "note": "每日更新的攝影機會索引；只作線索來源，排除不適合的收費比賽並回官網核對",
    "tags": [
      "photo",
      "photobook",
      "residency"
    ],
    "scanMethod": "directory",
    "defaultCategory": "photo"
  },
  {
    "id": "artrabbit",
    "name": "ArtRabbit｜Artist Opportunities",
    "tier": "scan",
    "url": "https://www.artrabbit.com/artist-opportunities",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "只篩攝影、攝影書、攝影展覽及策展人機會，不收一般跨媒材徵件",
    "tags": [
      "photo",
      "curator",
      "photobook"
    ],
    "scanMethod": "directory"
  },
  {
    "id": "photo2359",
    "name": "Photo2359｜Photography Opportunities",
    "tier": "scan",
    "url": "https://www.photo2359.com/photography-open-calls",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "攝影專門機會索引；核對組織方公告與最新截止日",
    "tags": [
      "photo",
      "photobook",
      "residency"
    ],
    "scanMethod": "directory",
    "defaultCategory": "photo"
  },
  {
    "id": "callforcurators-photo",
    "name": "Call for Curators｜Photography",
    "tier": "scan",
    "url": "https://callforcurators.com/call/type/photography/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "note": "攝影策展、攝影機構職缺及攝影策展計畫；排除一般美術策展職缺",
    "tags": [
      "curator",
      "photocur"
    ],
    "scanMethod": "directory",
    "defaultCategory": "curator"
  },
  {
    "id": "kgplus-official",
    "checked": "2026-12-28",
    "name": "KG+｜京都國際攝影節衛星展",
    "tier": "rotate",
    "url": "https://kgplus.kyotographie.jp/en/",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影師及策展人徵件、KG+SELECT；留意場地與參展成本",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "JP"
  },
  {
    "id": "sipf",
    "checked": "2026-12-24",
    "name": "Singapore International Photography Festival",
    "tier": "rotate",
    "url": "https://sipf.sg/",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影作品集、攝影書與策展相關徵件",
    "tags": [
      "photo",
      "photobook",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "SG"
  },
  {
    "id": "angkor-photo",
    "checked": "2026-12-24",
    "name": "Angkor Photo Festival & Workshops",
    "tier": "rotate",
    "url": "https://angkor-photo.com/",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影節暫停；工作坊由各國校友會選人，沒有台灣，可寫信詢問",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "KH"
  },
  {
    "id": "photokathmandu",
    "checked": "2026-12-24",
    "name": "Photo Kathmandu",
    "tier": "scan",
    "url": "https://photoktm.com/",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "目前沒有徵件",
    "tags": [
      "photo",
      "photobook",
      "curator",
      "residency",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo"
  },
  {
    "id": "phodar",
    "checked": "2026-12-24",
    "name": "Phodar International Photography Festival",
    "tier": "rotate",
    "url": "https://phodar.net/en",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "兩年一屆，不限國籍；截止日常延長",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo"
  },
  {
    "id": "objectifs",
    "checked": "2026-12-24",
    "name": "Objectifs｜Centre for Photography and Film",
    "tier": "scan",
    "url": "https://www.objectifs.com.sg/",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "策展徵件限新加坡，紀錄攝影徵件限東南亞；台灣只看駐村",
    "tags": [
      "photo",
      "photobook",
      "curator",
      "residency",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "SG"
  },
  {
    "id": "hk-photobook",
    "checked": "2026-12-24",
    "name": "Hong Kong Photobook Festival",
    "tier": "rotate",
    "url": "https://hkphotobookfest.org/",
    "region": "asia",
    "kind": "book",
    "cadence": "mon",
    "note": "Dummy Award、Photozine Award、每年 5 月書市集招攤",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "defaultCategory": "photobook"
  },
  {
    "id": "photobookmuseum",
    "name": "The PhotoBookMuseum｜Dummy Award",
    "tier": "rotate",
    "url": "https://dummyaward.org/",
    "region": "eu",
    "kind": "book",
    "cadence": "mon",
    "note": "年度 Dummy Award；確認報名費、寄送期限及實體樣書抵達日",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "defaultCategory": "photobook",
    "checked": "2026-12-25"
  },
  {
    "id": "mack-books",
    "name": "MACK Books｜攝影書提案投稿",
    "tier": "rotate",
    "url": "https://mackbooks.eu/pages/submissions",
    "region": "eu",
    "kind": "book",
    "cadence": "mon",
    "note": "出版社分期開放攝影書提案窗口；每個窗口媒材與資格不同，需核對當期徵件。",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "defaultCategory": "photobook",
    "country": "GB"
  },
  {
    "id": "aperture-books",
    "name": "Aperture｜攝影與攝影書徵件總表",
    "tier": "rotate",
    "url": "https://aperture.org/calls-for-entry/",
    "region": "global",
    "kind": "book",
    "cadence": "mon",
    "note": "Aperture 所有徵件，含 Portfolio Prize 與 Paris Photo–Aperture 攝影書獎",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "defaultCategory": "photobook",
    "checked": "2026-12-25",
    "country": "US"
  },
  {
    "id": "three-shadows",
    "name": "集美・阿爾勒（三影堂）",
    "tier": "rotate",
    "url": "https://www.threeshadows.cn/jimei-arles/",
    "region": "asia",
    "kind": "book",
    "cadence": "mon",
    "note": "集美・阿爾勒攝影書獎、紙上空間與攝影展覽徵件",
    "tags": [
      "photo",
      "photobook",
      "curator"
    ],
    "scanMethod": "official",
    "checked": "2026-12-25",
    "country": "CN"
  },
  {
    "id": "rencontres-arles",
    "name": "Les Rencontres d’Arles",
    "tier": "rotate",
    "url": "https://www.rencontres-arles.com/en/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影節展覽、策展研究獎助、Discovery Award、LUMA Dummy Book Award",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "FR"
  },
  {
    "id": "foam",
    "checked": "2026-12-28",
    "name": "Foam Photography Museum",
    "tier": "rotate",
    "url": "https://www.foam.org/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "note": "Foam Talent、攝影師公開徵件與攝影展覽機會",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "country": "NL"
  },
  {
    "id": "lensculture",
    "name": "LensCulture｜Photography Awards",
    "tier": "scan",
    "url": "https://www.lensculture.com/photo-competitions",
    "region": "global",
    "kind": "platform",
    "cadence": "mon",
    "note": "僅追蹤有明確展覽／出版／獎助價值的攝影機會；評估報名費與實際回報",
    "tags": [
      "photo"
    ],
    "scanMethod": "platform",
    "defaultCategory": "photo"
  },
  {
    "id": "boooooom-photo",
    "name": "Booooooom｜Photography Open Calls",
    "tier": "scan",
    "url": "https://www.booooooom.com/open-calls/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "website",
    "note": "有獨立 Photo Opportunities 區；彙整內容仍需回主辦方官網查證。"
  },
  {
    "id": "monographica-photo",
    "name": "Monographica｜Photography Open Calls",
    "tier": "scan",
    "url": "https://opencalls.monographica.com/photography/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "photobook"
    ],
    "defaultCategory": "photo",
    "scanMethod": "website",
    "note": "攝影競賽、展覽、作品集徵件與評論機會；逐筆檢查費用及主辦方。"
  },
  {
    "id": "opencalls-ai-photo",
    "name": "OpenCalls.ai｜Photography",
    "tier": "scan",
    "url": "https://opencalls.ai/photography",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency",
      "photobook"
    ],
    "defaultCategory": "photo",
    "scanMethod": "website",
    "note": "以攝影為主的機會索引；駐村須確認是否明確接受攝影創作者。"
  },
  {
    "id": "ipfa",
    "name": "International Photography Festivals Association｜IPFA Award",
    "tier": "rotate",
    "url": "https://www.photographyfestivalsassociation.com/ipfa-award-2026",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "note": "攝影節策展人選片與攝影師媒合獎項；逐屆更新官方徵件頁。"
  },
  {
    "id": "fotofestiwal",
    "name": "Fotofestiwal Łódź｜Open Program",
    "tier": "rotate",
    "url": "https://fotofestiwal.com/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "defaultCategory": "photo",
    "note": "國際攝影節及 Open Program；官方徵件以當屆頁面為準。",
    "country": "PL"
  },
  {
    "id": "rps-competitions",
    "name": "Royal Photographic Society｜攝影機會與競賽",
    "tier": "scan",
    "url": "https://rps.org/opportunities",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo"
    ],
    "defaultCategory": "photo",
    "scanMethod": "official",
    "note": "RPS 官方攝影徵件與競賽入口。",
    "country": "GB"
  },
  {
    "id": "lenscratch",
    "name": "Lenscratch｜Photography Calls & Opportunities",
    "tier": "scan",
    "url": "https://lenscratch.com/",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "photobook"
    ],
    "defaultCategory": "photo",
    "scanMethod": "website",
    "note": "攝影專門媒體，追蹤公開徵件、攝影師專題與出版機會。"
  },
  {
    "id": "light-work-air",
    "name": "Light Work｜Photography Artist-in-Residence",
    "tier": "rotate",
    "url": "https://www.lightwork.org/air/",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency"
    ],
    "defaultCategory": "residency",
    "scanMethod": "official",
    "note": "國際攝影與 image-based media 駐村；官方說明接受各國申請。申請時仍在學者可能不符合資格，請逐屆核對學生身分與申請窗口。",
    "country": "US"
  },
  {
    "id": "photoireland-opportunities",
    "name": "PhotoIreland｜Current Opportunities",
    "tier": "rotate",
    "url": "https://photoireland.org/opportunities/for-individuals/",
    "region": "eu",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "website",
    "note": "攝影機構整理攝影師、策展人、出版與展覽相關機會；每項需回主辦方核實。",
    "checked": "2026-12-25",
    "country": "IE"
  },
  {
    "id": "indian-photo-festival",
    "checked": "2026-12-24",
    "name": "Indian Photo Festival｜Open Call",
    "tier": "rotate",
    "url": "https://www.indianphotofest.com/opencall",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "note": "每年 8 月底截止，免費，不限國籍",
    "country": "IN"
  },
  {
    "id": "photolucida-critical-mass",
    "name": "Photolucida｜Critical Mass",
    "tier": "scan",
    "url": "https://www.photolucida.org/critical-mass/",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo"
    ],
    "defaultCategory": "photo",
    "scanMethod": "official",
    "note": "國際攝影作品集評選與專業網絡計畫；年度窗口、費用與入選後費用需核對。"
  },
  {
    "id": "athens-street-photo",
    "name": "Athens Street Photography Festival｜Competition",
    "tier": "scan",
    "url": "https://www.aspf.gr/competition/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo"
    ],
    "defaultCategory": "photo",
    "scanMethod": "official",
    "note": "街頭攝影競賽及入選展覽，提供官方規則與日期。"
  },
  {
    "id": "athens-photo-festival",
    "name": "Athens Photo Festival｜Open Calls / Book Programme",
    "tier": "rotate",
    "url": "https://www.hcp.gr/en/home/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "photobook",
      "residency",
      "curator",
      "photocur"
    ],
    "scanMethod": "website",
    "note": "攝影節官方入口，包含展覽、攝影書計畫、青年攝影師平台與駐村資訊；需逐項查核。",
    "country": "GR"
  },
  {
    "id": "photo-museum-ireland",
    "name": "Photo Museum Ireland｜攝影徵件與攝影書發展",
    "tier": "scan",
    "url": "https://photomuseumireland.ie/irish-photo-network-2026/",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "note": "攝影獎、攝影補助與 Photo Book Development Award；注意部分機會有愛爾蘭居住／國籍限制。",
    "country": "IE"
  },
  {
    "id": "stroom-fund",
    "name": "Stroom Den Haag｜Financial Support",
    "tier": "rotate",
    "url": "https://stroom.nl/en/stroom-for-artists/financial-support",
    "region": "eu",
    "kind": "fund",
    "cadence": "mon",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "note": "獨立監測 Stroom 官方藝術家補助；部分方案要求居住或工作於海牙，並可能排除在學者。"
  },
  {
    "id": "ncaf-results",
    "checked": "2026-12-28",
    "name": "國藝會 補助結果名單",
    "tier": "core",
    "url": "https://www.ncafroc.org.tw/news.html?categoryId=002",
    "region": "tw",
    "kind": "fund",
    "cadence": "mon",
    "note": "反查台灣創作者拿補助去了哪些駐村與展覽，再回主辦方官網找下一次徵件；只記機構，不記個人",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "manual",
    "country": "TW"
  },
  {
    "id": "ntpc-forward",
    "checked": "2026-12-24",
    "name": "新北市文化局 轉知訊息",
    "tier": "core",
    "url": "https://www.culture.ntpc.gov.tw/xceventsnews?xsmsid=0G295700334178642420&qcat=0G295700339806157906",
    "region": "tw",
    "kind": "hub",
    "cadence": "thu",
    "note": "其他縣市與美術館請它代貼的徵件，每週都有新的；夾雜一般政令宣導",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "repost": true,
    "country": "TW"
  },
  {
    "id": "ntua-finearts",
    "checked": "2026-12-24",
    "name": "臺藝大美術系 競賽徵件",
    "tier": "core",
    "url": "https://arts.ntua.edu.tw/web/news/news.jsp?dm_id=DM1667470396967&lang=tw",
    "region": "tw",
    "kind": "hub",
    "cadence": "thu",
    "note": "轉貼各地徵件最齊；學生比賽、縣市美展、油畫水彩比賽不收",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "repost": true,
    "country": "TW"
  },
  {
    "id": "tnua-finearts",
    "checked": "2026-12-24",
    "name": "北藝大美術學院 校外資訊",
    "tier": "core",
    "url": "https://finearts.tnua.edu.tw/category/%e6%a0%a1%e5%a4%96%e8%b3%87%e8%a8%8a/",
    "region": "tw",
    "kind": "hub",
    "cadence": "thu",
    "note": "轉貼駐館、燈節徵選與美學獎；學生比賽不收",
    "tags": [
      "photo",
      "curator",
      "residency"
    ],
    "scanMethod": "website",
    "repost": true,
    "country": "TW"
  },
  {
    "id": "deck-sg",
    "name": "DECK Photography Art Centre",
    "tier": "core",
    "region": "asia",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo",
      "residency",
      "photobook",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "url": "https://deck.sg/whatson/?type=open-call",
    "note": "攝影與影像駐村，核對海外藝術家住宿、旅費、製作與日支費上限、年資和捐贈條款。",
    "checked": "2026-12-26",
    "defaultCategory": "photo",
    "watchUrl": "https://deck.sg/artist-in-residence-a-i-r/",
    "country": "SG",
    "added": "2026-12-26"
  },
  {
    "id": "rps-japan",
    "name": "Reminders Photography Stronghold",
    "tier": "core",
    "region": "asia",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "residency",
      "photocur"
    ],
    "scanMethod": "official",
    "url": "https://reminders-project.org/en/",
    "note": "RPS Grant 東京或京都攝影展覽補助，每年分輪核對。另有自費京都駐村。",
    "checked": "2026-12-26",
    "defaultCategory": "photo",
    "watchUrl": "https://reminders-project.org/en/grants/",
    "country": "JP",
    "added": "2026-12-26"
  },
  {
    "id": "lightbox-tw",
    "name": "Lightbox 攝影圖書室",
    "tier": "core",
    "region": "tw",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "url": "https://www.lightboxlib.org/newsroom",
    "note": "追蹤 New Wave、台灣國際攝影節與攝影出版。New Wave 每兩年一屆。2026 屆可投進行中的系列，要求 15 至 25 張，另有展歷與獲獎限制。下一屆日期等正式公告。",
    "checked": "2026-12-26",
    "watchUrl": "https://www.lightboxlib.org/new-wave",
    "country": "TW",
    "added": "2026-12-26"
  },
  {
    "id": "jipfest",
    "name": "Jakarta International Photo Festival",
    "tier": "core",
    "region": "asia",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "url": "https://jipfest.com/categories/updates/",
    "note": "雅加達攝影節，收系列、影像裝置及檔案研究的年度展覽徵件。分開查展期和申請截止日。",
    "checked": "2026-12-26",
    "defaultCategory": "photo",
    "country": "ID",
    "added": "2026-12-26"
  },
  {
    "id": "picto-foundation",
    "name": "PICTO Foundation",
    "tier": "scan",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "url": "https://www.pictofoundation.fr/en/category/uncategorized/",
    "note": "追蹤實驗影像與製作型駐村，確認提名、展出與技術條件。",
    "checked": "2026-12-26",
    "defaultCategory": "photo",
    "country": "FR",
    "added": "2026-12-26"
  },
  {
    "id": "bipf-busan",
    "name": "Busan International Photo Festival",
    "tier": "rotate",
    "region": "asia",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "url": "https://www.bipf.kr/",
    "note": "追蹤釜山國際攝影節的國際公開徵件。2026 曾向各國攝影師徵件，年度網址可能改版。用「국제 오픈콜」「사진가」「공모」搜尋，分開比對國際徵件與其他參展方案。",
    "checked": "2026-12-26",
    "defaultCategory": "photo",
    "country": "KR",
    "added": "2026-12-26"
  },
  {
    "id": "photo-one-taipei",
    "name": "Photo ONE Taipei",
    "tier": "rotate",
    "region": "tw",
    "kind": "org",
    "cadence": "thu",
    "tags": [
      "photo",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "official",
    "url": "https://www.photoonetaipei.com/",
    "note": "看作品集評論、攝影書市集與專業交流。分清個人可報名的作品集評論、出版社攤位和畫廊參展。首頁的博覽會檔期不等於徵件時間。",
    "checked": "2026-12-26",
    "country": "TW",
    "added": "2026-12-26"
  },
  {
    "id": "magnum-foundation",
    "name": "Magnum Foundation",
    "tier": "scan",
    "region": "global",
    "kind": "fund",
    "cadence": "mon",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "url": "https://www.magnumfoundation.org/news",
    "note": "追蹤紀實攝影、檔案研究和創作獎助。優先檢查 Photography Expanded、Counter Histories 的當屆主題與地區。部分計畫限定特定城市、區域或校友。",
    "checked": "2026-12-26",
    "country": "US",
    "added": "2026-12-26"
  },
  {
    "id": "aca-calls",
    "name": "Artist Communities Alliance",
    "tier": "scan",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency",
      "photobook",
      "curator"
    ],
    "scanMethod": "directory",
    "url": "https://artistcommunities.org/directory/open-calls",
    "note": "按截止日期反查駐村機構。先看有截止日、能支持攝影創作且提供津貼或住宿的項目。自費課程先排除，開放地區及收費回主辦單位確認。",
    "checked": "2026-12-26",
    "added": "2026-12-26"
  },
  {
    "id": "chancehub-photo",
    "name": "ChanceHub",
    "tier": "scan",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "api",
    "url": "https://chancehub.ai/api/opportunities?locale=en&limit=50",
    "note": "公開 API 依類型與標題找攝影、駐村與策展。資料不齊時回主辦方查核。",
    "checked": "2026-12-26",
    "home": "https://chancehub.ai/photography-opportunities/",
    "added": "2026-12-26"
  },
  {
    "id": "opencall-list",
    "name": "The Open Call List",
    "tier": "scan",
    "region": "global",
    "kind": "hub",
    "cadence": "mon",
    "tags": [
      "photo",
      "residency",
      "photobook"
    ],
    "scanMethod": "rss",
    "url": "https://theopencall.substack.com/feed",
    "note": "公開 RSS 預覽與電子報。完整版由讀者自行訂閱，匯入已取得的信件可拆出多個主辦方。",
    "checked": "2026-12-26",
    "home": "https://theopencall.substack.com/",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "cpb-photo",
    "name": "Chennai Photo Biennale 印度清奈攝影雙年展",
    "tier": "rotate",
    "url": "https://opencall.chennaiphotobiennale.com/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo",
      "residency"
    ],
    "note": "逐案核對國際系列徵展與限印度居住的駐村。",
    "checked": "2026-12-26",
    "cadence": "mon",
    "scanMethod": "official",
    "defaultCategory": "residency",
    "monitorPage": true,
    "country": "IN",
    "added": "2026-12-26"
  },
  {
    "id": "faacii-india",
    "name": "FAACII 印度藝術家駐村",
    "tier": "rotate",
    "url": "https://www.faacii.org/residency-application",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo",
      "residency"
    ],
    "note": "2026 首屆接受國際攝影師，提供旅費與住宿。下屆需等公告。",
    "checked": "2026-12-26",
    "cadence": "mon",
    "scanMethod": "official",
    "defaultCategory": "residency",
    "monitorPage": true,
    "country": "IN",
    "added": "2026-12-26"
  },
  {
    "id": "ephemere-tokyo",
    "name": "Ephemere 東京攝影書出版獎助",
    "tier": "rotate",
    "url": "https://www.ephemere.tokyo/grants",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "note": "追蹤出版、樣書寄達及退件條件。",
    "checked": "2026-12-26",
    "cadence": "mon",
    "scanMethod": "official",
    "defaultCategory": "photobook",
    "monitorPage": true,
    "country": "JP",
    "added": "2026-12-26"
  },
  {
    "id": "catchlight-global",
    "name": "CatchLight Global",
    "tier": "scan",
    "url": "https://catchlight.io/catchlight-global/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "note": "免費國際影像敘事徵件，官網預告 2027 將再開放。",
    "checked": "2026-12-26",
    "cadence": "mon",
    "scanMethod": "official",
    "defaultCategory": "photo",
    "monitorPage": true,
    "country": "US",
    "added": "2026-12-26"
  },
  {
    "id": "photoland-directory",
    "name": "Photoland Directory",
    "tier": "dir",
    "url": "https://photoland.directory/",
    "region": "global",
    "kind": "hub",
    "tags": [
      "photo",
      "photobook",
      "residency",
      "curator",
      "photocur"
    ],
    "note": "以機構反查整理攝影獎助、出版及駐村網站。名錄連結不直接視為徵件。",
    "checked": "2026-12-26",
    "cadence": "mon",
    "scanMethod": "manual",
    "defaultCategory": "curator",
    "readable": false,
    "network": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-arcus",
    "name": "ARCUS Project",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.arcus-project.com/en/open-call/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "研究型駐村與年度藝術家計畫",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-tokas",
    "name": "Tokyo Arts and Space",
    "country": "JP",
    "tier": "rotate",
    "url": "https://tokyoartsandspace.jp/en/application/index.html",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "國際創作者、策展與研究駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-aiav",
    "name": "Akiyoshidai International Art Village",
    "country": "JP",
    "tier": "rotate",
    "url": "https://aiav.jp/en/programs/air/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "秋吉台國際藝術村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-kyotoart",
    "name": "Kyoto Art Center",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.kac.or.jp/en/news/20260615/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "京都藝術中心駐村與交流",
    "added": "2026-12-26"
  },
  {
    "id": "n-kaman",
    "name": "Koganecho Area Management Center",
    "country": "JP",
    "tier": "rotate",
    "url": "https://koganecho.net/air",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "橫濱藝術進駐",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-sapporo",
    "name": "Sapporo Tenjinyama Art Studio",
    "country": "JP",
    "tier": "rotate",
    "url": "https://tenjinyamastudio.jp/restarttoacceptoverseasapplications.html?lang=en",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "札幌天神山海外進駐",
    "added": "2026-12-26"
  },
  {
    "id": "n-kyotographie",
    "name": "KYOTOGRAPHIE",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.kyotographie.jp/portfolio-review/2027/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "京都國際攝影節作品集審閱",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-t3",
    "name": "T3 PHOTO FESTIVAL TOKYO",
    "country": "JP",
    "tier": "rotate",
    "url": "https://t3photo.tokyo/eventnews",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "東京攝影節活動與出版",
    "added": "2026-12-26"
  },
  {
    "id": "n-benrido",
    "name": "Benrido Hariban Award",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.benrido.co.jp/haribanaward/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "珂羅版攝影獎與製作",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-mmca",
    "name": "MMCA Residency",
    "country": "KR",
    "tier": "rotate",
    "url": "https://www.mmca.go.kr/eng/artStudio/artStudioPolicies.do",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "韓國國立現代美術館駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-sema",
    "name": "Seoul Museum of Art",
    "country": "KR",
    "tier": "rotate",
    "url": "https://sema.seoul.go.kr/en/support/nanji_residency/info",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "首爾南旨駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-acc",
    "name": "Asia Culture Center",
    "country": "KR",
    "tier": "rotate",
    "url": "https://www.acc.go.kr/en/contents.do?PID=080601",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "亞洲文化殿堂創作者計畫",
    "added": "2026-12-26"
  },
  {
    "id": "n-amado",
    "name": "Amado Art Space",
    "country": "KR",
    "tier": "rotate",
    "url": "https://amadoart.org/awards/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "韓國攝影獎與歷屆檔案",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-para",
    "name": "Para Site",
    "country": "HK",
    "tier": "rotate",
    "url": "https://www.para-site.art/residencies/open-call-international-residency-programme-para-site-and-hangar-lisbon-in-partnership-with-triangle-network/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "香港藝術交流駐村",
    "added": "2026-12-26"
  },
  {
    "id": "n-hki",
    "name": "Hong Kong International Photo Festival",
    "country": "HK",
    "tier": "rotate",
    "url": "https://hkipf.org.hk/programme/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "香港攝影節節目與策展",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-frees",
    "checked": "2026-12-28",
    "name": "鳳甲美術館",
    "country": "TW",
    "tier": "rotate",
    "url": "https://hong-gah.org.tw/",
    "region": "tw",
    "kind": "org",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "台灣影像藝術與展覽",
    "added": "2026-12-26"
  },
  {
    "id": "n-vt",
    "checked": "2026-12-28",
    "name": "竹圍工作室",
    "country": "TW",
    "tier": "rotate",
    "url": "https://bambooculture.com/taxonomy/term/64.html",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "竹圍國際交流與駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-treasure",
    "checked": "2026-12-28",
    "name": "台北寶藏巖國際藝術村",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.artistvillage.org/search.php?q=%E5%BE%B5%E4%BB%B6",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "台北藝術村徵件公告",
    "added": "2026-12-26"
  },
  {
    "id": "n-cemeti",
    "name": "Cemeti Institute for Art and Society",
    "country": "ID",
    "tier": "rotate",
    "url": "https://cemeti.art/residency/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "日惹研究與藝術交換",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-wma",
    "name": "WMA",
    "country": "HK",
    "tier": "rotate",
    "url": "https://wma.hk/news/wma-open-announces-finalists-and-winners-for-opportunity-cycle/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "香港攝影獎與委託計畫",
    "added": "2026-12-26"
  },
  {
    "id": "n-hanoi",
    "name": "Hanoi Grapevine",
    "country": "VN",
    "tier": "rotate",
    "url": "https://hanoigrapevine.com/tag/open-call/",
    "region": "asia",
    "kind": "hub",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "越南跨機構徵件彙整",
    "added": "2026-12-26"
  },
  {
    "id": "n-rimbun",
    "name": "Rimbun Dahan",
    "country": "MY",
    "tier": "rotate",
    "url": "https://rimbundahan.org/arts/residencies/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "馬來西亞藝術駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-sharjah",
    "name": "Sharjah Art Foundation",
    "country": "AE",
    "tier": "rotate",
    "url": "https://www.sharjahart.org/en/studio-residency-programmes/overview",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "沙迦工作室與進駐",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-ntuccasing",
    "name": "NTU Centre for Contemporary Art Singapore",
    "country": "SG",
    "tier": "dir",
    "url": "https://ntu.ccasingapore.org/collaboration/sea-air/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "東南亞駐村交換",
    "added": "2026-12-26"
  },
  {
    "id": "n-bangladesh",
    "name": "Chobi Mela",
    "country": "BD",
    "tier": "rotate",
    "url": "https://chobimela.org/news/chobimela-fellowship/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "孟加拉攝影節研究與創作資助",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-photoink",
    "name": "India Foundation for the Arts",
    "country": "IN",
    "tier": "rotate",
    "url": "https://indiaifa.org/platform/whats-new.html",
    "region": "asia",
    "kind": "fund",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "印度藝術研究與製作資助",
    "added": "2026-12-26"
  },
  {
    "id": "n-space118",
    "name": "Space118",
    "country": "IN",
    "tier": "rotate",
    "url": "https://space118.com/about/initiatives/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "孟買藝術進駐與工作室",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-khoj",
    "name": "Khoj International Artists Association",
    "country": "IN",
    "tier": "rotate",
    "url": "https://khojstudios.org/opportunities/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "印度國際藝術計畫與駐村",
    "added": "2026-12-26"
  },
  {
    "id": "n-pc",
    "name": "photo.circle",
    "country": "NP",
    "tier": "rotate",
    "url": "https://photocircle.com.np/category/workshops/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "尼泊爾攝影工作坊",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-mop",
    "name": "Fotomoto Philippines",
    "country": "PH",
    "tier": "dir",
    "url": "https://fotomoto.ph/pages/editions",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "菲律賓攝影展覽歷屆名單",
    "added": "2026-12-26"
  },
  {
    "id": "n-sac",
    "name": "SAC Gallery",
    "country": "TH",
    "tier": "rotate",
    "url": "https://sac.gallery/residency/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "泰國藝術駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-solitude",
    "name": "Akademie Schloss Solitude",
    "country": "DE",
    "tier": "scan",
    "url": "https://www.akademie-solitude.de/en/fellowship/solitude-fellowship/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "跨領域創作與研究獎助",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-zku",
    "name": "ZK/U Berlin",
    "country": "DE",
    "tier": "scan",
    "url": "https://www.zku-berlin.org/open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "柏林城市研究駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-hangar",
    "name": "Hangar Lisbon",
    "country": "PT",
    "tier": "scan",
    "url": "https://hangar.com.pt/residencies/?lang=en",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "里斯本藝術家駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-janvan",
    "name": "Jan van Eyck Academie",
    "country": "NL",
    "tier": "scan",
    "url": "https://www.janvaneyck.nl/residency/apply",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photobook",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "荷蘭研究、印刷與出版駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-ateliers",
    "name": "De Ateliers",
    "country": "NL",
    "tier": "scan",
    "url": "https://de-ateliers.nl/en/apply/application-2027",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "荷蘭長期藝術培訓",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-delfina",
    "name": "Delfina Foundation",
    "country": "GB",
    "tier": "scan",
    "url": "https://www.delfinafoundation.com/open-calls/current/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "倫敦國際駐村及交換",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-skow",
    "name": "Skowhegan",
    "country": "US",
    "tier": "scan",
    "url": "https://skowheganart.org/school/",
    "region": "global",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "美國夏季藝術學校",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-futures",
    "name": "FUTURES Photography",
    "country": "EU",
    "tier": "scan",
    "url": "https://www.futures-photography.com/artistic-residency",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "歐洲攝影網絡與駐村",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-breda",
    "name": "BredaPhoto",
    "country": "NL",
    "tier": "dir",
    "url": "https://bredaphoto.nl/event/mpb-x-bredaphoto-photography-awards-2026/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "攝影節獎項與委託",
    "added": "2026-12-26"
  },
  {
    "id": "n-revelat",
    "name": "Revela’T",
    "country": "ES",
    "tier": "scan",
    "url": "https://revela-t.cat/en/open-call-2027/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "類比攝影與駐村徵件",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-belfast",
    "name": "Belfast Photo Festival",
    "country": "GB",
    "tier": "scan",
    "url": "https://www.belfastphotofestival.com/open-submission-2027",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "攝影節公開展覽",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-dergreif",
    "name": "Der Greif",
    "country": "DE",
    "tier": "scan",
    "url": "https://dergreif.org/open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "獨立攝影媒體與客座編輯徵件",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-cortona",
    "name": "Cortona On The Move",
    "country": "IT",
    "tier": "scan",
    "url": "https://www.cortonaonthemove.com/open-call/new-visions/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "紀實影像新視野",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-circulation",
    "name": "Circulation(s)",
    "country": "FR",
    "tier": "dir",
    "url": "https://www.festival-circulations.com/evenement/call-for-applications-2026/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "歐洲新銳攝影",
    "added": "2026-12-26"
  },
  {
    "id": "n-parisphoto",
    "name": "Paris Photo",
    "country": "FR",
    "tier": "scan",
    "url": "https://www.parisphoto.com/en-gb/program/Paris-Photo-Aperture-PhotoBook-Awards.html",
    "region": "eu",
    "kind": "book",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "巴黎攝影展與光圈攝影書獎",
    "defaultCategory": "photobook",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-fotohof",
    "name": "FOTOHOF",
    "country": "AT",
    "tier": "scan",
    "url": "https://fotohof.at/en/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "奧地利攝影展與出版",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-fotodoks",
    "name": "FOTODOKS",
    "country": "DE",
    "tier": "scan",
    "url": "https://fotodoks.de/fotodoks-open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "紀實攝影節",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-getxo",
    "name": "Getxophoto",
    "country": "ES",
    "tier": "scan",
    "url": "https://www.getxophoto.com/en/2027-edition/open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "西班牙公共空間影像計畫",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-unveil",
    "name": "Festival Images Vevey",
    "country": "CH",
    "tier": "scan",
    "url": "https://www.images.ch/en/grand-prix/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "影像製作與攝影書獎助",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-lands",
    "name": "Centre photographique d’Île-de-France",
    "country": "FR",
    "tier": "scan",
    "url": "https://www.cpif.net/fr/residences/appel-a-candidatures-2027",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "法國攝影中心駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-luma",
    "name": "LUMA Arles",
    "country": "FR",
    "tier": "dir",
    "url": "https://luma.org/en/arles/luma-medias/project/residency-program",
    "region": "eu",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "亞爾駐村訪談檔案",
    "added": "2026-12-26"
  },
  {
    "id": "n-hasselblad",
    "name": "Hasselblad Foundation",
    "country": "SE",
    "tier": "scan",
    "url": "https://www.hasselbladfoundation.org/en/stipend/",
    "region": "eu",
    "kind": "fund",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "攝影資助與研究",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-format",
    "name": "FORMAT Festival",
    "country": "GB",
    "tier": "scan",
    "url": "https://formatfestival.com/news/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "英國攝影節與作品集交流",
    "added": "2026-12-26"
  },
  {
    "id": "n-fotodoc",
    "name": "FOTODOK",
    "country": "NL",
    "tier": "dir",
    "url": "https://www.fotodok.org/en/open-call-lighthouse-2026-2027/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "紀實影像培訓與展覽",
    "added": "2026-12-26"
  },
  {
    "id": "n-worldpress",
    "name": "World Press Photo",
    "country": "NL",
    "tier": "scan",
    "url": "https://www.worldpressphoto.org/contest",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "世界新聞攝影獎",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-lucie",
    "name": "Lucie Foundation",
    "country": "US",
    "tier": "dir",
    "url": "https://www.luciefoundation.org/open-call-the-portrait-project-take-three/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "攝影基金會主題徵件",
    "added": "2026-12-26"
  },
  {
    "id": "n-wgrant",
    "name": "W. Eugene Smith Memorial Fund",
    "country": "US",
    "tier": "scan",
    "url": "https://www.smithfund.org/eugene-smith-grant",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "紀實攝影專題獎助",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-pulitzer",
    "name": "Pulitzer Center",
    "country": "US",
    "tier": "scan",
    "url": "https://pulitzercenter.org/opportunities-visual-storytelling",
    "region": "global",
    "kind": "fund",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "視覺敘事與報導資助",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-burn",
    "name": "Burn Magazine",
    "country": "US",
    "tier": "scan",
    "url": "https://www.burnmagazine.org/epf/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "新銳攝影師與雜誌發表",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-cph",
    "name": "Copenhagen Photo Festival",
    "country": "DK",
    "tier": "scan",
    "url": "https://copenhagenphotofestival.com/calls-for-entry/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "哥本哈根攝影節",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-filmphoto",
    "name": "Film Photo Award",
    "country": "US",
    "tier": "scan",
    "url": "https://www.filmphotoaward.com/home",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "底片創作計畫",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-daylight",
    "name": "Daylight Books",
    "country": "US",
    "tier": "dir",
    "url": "https://daylightbooks.org/pages/about",
    "region": "global",
    "kind": "book",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "攝影出版與編輯合作",
    "added": "2026-12-26"
  },
  {
    "id": "n-gost",
    "name": "GOST Books",
    "country": "GB",
    "tier": "scan",
    "url": "https://gostbooks.com/en-us/pages/submissions",
    "region": "eu",
    "kind": "book",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "英國攝影書出版提案",
    "defaultCategory": "photobook",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-loose",
    "name": "Loose Joints",
    "country": "GB",
    "tier": "dir",
    "url": "https://loosejoints.biz/pages/information",
    "region": "eu",
    "kind": "book",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "獨立影像出版",
    "added": "2026-12-26"
  },
  {
    "id": "n-kehr",
    "name": "Kehrer Verlag",
    "country": "DE",
    "tier": "dir",
    "url": "https://www.kehrerverlag.com/en/contact/",
    "region": "eu",
    "kind": "book",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "德國出版社與書籍提案",
    "added": "2026-12-26"
  },
  {
    "id": "n-fisheye",
    "name": "Fisheye Magazine",
    "country": "FR",
    "tier": "scan",
    "url": "https://fisheyemagazine.fr/type_concours/appel-a-candidature/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "法語攝影媒體徵件",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-fotofest",
    "name": "FotoFest",
    "country": "US",
    "tier": "scan",
    "url": "https://fotofest.org/portfolioreviews",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "休士頓作品集審閱",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-neworleans",
    "name": "PhotoNOLA",
    "country": "US",
    "tier": "scan",
    "url": "https://photonola.org/registration/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "紐奧良攝影交流",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-acac",
    "name": "Aomori Contemporary Art Centre",
    "country": "JP",
    "tier": "rotate",
    "url": "https://acac-aomori.jp/wp/aircat/aircaten/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "青森國際藝術中心駐村",
    "defaultCategory": "residency",
    "added": "2026-12-26"
  },
  {
    "id": "n-faam",
    "name": "Fukuoka Asian Art Museum",
    "country": "JP",
    "tier": "rotate",
    "url": "https://faam.city.fukuoka.lg.jp/en/residence/requirement/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "福岡亞洲美術館駐村",
    "defaultCategory": "residency",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-klpa",
    "name": "Kuala Lumpur International Photoawards",
    "country": "MY",
    "tier": "rotate",
    "url": "https://www.klphotoawards.com/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "吉隆坡肖像攝影獎",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-africa",
    "name": "Market Photo Workshop",
    "country": "ZA",
    "tier": "dir",
    "url": "https://marketphotoworkshop.co.za/photojournalism-documentary-photography-2/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "南非攝影教育與紀實計畫",
    "added": "2026-12-26"
  },
  {
    "id": "n-lphoto",
    "name": "LagosPhoto Festival",
    "country": "NG",
    "tier": "dir",
    "url": "https://www.lagosphotofestival.com/news/article/open-call-for-portfolios-lagosphoto-festival-2025-commissions.html",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "奈及利亞攝影節與歷屆徵集",
    "added": "2026-12-26"
  },
  {
    "id": "n-vivo",
    "name": "FIFV Valparaíso",
    "country": "CL",
    "tier": "scan",
    "url": "https://fifv.cl/2026/convocatorias/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "智利攝影節及駐村",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-monte",
    "name": "Centro de Fotografía de Montevideo",
    "country": "UY",
    "tier": "scan",
    "url": "https://cdf.montevideo.gub.uy/convocatorias",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo",
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "烏拉圭攝影出版徵件",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-pair",
    "name": "Photo Australia",
    "country": "AU",
    "tier": "dir",
    "url": "https://photo.org.au/channel/open-call-2026/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "manual",
    "cadence": "mon",
    "note": "澳洲國際攝影節",
    "added": "2026-12-26"
  },
  {
    "id": "n-sydney",
    "name": "Head On Photo Festival",
    "country": "AU",
    "tier": "scan",
    "url": "https://headon.org.au/submissions/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "雪梨攝影展及獎項",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "n-nz",
    "name": "Auckland Festival of Photography",
    "country": "NZ",
    "tier": "scan",
    "url": "https://www.photographyfestival.org.nz/photo-blog/submission.cfm",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "奧克蘭攝影節",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-vanc",
    "name": "Capture Photography Festival",
    "country": "CA",
    "tier": "scan",
    "url": "https://capturephotofest.com/submissions/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "溫哥華攝影節",
    "defaultCategory": "photo",
    "monitorPage": true,
    "added": "2026-12-26"
  },
  {
    "id": "n-sgphoto",
    "name": "Singapore Art Museum",
    "country": "SG",
    "tier": "rotate",
    "url": "https://www.singaporeartmuseum.sg/Residencies/About",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "新加坡美術館駐村",
    "added": "2026-12-26"
  },
  {
    "id": "n-ac",
    "checked": "2026-12-28",
    "name": "亞洲文化協會",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.asianculturalcouncil.org/grant-opportunities",
    "region": "tw",
    "kind": "fund",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "亞洲文化交流獎助",
    "added": "2026-12-26"
  },
  {
    "id": "n-gal",
    "name": "Photoworks",
    "country": "GB",
    "tier": "scan",
    "url": "https://photoworks.org.uk/opportunities/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "英國攝影委託與出版",
    "added": "2026-12-26"
  },
  {
    "id": "n-photoesp",
    "name": "PHotoESPAÑA",
    "country": "ES",
    "tier": "scan",
    "url": "https://phe.es/convocatorias/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "西班牙攝影節徵件",
    "defaultCategory": "photo",
    "added": "2026-12-26"
  },
  {
    "id": "grandview-air",
    "name": "鴻梅國際藝術村",
    "country": "TW",
    "tier": "rotate",
    "url": "https://grandview.org.tw/art-residency-project/",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "新竹，駐村計畫",
    "added": "2026-12-27"
  },
  {
    "id": "matsu-meistone",
    "name": "馬祖國際藝術駐村（梅石譯境）",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.meistone.org/open-call",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "常態徵件",
    "added": "2026-12-27"
  },
  {
    "id": "villa-formose",
    "name": "Villa Formose 台法沉浸式內容",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.villaformose.tw/zh/programme/%E5%8F%B0%E6%B3%95%E6%B2%89%E6%B5%B8%E5%BC%8F%E5%85%A7%E5%AE%B9/",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "台法合作駐村",
    "added": "2026-12-27"
  },
  {
    "id": "aheritage",
    "name": "A. HERITAGE 襲園美術館",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.aheritage.tw/39376264493000335531.html",
    "region": "tw",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "駐村申請",
    "added": "2026-12-27"
  },
  {
    "id": "obank-star",
    "name": "王道銀行教育基金會 堤頂之星",
    "country": "TW",
    "tier": "rotate",
    "url": "https://www.o-bankef.org/index.php/plans/2659",
    "region": "tw",
    "kind": "org",
    "tags": [
      "photo",
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "徵件計畫，確認是否收攝影",
    "added": "2026-12-27"
  },
  {
    "id": "ait-tokyo",
    "name": "AIT Arts Initiative Tokyo 駐村",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.a-i-t.net/projects/residency/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency",
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "東京，藝術家與策展人",
    "added": "2026-12-27"
  },
  {
    "id": "kiac",
    "name": "城崎國際藝術中心 KIAC",
    "country": "JP",
    "tier": "rotate",
    "url": "https://kiac.jp/join/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "兵庫，表演為主，確認是否收影像",
    "added": "2026-12-27"
  },
  {
    "id": "ongoing-residence",
    "name": "Art Center Ongoing 駐村頁",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.ongoing.jp/residence/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "東京吉祥寺",
    "added": "2026-12-27"
  },
  {
    "id": "saison",
    "name": "SAISON 文化財團 公募",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.saison.or.jp/topics/topics-application",
    "region": "asia",
    "kind": "fund",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "東京，含海外藝術家駐村",
    "added": "2026-12-27"
  },
  {
    "id": "nishieda",
    "name": "西枝財團 策展人助成",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.n-foundation.or.jp/grant-project",
    "region": "asia",
    "kind": "fund",
    "tags": [
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "京都，策展計畫補助，確認國籍",
    "added": "2026-12-27"
  },
  {
    "id": "karuizawa-foto",
    "checked": "2026-12-28",
    "name": "輕井澤攝影節 作品集審閱",
    "country": "JP",
    "tier": "rotate",
    "url": "https://www.karuizawafotofest.jp/portfolio-review",
    "region": "asia",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "Karuizawa Foto Fest",
    "added": "2026-12-27"
  },
  {
    "id": "doosan-gallery",
    "name": "斗山畫廊 駐村公募",
    "country": "KR",
    "tier": "rotate",
    "url": "https://www.doosangallery.com/kr/contest/residency",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "首爾，確認外國人能否申請",
    "added": "2026-12-27"
  },
  {
    "id": "temenggong",
    "name": "Temenggong Artists-in-Residence",
    "country": "SG",
    "tier": "rotate",
    "url": "https://www.temenggong.sg/programmes/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "新加坡",
    "added": "2026-12-27"
  },
  {
    "id": "kunstenpunt",
    "name": "Kunstenpunt Calls",
    "country": "BE",
    "tier": "scan",
    "url": "https://www.kunsten.be/calls/",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "比利時法蘭德斯的徵件彙整",
    "added": "2026-12-27"
  },
  {
    "id": "breedbeeld",
    "name": "Breedbeeld Open Calls",
    "country": "BE",
    "tier": "scan",
    "url": "https://breedbeeld.org/diensten/open-calls",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "比利時影像徵件彙整",
    "added": "2026-12-27"
  },
  {
    "id": "oproepen-nl",
    "name": "Oproepen voor kunstenaars",
    "country": "NL",
    "tier": "scan",
    "url": "https://oproepenvoorkunstenaars.nl/nl/van-voor",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "荷蘭藝術家徵件彙整",
    "added": "2026-12-27"
  },
  {
    "id": "stroom-board",
    "name": "Stroom Den Haag 布告欄",
    "country": "NL",
    "tier": "scan",
    "url": "https://stroom.nl/stroom-voor-kunstenaars/bulletin-board",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "海牙，徵件與工作機會",
    "added": "2026-12-27"
  },
  {
    "id": "commissions-1854",
    "name": "1854 Commissions",
    "country": "GB",
    "tier": "scan",
    "url": "https://www.1854.photography/commissions/",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "英國攝影雜誌的付費委託",
    "added": "2026-12-27"
  },
  {
    "id": "fast-forward",
    "name": "Fast Forward 女性攝影 徵件",
    "country": "GB",
    "tier": "scan",
    "url": "https://fastforward.photography/opportunities-category/submission/",
    "region": "global",
    "kind": "hub",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "女性與非二元攝影人",
    "added": "2026-12-27"
  },
  {
    "id": "fomu-trigger",
    "name": "FOMU Trigger 投稿",
    "country": "BE",
    "tier": "scan",
    "url": "https://fomu.be/trigger/submissions",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "安特衛普攝影博物館線上刊物，全年收件，確認稿費",
    "added": "2026-12-27"
  },
  {
    "id": "exposure-fest",
    "name": "Exposure Photography Festival",
    "country": "CA",
    "tier": "scan",
    "url": "https://www.exposurephotofestival.com/international-open-call-2027",
    "region": "global",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "卡加利攝影節國際徵件",
    "added": "2026-12-27"
  },
  {
    "id": "exp-photo-fest-calls",
    "name": "Experimental Photo Festival 徵展頁",
    "country": "ES",
    "tier": "scan",
    "url": "https://www.experimentalphotofestival.com/convocatoria-expos",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "巴塞隆納實驗攝影節",
    "added": "2026-12-27"
  },
  {
    "id": "emop-berlin",
    "name": "EMOP Berlin",
    "country": "DE",
    "tier": "scan",
    "url": "https://emop-berlin.eu/en/open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photo"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "柏林歐洲攝影月",
    "added": "2026-12-27"
  },
  {
    "id": "aphf-book",
    "name": "Athens Photo Festival 攝影書",
    "country": "GR",
    "tier": "scan",
    "url": "https://photofestival.gr/book-program-open-call/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "雅典攝影節攝影書徵件",
    "added": "2026-12-27"
  },
  {
    "id": "star-award",
    "name": "Photographic Social Vision Star Photobook Dummy Award",
    "country": "ES",
    "tier": "scan",
    "url": "https://www.fundacionpsv.org/en/star-award/",
    "region": "eu",
    "kind": "org",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "攝影書 dummy 獎",
    "added": "2026-12-27"
  },
  {
    "id": "dewi-lewis",
    "name": "Dewi Lewis Publishing 投稿",
    "country": "GB",
    "tier": "scan",
    "url": "https://www.dewilewis.com/pages/submissions",
    "region": "global",
    "kind": "book",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "英國攝影書出版社",
    "added": "2026-12-27"
  },
  {
    "id": "velvet-cell",
    "name": "The Velvet Cell",
    "country": "DE",
    "tier": "scan",
    "url": "https://thevelvetcell.com/info",
    "region": "global",
    "kind": "book",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "城市與建築主題攝影書",
    "added": "2026-12-27"
  },
  {
    "id": "imageless",
    "name": "假雜誌 Imageless 投稿",
    "country": "CN",
    "tier": "scan",
    "url": "https://www.imageless.cn/pages/submissions",
    "region": "asia",
    "kind": "book",
    "tags": [
      "photobook"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "中國攝影書出版",
    "added": "2026-12-27"
  },
  {
    "id": "cpr-curators",
    "name": "Curatorial Program for Research",
    "country": "US",
    "tier": "scan",
    "url": "https://curatorialprogram.org/",
    "region": "global",
    "kind": "org",
    "tags": [
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "策展人研究駐村",
    "added": "2026-12-27"
  },
  {
    "id": "aac-curating",
    "name": "All About Curating 機會",
    "country": "EU",
    "tier": "scan",
    "url": "https://www.allaboutcurating.com/curatorial-opportunities",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "curator"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "策展機會彙整",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-1",
    "name": "Google 新聞：攝影與視覺藝術徵件",
    "country": "TW",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%28%22%E6%94%9D%E5%BD%B1%22+OR+%22%E8%A6%96%E8%A6%BA%E8%97%9D%E8%A1%93%22%29+%28%22%E5%89%B5%E4%BD%9C%E8%A3%9C%E5%8A%A9%22+OR+%22%E5%BE%B5%E4%BB%B6%22+OR+%22%E9%A7%90%E6%9D%91%22+OR+%22%E5%A7%94%E8%A8%97%E5%89%B5%E4%BD%9C%22%29+when%3A45d&gl=TW&hl=zh-Hant&ceid=TW%3Azh-Hant",
    "region": "tw",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，用來找清單以外的公告",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-19",
    "name": "Google 新聞：台灣委託創作與作品購入",
    "country": "TW",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%28%22%E5%BD%B1%E5%83%8F%E7%B4%80%E9%8C%84%22+OR+%22%E8%97%9D%E8%A1%93%E5%AE%B6%22+OR+%22%E6%94%9D%E5%BD%B1%22%29+%28%22%E5%BE%B5%E8%B3%BC%22+OR+%22%E5%A7%94%E8%A8%97%E5%89%B5%E4%BD%9C%22+OR+%22%E4%BD%9C%E5%93%81%E8%B3%BC%E5%85%A5%22+OR+%22%E5%85%AC%E9%96%8B%E5%BE%B5%E9%81%B8%22%29+when%3A45d&gl=TW&hl=zh-Hant&ceid=TW%3Azh-Hant",
    "region": "tw",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，用來找清單以外的公告",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-4",
    "name": "Google 新聞：日文公募與駐村",
    "country": "JP",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%28%22%E5%86%99%E7%9C%9F%22+OR+%22%E7%8F%BE%E4%BB%A3%E7%BE%8E%E8%A1%93%22%29+%28%22%E5%8A%A9%E6%88%90%E9%87%91%22+OR+%22%E5%85%AC%E5%8B%9F%22+OR+%22%E6%BB%9E%E5%9C%A8%E5%88%B6%E4%BD%9C%22+OR+%22%E5%88%B6%E4%BD%9C%E5%A7%94%E8%A8%97%22%29+when%3A45d&gl=JP&hl=ja-JP&ceid=JP%3Aja",
    "region": "asia",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，用來找清單以外的公告",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-3",
    "name": "Google 新聞：英文徵件與獎助",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%28%22photography%22+OR+%22visual+artist%22%29+%28%22artist+grant%22+OR+%22open+call%22+OR+%22artist+residency%22+OR+%22artist+commission%22%29+when%3A45d&gl=US&hl=en-US&ceid=US%3Aen",
    "region": "global",
    "kind": "hub",
    "tags": [
      "photo",
      "residency",
      "curator",
      "photobook",
      "photocur"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，用來找清單以外的公告",
    "added": "2026-12-27"
  },
  {
    "id": "l-air",
    "name": "L-AIR 姬路",
    "country": "JP",
    "tier": "rotate",
    "url": "https://l-air.or.jp/",
    "region": "asia",
    "kind": "org",
    "tags": [
      "residency"
    ],
    "scanMethod": "official",
    "cadence": "mon",
    "note": "皮革駐村，一年四季",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "gnews-photocur-tw",
    "name": "Google 新聞：攝影策展徵件",
    "country": "TW",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%22%E6%94%9D%E5%BD%B1%22%20%22%E7%AD%96%E5%B1%95%22%20(%22%E5%BE%B5%E4%BB%B6%22%20OR%20%22%E5%BE%B5%E9%81%B8%22%20OR%20%22%E8%A3%9C%E5%8A%A9%22)%20when%3A45d&gl=TW&hl=zh-Hant&ceid=TW%3Azh-Hant",
    "region": "tw",
    "kind": "hub",
    "tags": [
      "photocur",
      "curator",
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，找攝影策展的公告",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-photocur-jp",
    "name": "Google 新聞：日文攝影策展公募",
    "country": "JP",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22%E5%86%99%E7%9C%9F%22%20OR%20%22%E5%86%99%E7%9C%9F%E5%B1%95%22)%20%22%E3%82%AD%E3%83%A5%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC%22%20(%22%E5%85%AC%E5%8B%9F%22%20OR%20%22%E5%8B%9F%E9%9B%86%22)%20when%3A45d&gl=JP&hl=ja-JP&ceid=JP%3Aja",
    "region": "asia",
    "kind": "hub",
    "tags": [
      "photocur",
      "curator",
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，找攝影策展的公告",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-photocur-en",
    "name": "Google 新聞：英文攝影策展徵件",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=%22photography%22%20(%22curator%22%20OR%20%22curatorial%22)%20(%22open%20call%22%20OR%20%22fellowship%22%20OR%20%22grant%22)%20when%3A45d&gl=US&hl=en-US&ceid=US%3Aen",
    "region": "global",
    "kind": "hub",
    "tags": [
      "photocur",
      "curator",
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，找攝影策展的公告",
    "added": "2026-12-27"
  },
  {
    "id": "institut-photo",
    "name": "Institut pour la photographie",
    "country": "FR",
    "tier": "scan",
    "url": "https://institut-photo.com/en/soutien-recherche-creation/2020",
    "region": "eu",
    "kind": "org",
    "cadence": "mon",
    "note": "每年一次的研究與創作補助，12 月初截止",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "checked": "2026-12-27",
    "added": "2026-12-27"
  },
  {
    "id": "image-centre",
    "name": "The Image Centre",
    "country": "CA",
    "tier": "scan",
    "url": "https://theimagecentre.ca/fellowship",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影研究金，每年一輪",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "checked": "2026-12-27",
    "added": "2026-12-27"
  },
  {
    "id": "cca-photo",
    "name": "CCA 加拿大建築中心｜攝影研究 Program",
    "country": "CA",
    "tier": "scan",
    "url": "https://www.cca.qc.ca/en/cca-photography-research-fellowship-program",
    "region": "global",
    "kind": "org",
    "cadence": "mon",
    "note": "攝影研究駐留，每月 CA$5,000；下次 2027 年 9 月開放，資格到時再查",
    "tags": [
      "photo",
      "curator",
      "photocur"
    ],
    "scanMethod": "official",
    "checked": "2026-12-27",
    "added": "2026-12-27"
  },
  {
    "id": "muryow",
    "name": "ギャラリー無量｜策展公募 Program",
    "country": "JP",
    "tier": "scan",
    "url": "https://www.gallery-muryow.com/curation2027",
    "region": "asia",
    "kind": "org",
    "cadence": "mon",
    "note": "每年秋天的策展公募",
    "tags": [
      "curator"
    ],
    "scanMethod": "official",
    "checked": "2026-12-27",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-tw-air",
    "name": "Google 新聞：台灣駐村徵件",
    "country": "TW",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22%E9%A7%90%E6%9D%91%22%20OR%20%22%E9%A7%90%E5%9C%B0%E5%89%B5%E4%BD%9C%22)%20(%22%E5%BE%B5%E4%BB%B6%22%20OR%20%22%E5%BE%B5%E9%81%B8%22%20OR%20%22%E5%BE%B5%E7%A8%BF%22)%20when%3A45d&gl=TW&hl=zh-Hant&ceid=TW%3Azh-Hant",
    "region": "tw",
    "kind": "hub",
    "tags": [
      "residency",
      "photo",
      "curator"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-tw-curator",
    "name": "Google 新聞：台灣策展與展演徵件",
    "country": "TW",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22%E7%AD%96%E5%B1%95%22%20OR%20%22%E7%AD%96%E5%B1%95%E4%BA%BA%22%20OR%20%22%E5%B1%95%E6%BC%94%22)%20(%22%E5%BE%B5%E4%BB%B6%22%20OR%20%22%E5%BE%B5%E9%81%B8%22%20OR%20%22%E5%BE%B5%E7%A8%BF%22)%20when%3A45d&gl=TW&hl=zh-Hant&ceid=TW%3Azh-Hant",
    "region": "tw",
    "kind": "hub",
    "tags": [
      "curator",
      "photocur",
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-kr-air",
    "name": "Google 新聞：韓國駐村公募",
    "country": "KR",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22%EB%A0%88%EC%A7%80%EB%8D%98%EC%8B%9C%22%20OR%20%22%EC%9E%85%EC%A3%BC%EC%9E%91%EA%B0%80%22)%20(%22%EB%AA%A8%EC%A7%91%22%20OR%20%22%EA%B3%B5%EB%AA%A8%22)%20when%3A45d&gl=KR&hl=ko&ceid=KR%3Ako",
    "region": "asia",
    "kind": "hub",
    "tags": [
      "residency",
      "photo",
      "curator"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導；多半是韓國地方文化財團，要查收不收外籍",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-kr-book",
    "name": "Google 新聞：韓國攝影書公募",
    "country": "KR",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22%EC%82%AC%EC%A7%84%EC%A7%91%22%20OR%20%22%ED%8F%AC%ED%86%A0%EB%B6%81%22%20OR%20%22%EB%8D%94%EB%AF%B8%EB%B6%81%22)%20(%22%EB%AA%A8%EC%A7%91%22%20OR%20%22%EA%B3%B5%EB%AA%A8%22)%20when%3A45d&gl=KR&hl=ko&ceid=KR%3Ako",
    "region": "asia",
    "kind": "hub",
    "tags": [
      "photobook",
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導，要查收不收外籍",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-fr-photo",
    "name": "Google 新聞：法文攝影徵件",
    "country": "FR",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22photographie%22%20OR%20%22photographes%22)%20(%22appel%20%C3%A0%20candidatures%22%20OR%20%22appel%20%C3%A0%20projets%22%20OR%20%22appel%20%C3%A0%20participation%22)%20when%3A45d&gl=FR&hl=fr&ceid=FR%3Afr",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo",
      "residency"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導",
    "added": "2026-12-27"
  },
  {
    "id": "gnews-nl-photo",
    "name": "Google 新聞：荷文攝影徵件",
    "country": "NL",
    "tier": "scan",
    "url": "https://news.google.com/rss/search?q=(%22fotografie%22%20OR%20%22fotografen%22%20OR%20%22foto-opdracht%22)%20(%22open%20oproep%22%20OR%20%22open%20call%22)%20when%3A45d&gl=NL&hl=nl&ceid=NL%3Anl",
    "region": "eu",
    "kind": "hub",
    "tags": [
      "photo"
    ],
    "scanMethod": "rss",
    "news": true,
    "cadence": "thu",
    "note": "只看近 45 天的報導",
    "added": "2026-12-27"
  },
  {
    "id": "tticc",
    "name": "臺東原住民族文創聚落 TTICC",
    "country": "TW",
    "tier": "core",
    "url": "https://tticc.taitung.gov.tw/zh-tw/event/newslist",
    "region": "tw",
    "kind": "org",
    "cadence": "mon",
    "note": "藝術家駐村，每年約 12 月底公告，滾動收件",
    "tags": [
      "residency",
      "photo"
    ],
    "scanMethod": "official",
    "checked": "2026-12-31",
    "added": "2026-12-31"
  }
];

self.OPPORTUNITIES = [
  {
    "id": "form-unseen",
    "title": "Form Photo Award × UNSEEN",
    "org": "Form（藝廊、雜誌、出版）× UNSEEN",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "鹿特丹（Art Rotterdam 期間）",
    "deadline": "2027-11-07",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "fee": "paid",
    "feeNote": "依投件方案而定",
    "gives": [
      "show"
    ],
    "offers": "5 位於 UNSEEN 2027 免費展出並登上 Form Magazine；10 位入圍作品集展並收錄目錄",
    "eligibility": "當代攝影，主題不限",
    "twEligible": "check",
    "twNote": "官方頁未列國籍限制，投件前在 Picter 表單確認",
    "requirements": [],
    "reqNote": "張數與文字要求只列在 Picter 投件表單",
    "prestige": 2,
    "source": "picter",
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://site.picter.com/form-photo-award-unseen-2027",
    "estNote": "年度獎項；2027 屆延期後於 2026/11/7 23:59 截止（原截止日較早），依此推估"
  },
  {
    "id": "barcelona-exp",
    "title": "Experimental Photo Festival Open Call",
    "org": "Experimental Photo Festival",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "ES",
    "place": "巴塞隆納",
    "deadline": "2027-11-07",
    "dueTime": "23:59",
    "tz": "Europe/Madrid",
    "status": "estimated",
    "fee": "paid",
    "feeNote": "依投件方案而定",
    "gives": [
      "money",
      "show"
    ],
    "offers": "選 12 位辦個展；€150 藝術家酬勞、最高 €200 製作費，另含實驗攝影課程證書",
    "eligibility": "實驗性攝影創作",
    "twEligible": "check",
    "twNote": "整理頁未列國籍限制，請看官方簡章",
    "requirements": [],
    "reqNote": "繳交清單見 Picter 投件頁",
    "prestige": 1,
    "source": "picter",
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/barcelona-experimental-photo-festival-open-call-2027",
    "estNote": "2027 為第 8 屆；2027 屆原訂 11/7 截止，後延至 11/24，依原訂日期推估",
    "amount": "酬勞 €150"
  },
  {
    "id": "acc-2027",
    "title": "ACC 亞洲文化協會 年度獎助與研究金",
    "org": "Asian Cultural Council",
    "type": "grant",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "US",
    "place": "美國與亞洲交流（台灣可申請）",
    "deadline": "2027-11-10",
    "dueTime": "09:59",
    "tz": "America/New_York",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money"
    ],
    "offers": "個人研究金 1–6 個月、紐約研究金 6 個月、研究所獎助（2027 年度執行期為 2027/8–2028/12）",
    "eligibility": "亞洲 25 國與美國的公民或永久居民，台灣在內",
    "twEligible": "yes",
    "requirements": [
      "依上屆：GoApply 線上申請，先通過資格測驗",
      "簡歷與個人簡介",
      "個人或藝術家陳述",
      "3 件作品範例",
      "1 封推薦信（推薦人自行上傳，約主截止後 6 天）",
      "2 位專業聯絡人（只需聯絡方式）",
      "預算表（個人研究金，使用 ACC 的 Excel 範本）",
      "經 ACC 台灣申請：另附繁體中文版本，簡歷與作品說明需中英對照"
    ],
    "prestige": 3,
    "checked": "2026-12-14",
    "url": "https://www.asianculturalcouncil.org/grant-opportunities/grant-opportunities-hk",
    "estNote": "每年秋季徵件；依 2027 年度 2026/10/1–11/10 09:59（美東）收件、推薦信 11/16 截止推估",
    "opensEst": "2027-10",
    "nat": "some",
    "natNote": "限亞洲 25 國與美國的公民或永久居民"
  },
  {
    "id": "ronan-guillou",
    "title": "Ronan Guillou Grant",
    "org": "The Eyes × Ronan Guillou Grant",
    "type": "grant",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "塞特（Sète）",
    "deadline": "2027-11-15",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依第 4 屆：€4,000（€3,000 酬勞＋€1,000 日支），5 個月創作，最多 2 個月駐地，於塞特 FLOW 雙年展展出；每屆主題不同（第 4 屆為人與海）",
    "eligibility": "歐洲及地中海南岸的專業攝影師",
    "twEligible": "check",
    "twNote": "官方寫「來自歐洲及地中海南岸」，非歐洲籍但住在歐洲是否符合，需寫信到 info@theeyes.eu 確認",
    "requirements": [],
    "reqNote": "官方頁只附規章與線上表單，繳交清單在規章 PDF",
    "prestige": 1,
    "checked": "2026-11-30",
    "url": "https://theeyes.eu/en/the-eyes-lab/bourse-ronan-guillou/",
    "estNote": "2023 年起每年一屆，第 4 屆（2026/27）10/1–11/15 收件，依此推估",
    "opensEst": "2027-10",
    "amount": "€4,000"
  },
  {
    "id": "villa-perochon",
    "title": "Villa Pérochon 青年國際攝影駐村與展覽",
    "org": "CACP Villa Pérochon",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "尼奧爾（Niort）",
    "deadline": "2027-11-15",
    "status": "estimated",
    "fee": "unknown",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "依 2027 屆：約 2.5 週駐村（3/26–4/12）；駐村補助 €400＋展覽酬勞 €400；來回交通、材料、住宿、早晚餐；黑白暗房與數位工作室；4–5 月於藝術中心展出",
    "eligibility": "新銳國際攝影師，以作品集評選",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "以作品集評選，完整繳交清單見官方徵件頁",
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.cacp-villaperochon.com/en/agenda/call-for-applications-encounters-of-young-international-photography/",
    "estNote": "官網寫每年舉辦；依 2027 屆 11/15 截止推估",
    "durationDays": [
      18,
      18
    ],
    "facilities": [
      "黑白暗房",
      "數位工作室"
    ],
    "amount": "€800"
  },
  {
    "id": "sixi-air",
    "title": "四溪國際藝術家駐留 2027",
    "org": "四溪美術館 Sixi Museum",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "CN",
    "place": "南京",
    "deadline": "2027-11-15",
    "status": "estimated",
    "fee": "unknown",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "2027 年 3–5 月或 9–11 月；簽證、來回機票、保險、市區公寓與郊區工作室、材料費、結業展",
    "eligibility": "18 歲以上、各領域藝術家，英文或中文可溝通；主題：遷徙歷史、跨媒材互文",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "繳交清單見官方頁",
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://siximuseum.com/en/residency/",
    "estNote": "依 2027 屆 2026/11/15 截止推估；官網徵件資訊只有海報圖片，下一屆日期請看官網",
    "durationDays": [
      90,
      90
    ],
    "flexible": true
  },
  {
    "id": "unfund-05",
    "title": "Un/Fund 攝影書出版徵件",
    "org": "un/produced × Witty Books",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "IT",
    "place": "義大利（Witty Books）",
    "deadline": "2027-11-18",
    "status": "estimated",
    "fee": "paid",
    "gives": [
      "publish"
    ],
    "offers": "依上屆：選 1 位全額資助出版第一本攝影書（05 屆與 Witty Books 合作；04 屆另含駐村、導師與 €10,000）",
    "eligibility": "沒有經紀代理、職涯初期（專業實踐 7 年以內）、尚未出版過攝影書的攝影師，可雙人；國際徵件",
    "twEligible": "yes",
    "requirements": [
      "依上屆：單一計畫最多 30 張",
      "計畫說明",
      "簡短簡介",
      "全部用英文"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/unfund-2026",
    "estNote": "每年 11 月收件（un/fund 04 於 2025/11/26、05 於 2026/11/18 截止），依此推估",
    "feeAmount": 10,
    "feeCurrency": "EUR",
    "feeNote": "上屆 €10",
    "opensEst": "2027-11"
  },
  {
    "id": "fotodoks",
    "title": "FOTODOKS Open Call",
    "org": "FOTODOKS 紀實攝影節",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "慕尼黑",
    "deadline": "2028-11-20",
    "dueTime": "23:59",
    "tz": "Europe/Berlin",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "依 2027 屆：聯展；酬勞個人 €500、雙人 €800、團體最高 €1,200；交通補助（歐洲以外 €500）；開幕週住宿；製作支援",
    "eligibility": "個人、雙人或團體皆可，不限國籍",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：已完成或進行中的紀實影像計畫，每屆主題不同（2027 為照護 care）",
      "英文或德文",
      "經 Picter 線上投件，張數與文字長度見投件頁"
    ],
    "prestige": 2,
    "source": "picter",
    "checked": "2026-11-30",
    "url": "https://site.picter.com/fotodoks-open-call-2027",
    "estNote": "雙年展（2025、2027 屆），2027 屆於 2026/11/20 截止；下屆推估 2028 秋徵件、2029 展出",
    "amount": "酬勞 €500"
  },
  {
    "id": "skm-analog",
    "title": "SKM PHOTO 新光三越類比攝影創作徵選",
    "org": "新光三越文教基金會",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台北",
    "deadline": "2027-11-20",
    "status": "estimated",
    "fee": "unknown",
    "gives": [
      "show"
    ],
    "offers": "入選作品於隔年 3 到 4 月 ART TAIWAN｜SKM PHOTO 攝影藝術博覽會展出",
    "eligibility": "類比攝影創作，接受傳統負片、正片、拍立得與各類替代技法，不受理純數位影像；主題與形式不限",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：填寫報名表",
      "作品電子檔，email 寄至 culture@skm.com.tw",
      "張數與檔案規格見簡章"
    ],
    "prestige": 2,
    "checked": "2026-11-30",
    "url": "https://culture.skm.com.tw/",
    "estNote": "依 2027 屆（2026 年 9 到 11 月徵展、11/20 截止）推估，每年隨 ART TAIWAN｜SKM PHOTO 博覽會徵展",
    "changed": "2026-11-30",
    "changeNote": "已截止，改推估下一屆",
    "opensEst": "2027-09",
    "nat": "check"
  },
  {
    "id": "boutographies",
    "title": "Boutographies Open Call",
    "org": "Boutographies",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "蒙佩利爾",
    "deadline": "2027-11-22",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 23,
    "feeCurrency": "EUR",
    "gives": [
      "money",
      "show"
    ],
    "offers": "作品典藏最高 €5,500、製作協助、付費刊登；可能於亞爾攝影節展出一件",
    "eligibility": "歐洲籍或居住在歐洲的攝影師，業餘專業皆可，主題不限",
    "twEligible": "eu",
    "twNote": "台灣籍可申請，但需居住在歐洲",
    "requirements": [
      "依上屆：10–20 張 JPG，長邊 2000 px",
      "全幅影像，不加底框（雙聯作除外）",
      "圖說另附 Word 或 PDF",
      "簡歷",
      "作品說明文字"
    ],
    "prestige": 2,
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/boutographies-open-call-2026",
    "estNote": "蒙佩利爾每年舉辦的攝影節（2001 年創立），依 2027 屆 7/6–11/22 收件推估",
    "opensEst": "2027-07",
    "amount": "最高 €5,500"
  },
  {
    "id": "klpa",
    "title": "KLPA Autoportrait 2026",
    "org": "Kuala Lumpur Portrait Award",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "sea",
    "country": "MY",
    "place": "吉隆坡（另於英國 FORMAT27 投影）",
    "deadline": "2027-11-24",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 12,
    "feeCurrency": "EUR",
    "feeNote": "1 張 €12，10 張 €65；25 歲以下全職學生 1 張免費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "€1,000／€500／€300；前 35 名於 FORMAT27（英國 Derby）與吉隆坡投影",
    "eligibility": "不限國籍；自拍像，主題 PLAY",
    "twEligible": "yes",
    "requirements": [
      "依上屆：自拍像 1–10 張，費用依張數",
      "學生組附學生證或在學證明",
      "檔案規格見官網"
    ],
    "prestige": 1,
    "source": "picter",
    "checked": "2026-12-07",
    "url": "https://phmuseum.com/awards/klpa-portrait-prize-2026",
    "estNote": "依 2026 屆推估：9/25 開始收件，原截止延期至 11/28 23:59（吉隆坡時間）；下一屆尚未公告",
    "opensEst": "2027-09",
    "amount": "首獎 €1,000"
  },
  {
    "id": "fotofestiwal",
    "estNote": "每年秋季徵件；依 2027 屆 2026/11/30 23:59（華沙）截止推估",
    "title": "Fotofestiwal Open Call",
    "org": "Fotofestiwal Łódź",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "PL",
    "place": "羅茲",
    "deadline": "2027-11-30",
    "dueTime": "23:59",
    "tz": "Europe/Warsaw",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 15,
    "feeCurrency": "EUR",
    "feeNote": "有正當理由可申請免費",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "依上屆：6 組於 2027/6 展出；€1,000 酬勞、開幕週末住宿、交通最高 €300、製作或運輸最高 €600；至少 1 人推薦至 FUTURES",
    "eligibility": "藝術家或團體，不限年齡、國籍與主題",
    "twEligible": "yes",
    "requirements": [
      "依上屆：每人最多 2 個計畫",
      "任何攝影或影像媒材",
      "經 Picter 線上投件，張數與文字長度見投件頁"
    ],
    "prestige": 2,
    "source": "picter",
    "checked": "2026-12-03",
    "periodFrom": "2028-06",
    "periodTo": "2028-06",
    "url": "https://site.picter.com/fotofestiwal-open-call-2027",
    "amount": "酬勞 €1,000"
  },
  {
    "id": "arles-curatorial",
    "estNote": "年度獎助；依 2027 屆 2026/11/30 截止推估",
    "title": "亞爾攝影節 策展研究獎助",
    "org": "Les Rencontres d'Arles",
    "type": "grant",
    "for": [
      "curator"
    ],
    "region": "eu",
    "country": "FR",
    "place": "亞爾",
    "deadline": "2027-11-30",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依上屆：最高 €20,000：€5,000 研究與版權費（入選即給）＋€15,000 製作預算（研究通過後），可於亞爾展出",
    "eligibility": "所有展覽策展人，含共同策展與策展團隊；提案為未發表、與攝影或影像相關的展覽",
    "twEligible": "yes",
    "requirements": [
      "依上屆：線上表單（Typeform）＋一份 PDF，10 MB 以內，依下列順序",
      "展覽提案文字，5,000 字元以內",
      "作品與藝術家清單，強烈建議附圖",
      "研究預算（€5,000）與研究時程",
      "製作預算（€15,000）",
      "策展人學經歷、完整聯絡方式、過往展覽說明與展場照片",
      "法文或英文，最好兩種都有"
    ],
    "prestige": 3,
    "checked": "2026-12-03",
    "periodFrom": "2028-01",
    "periodTo": "2028-09",
    "periodNote": "依上屆：研究六個月到夏天，9 月起製作",
    "url": "https://www.rencontres-arles.com/fr/bourse-de-recherche-curatoriale-2027",
    "amount": "最高 €20,000",
    "photocur": true
  },
  {
    "id": "vital-impacts",
    "estNote": "年度研究金；依 2027 屆 2026/11/30 23:59（美東）截止推估",
    "title": "Vital Impacts 環境攝影研究金",
    "org": "Vital Impacts",
    "type": "grant",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "WW",
    "place": "線上申請",
    "deadline": "2027-11-30",
    "dueTime": "23:59",
    "tz": "America/New_York",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 25,
    "feeCurrency": "USD",
    "feeNote": "開發中國家免費，經濟困難可申請減免",
    "gives": [
      "money"
    ],
    "offers": "依上屆：1 名 $20,000、6 名 $5,000，12 個月執行；另選 10 位新銳攝影師參加導師計畫",
    "eligibility": "住在你所拍攝社群或國家的在地攝影師；議題為環境與保育的解方",
    "twEligible": "yes",
    "requirements": [
      "依上屆：必須住在你拍攝的社群或國家",
      "可用母語或英文申請",
      "同意遵守 Vital Impacts 倫理守則",
      "張數與文件格式見官網"
    ],
    "prestige": 2,
    "source": "picter",
    "checked": "2026-12-03",
    "url": "https://phmuseum.com/awards/vital-impacts-environmental-photography-grant-2027",
    "amount": "US$5,000 起"
  },
  {
    "id": "arles-discovery",
    "title": "亞爾攝影節 Discovery Award",
    "org": "Les Rencontres d'Arles × Louis Roederer Foundation",
    "type": "award",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "FR",
    "place": "亞爾",
    "deadline": "2027-12-08",
    "dueTime": "23:59",
    "tz": "Europe/Paris",
    "status": "estimated",
    "estNote": "每年秋季徵件；2027 屆於 2026/10/9 到 12/8 午夜（巴黎時間）收件，依此推估 2028 屆",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依 2027 屆：入選展於亞爾攝影節；評審獎 €15,000、觀眾獎 €5,000（作品典藏）",
    "eligibility": "只限機構提名（藝廊、替代空間、藝術中心等）；每個機構限推 1 位藝術家或團體",
    "twEligible": "org",
    "twNote": "藝術家不能自己投，需由藝廊或藝術空間提名",
    "requirements": [
      "依上屆：機構簡介 400 字元以內，附展覽經歷",
      "藝術家簡介 700 字元以內、簡歷、作品集",
      "展覽標題與說明 1,500 字元以內",
      "作品清單（數量、尺寸、媒材）與展場配置圖",
      "製作預算（用官方範本）",
      "計畫圖像 10 張",
      "法文或英文"
    ],
    "prestige": 3,
    "checked": "2026-12-10",
    "url": "https://www.rencontres-arles.com/en/2027-discovery-award-louis-roederer-foundation",
    "results": "2028-01",
    "periodFrom": "2028-07",
    "periodTo": "2028-10",
    "periodNote": "依上屆推估：1 月公布入圍；入選展於亞爾攝影節期間（7 到 10 月）。2027 屆已於 2026/12/8 截止，2027/1 公布入圍",
    "opensEst": "2027-10",
    "amount": "獎金 €15,000"
  },
  {
    "id": "rotterdam-photo",
    "title": "Rotterdam Photo Open Call",
    "org": "Rotterdam Photo",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "鹿特丹（Rotterdam Art Week）",
    "deadline": "2027-10-04",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 35,
    "feeCurrency": "EUR",
    "feeNote": "依上屆：計畫組 €35、單張 €19；Dutch Talent 補助組免費（較早截止）",
    "gives": [
      "show"
    ],
    "offers": "依上屆：計畫組在貨櫃展區獨立展出，銷售不抽成；Dutch Talent 補助組有 €3,000 製作補助與客座策展人",
    "eligibility": "計畫組與單張組開放國際，16 歲以上",
    "twEligible": "yes",
    "twNote": "計畫組與單張組開放國際；Dutch Talent 補助組限在荷蘭居住或就讀者，住海牙可申請",
    "requirements": [
      "依上屆：依組別投單張或一組計畫",
      "檔案格式與張數見官方頁"
    ],
    "prestige": 1,
    "source": "picter",
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "periodNote": "每年 3 月 Rotterdam Art Week 期間展出（2027 屆為 3/17–21）",
    "url": "https://rotterdamphoto.eu/open-calls/",
    "estNote": "2027 屆徵件於 2026/8 公告、原訂 10/4 截止，後延至 12/10 23:59（Dutch Talent 組 11/4 截止）；依原訂日期推估 2028 屆",
    "opensEst": "2027-08"
  },
  {
    "id": "kgplus",
    "title": "KG+ 2027 Open Call（京都國際攝影節衛星展）",
    "org": "KYOTOGRAPHIE / KG+",
    "type": "opencall",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "京都",
    "deadline": "2026-12-31",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "deadlineNote": "11/30 前申請者年底前通知",
    "status": "open",
    "fee": "paid",
    "feeAmount": 18000,
    "feeCurrency": "JPY",
    "feeNote": "不退費；12/4 官方公告線上付款暫時故障，付款編號欄先填 Pay Later 照常送件，之後另行通知付款",
    "gives": [
      "show"
    ],
    "offers": "於 KYOTOGRAPHIE 2027 期間（4/17–5/16）展出；攝影節通行證、宣傳旗幟、網站刊登、課程折扣，可另報名 KG+ Discovery Award",
    "eligibility": "不限年齡、國籍、資歷，個展或聯展皆可；必須自己在京都市內找好場地，至少展出 9 天",
    "twEligible": "yes",
    "requirements": [
      "先在京都市內租好場地，附場地使用同意書（管理者署名、蓋章）",
      "展覽標題、論述 600 日文字以內＋英文翻譯（第三人稱）",
      "藝術家簡介",
      "展場照片、含尺寸的平面圖、作品配置圖",
      "作品圖最多 20 張（300 dpi）或影片連結",
      "宣傳主視覺 1 張、藝術家照片 1 張"
    ],
    "prestige": 2,
    "checked": "2026-12-24",
    "periodFrom": "2027-04-17",
    "periodTo": "2027-05-16",
    "url": "https://kgplus.kyotographie.jp/en/topics/30115",
    "photocur": true
  },
  {
    "id": "a4-residency",
    "title": "A4 國際駐留計畫 2027–2028",
    "org": "A4 Residency Art Center（A4 美術館）",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "CN",
    "place": "成都",
    "deadline": "2026-12-31",
    "status": "open",
    "fee": "free",
    "feeNote": "免駐村費",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "Fellowship 全額補助：工作室與住宿、來回經濟艙機票或高鐵二等票（有預算上限）、每案 RMB 10,000 製作費；至少 8 週。另有自費 Light Version（只提供住宿工作室）",
    "eligibility": "國際藝術家、策展人、設計師，跨領域皆可",
    "twEligible": "yes",
    "requirements": [
      "申請 2028 年駐村期",
      "全部資料需中英文雙語",
      "個人照片",
      "作品集",
      "簡歷（註明與社區、商業品牌合作經驗）",
      "計畫書：目標、方法，以及如何與在地社群或商業夥伴互動",
      "駐村期間需辦 1–2 場在地參與式活動"
    ],
    "prestige": 2,
    "checked": "2026-12-24",
    "url": "https://www.a4artmuseum.com/en/a4-residencyartcenter/residing/latest-recruitment/",
    "deadlineNote": "2027 駐村期已於 6/30 截止，12/31 截止的是 2028 全年駐村",
    "durationBands": [
      "中期"
    ],
    "fundingBand": "full",
    "amount": "製作費 RMB 1 萬"
  },
  {
    "id": "kranj-foto",
    "title": "Kranj Foto Fest 2027 展覽徵件",
    "org": "Kranj Foto Fest",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "SI",
    "place": "克拉尼（Kranj）舊城區",
    "deadline": "2027-01-10",
    "dueTime": "23:59",
    "tz": "Europe/Ljubljana",
    "status": "open",
    "fee": "paid",
    "feeNote": "一件 €12，兩件合計 €16",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "最多 13 件入選：首獎 1 位個展（製作費全額負擔）、€1,000 獎金、最高 €400 旅費；其餘最多 12 位參加聯展（製作費全額負擔）；入選者開幕週最多三晚住宿",
    "eligibility": "18 歲以上攝影師、視覺藝術家與影像敘事者，個人、雙人或團體皆可，不限主題、年齡、地區；曾參展者可用未展出的新計畫再投",
    "twEligible": "yes",
    "requirements": [
      "每人最多 2 件計畫，每件 10–20 張，需為完整系列",
      "文字可用斯洛維尼亞文或英文（建議英文）",
      "入選後再交可供展覽輸出的高解析檔",
      "AI 生成影像需有概念理由並註明",
      "經 Picter 投件"
    ],
    "prestige": 1,
    "source": "picter",
    "added": "2026-11-05",
    "checked": "2026-12-24",
    "url": "https://site.picter.com/kranj-foto-fest-open-call-for-exhibitions-2027",
    "feeAmount": 12,
    "feeCurrency": "EUR",
    "reqNote": "檔案格式、尺寸與文字長度官方條款未寫",
    "results": "2027-02-15",
    "periodFrom": "2027-08",
    "periodTo": "2027-09",
    "periodNote": "2027 年 8–9 月於克拉尼展出，開幕週在 8 月",
    "amount": "首獎 €1,000"
  },
  {
    "id": "hk-photobook-dummy",
    "title": "香港攝影書節 2027 徵書（Dummy Award／Photozine Award）",
    "org": "香港攝影書節 Hong Kong Photobook Festival（光影作坊）",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "HK",
    "place": "香港",
    "deadline": "2027-01-31",
    "dueTime": "18:00",
    "tz": "Asia/Hong_Kong",
    "status": "open",
    "fee": "free",
    "feeNote": "免報名費，郵寄費自付",
    "gives": [
      "money",
      "show"
    ],
    "offers": "兩個獎，同一作品只能投其中一個。Dummy Award（樣書）：最多 15 本入圍，首獎最高 HKD 20,000。Photozine Award（小誌）：公開組與學生組各選 10 件入圍、3 位得獎，首獎最高 HKD 3,000。獎金用來補助參加國際攝影書節或自費出版；入圍作品在 2027 香港攝影書節展出",
    "eligibility": "不限國籍。Dummy：個人或團體，未出版或自費出版、未與出版社簽約，2024/1/1 後完成。Photozine：主題「香港」，32 頁以內，2026/1/1 後完成，自費出版或未出版；學生組限全日制學生（團體需全員是學生）",
    "twEligible": "yes",
    "requirements": [
      "線上登記，上傳全書 PDF 和封面圖",
      "郵寄或親送 1 本實體書到香港灣仔，附登記確認",
      "Photozine 信封註明 Hong Kong Photozine Award 2027；學生組上傳學生證或在學證明",
      "入圍後 21 天內再寄 1 本",
      "同一作品只能投 Dummy 或 Photozine 其中一個"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-26",
    "url": "https://hkphotobookfest.org/?page_id=2279",
    "results": "2027-04",
    "delivery": "arrival",
    "deadlineNote": "實體書與登記證明須在此時前送達，郵戳不算。入圍後 21 天內第二本也須送達。",
    "amount": "首獎最高 HK$2 萬"
  },
  {
    "id": "fire-station-curator",
    "title": "Fire Station 國際策展人駐村獎",
    "org": "Fire Station Artists' Studios",
    "type": "residency",
    "for": [
      "curator"
    ],
    "region": "eu",
    "country": "IE",
    "place": "都柏林",
    "deadline": "2027-11-11",
    "dueTime": "17:00",
    "tz": "Europe/Dublin",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio"
    ],
    "offers": "都柏林 live/work 工作室免費住 3–4 週、€300 津貼；隔年自選兩個時段（2027 屆為 1 月底起）",
    "eligibility": "國際當代藝術策展人（獨立或機構），5 年以上經驗或有重要計畫，需在研究或發展與愛爾蘭藝術的關係",
    "twEligible": "yes",
    "requirements": [
      "一份 PDF，標題 International Curator Residency，寄到 apply@firestation.ie",
      "創作實踐與駐村動機陳述，含與愛爾蘭視覺藝術相關的研究",
      "簡歷 3 頁以內",
      "1–2 個近期計畫的文件",
      "2027 年兩個希望的駐村時段",
      "100 字以內簡介＋1 張 300 dpi 附圖說的照片"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.iktsite.org/news/international-curator-residency-award-2027",
    "estNote": "每年辦（2018 起，歷屆駐村者見官方頁），依 2027 屆 11/11 17:00 截止推估",
    "durationDays": [
      21,
      28
    ],
    "flexible": true,
    "amount": "津貼 €300"
  },
  {
    "id": "arcathens",
    "title": "ARCAthens 駐村（視覺藝術／策展）",
    "org": "ARCAthens",
    "type": "residency",
    "for": [
      "curator",
      "photo"
    ],
    "region": "eu",
    "country": "GR",
    "place": "雅典",
    "deadline": "2027-06-30",
    "dueTime": "23:00",
    "tz": "America/New_York",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "依上屆：約 3 個月駐村；$3,000 獎金、每週 $200 生活津貼、來回經濟艙機票實報實銷、獨立房衛；另有策展專屬 fellowship",
    "eligibility": "不住在希臘的視覺藝術家、策展人、學者，不限國籍",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "繳交清單見官方申請表 arcathens.org/aa-application 與申請指南",
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.iktsite.org/news/arcathens-spring-2027-athens-residency",
    "estNote": "每年春、秋兩梯；春季 2027 梯 10/16–11/14 收件已截止；秋季 2026 梯為 5/28–6/30 收件，依此推估下一梯（2027 秋季）",
    "opensEst": "2027-05",
    "durationDays": [
      90,
      90
    ],
    "amount": "US$3,000 加週津貼"
  },
  {
    "id": "hangar-lisbon",
    "title": "Hangar 策展人與研究者駐村",
    "org": "Hangar – Centro de Investigação Artística",
    "type": "residency",
    "for": [
      "curator"
    ],
    "region": "eu",
    "country": "PT",
    "place": "里斯本",
    "deadline": "2027-02-28",
    "status": "open",
    "fee": "free",
    "selfFunded": true,
    "costAmount": 1000,
    "costCurrency": "EUR",
    "costNote": "每月 €1,000–1,400，含工作室與住宿",
    "gives": [],
    "offers": "1–3 個月，每月開始；live/work 工作室、圖書館，錄取後協助申請補助",
    "eligibility": "各領域研究者與策展人，關注記憶、藝術性與概念性實踐",
    "twEligible": "yes",
    "requirements": [
      "email 一份 PDF 到 residency@hangar.com.pt，主旨寫 research/curatorial",
      "計畫簡述",
      "簡介／簡歷",
      "作品集",
      "希望的駐村日期"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://resartis.org/open-call/open-call-residency-at-hangar-for-curators-and-researchers/",
    "changed": "2026-11-30",
    "changeNote": "下一輪（2027 春季）2/28 截止",
    "periodNote": "春季梯次到 2027/4/30，每月開始，1–3 個月",
    "durationDays": [
      30,
      90
    ],
    "flexible": true
  },
  {
    "id": "fotografia-calabria",
    "title": "Fotografia Calabria Festival Award",
    "org": "Fotografia Calabria Festival",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "IT",
    "place": "卡拉布里亞",
    "deadline": "2027-11-15",
    "status": "estimated",
    "fee": "paid",
    "gives": [
      "money",
      "show"
    ],
    "offers": "€2,000 獎金、《Internazionale》雜誌付費刊登（價值 €1,000），並於攝影節展出或放映",
    "eligibility": "攝影計畫",
    "twEligible": "check",
    "twNote": "整理頁未列國籍限制，請看官方簡章",
    "requirements": [
      "依上屆：10–25 張 JPEG",
      "計畫說明 PDF，3 頁以內",
      "簡介 PDF，1 頁以內",
      "1 張個人照"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/fotografia-calabria-festival-award-2026",
    "estNote": "每年一屆（約 5 年歷史）；2026 屆 9/7–11/15 收件，2025 屆為 3/21–5/2，時程不固定，暫依 2026 屆推估",
    "feeAmount": 35,
    "feeCurrency": "EUR",
    "feeNote": "上屆 €35",
    "opensEst": "2027-09",
    "amount": "獎金 €2,000"
  },
  {
    "id": "goma-curator",
    "title": "GOMA 新銳策展人獎",
    "org": "GOMA Gallery of Modern Art Waterford",
    "type": "award",
    "for": [
      "curator"
    ],
    "region": "eu",
    "country": "IE",
    "place": "沃特福德（Waterford）",
    "deadline": "2027-11-23",
    "dueTime": "20:00",
    "tz": "Europe/Dublin",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "€2,000 策展費、參展藝術家另有酬勞、2027 年 3 月前後一個月展期、交通與住宿預算、布展與宣傳支援",
    "eligibility": "對愛爾蘭及國際當代視覺藝術有認識與經驗的新銳策展人",
    "twEligible": "check",
    "twNote": "官方未寫是否限住在愛爾蘭，投件前寫信確認",
    "requirements": [
      "一份 PDF：簡歷＋策展論述或提案 700 字以內",
      "最多 6 張圖",
      "email 到 submissionsgomawaterford@gmail.com，主旨 Emerging Curator Award 2027",
      "藝術家可先不確定，但建議先取得原則同意"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.iktsite.org/news/goma-2027-emerging-curator-award",
    "estNote": "每年辦（2025、2026、2027 屆都有），依 2027 屆 11/23 20:00 截止推估；得主隔年 3 月前後展出",
    "amount": "策展費 €2,000"
  },
  {
    "id": "ongoing-air-award",
    "estNote": "年度駐村獎；依 2027 屆 2026/11/30 截止推估",
    "title": "Ongoing AIR AWARD",
    "org": "Art Center Ongoing",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京 吉祥寺",
    "deadline": "2027-11-30",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "stay",
      "show"
    ],
    "offers": "依上屆：2027/5/8–7/8 免費住兩個月（共享住宅個人房）、在 Art Center Ongoing 免費辦展、英文工作人員支援；不含工作室與交通生活費",
    "eligibility": "國內外藝術家與策展人，限個人申請",
    "twEligible": "yes",
    "requirements": [
      "依上屆：申請表",
      "簡歷或藝術家簡介",
      "作品集",
      "相關圖像、影音、刊物或網站連結",
      "至少 2 封推薦信",
      "需自備保險；駐村期間要辦講座與展覽"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-03",
    "periodFrom": "2028-05",
    "periodTo": "2028-07",
    "url": "https://resartis.org/open-call/ongoing-air-award/",
    "durationDays": [
      61,
      61
    ]
  },
  {
    "id": "jan-van-eyck",
    "estNote": "每年秋冬收件；依 2028 屆 2026/12/1 23:59 截止推估",
    "title": "Jan van Eyck Academie 駐村",
    "org": "Jan van Eyck Academie",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "NL",
    "place": "馬斯垂克",
    "deadline": "2027-12-01",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "fee": "unknown",
    "gives": [
      "studio"
    ],
    "offers": "依上屆：2028/1/15–12/15，約 36 人一屆；顧問、攝影影像實驗室、出版印刷、材料等工作坊與圖書館；2027 年 5 月公布",
    "eligibility": "藝術家、策展人、設計師、作家、建築師與各類藝術研究者，未列國籍限制",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "申請條件與繳交清單見官方申請頁",
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-03",
    "periodFrom": "2029-01",
    "periodTo": "2029-12",
    "results": "2028-05",
    "url": "https://janvaneyck.nl/calendar/apply-now-jve-residency-2028",
    "durationDays": [
      334,
      334
    ],
    "facilities": [
      "影像實驗室",
      "出版印刷"
    ]
  },
  {
    "id": "arcus-research",
    "title": "ARCUS Research 夏季短期駐村",
    "org": "ARCUS Project",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "茨城 守谷（東京約 1 小時）",
    "deadline": "2027-12-15",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "fee": "free",
    "selfFunded": true,
    "costAmount": 270000,
    "costCurrency": "JPY",
    "costNote": "1 個月 JPY 270,000、2 個月 JPY 520,000",
    "gives": [],
    "offers": "2027 年 6–8 月 1 或 2 個月；64 m² 工作室、附家具公寓；可開錄取信供申請補助",
    "eligibility": "藝術家、策展人、研究者、作家；駐村期間不能是在學生（博士生除外），需英文溝通",
    "twEligible": "yes",
    "requirements": [
      "一份 A4 PDF（6 MB 以內），壓縮後寄 arcus@arcus-project.com，主旨 2027 ARCUS Research Application",
      "申請表（官方 Word 檔）",
      "簡歷 3 頁以內",
      "計畫提案 700 字以內",
      "5 件作品，各附圖說與 100 字說明（寫作者可改交 2–3 篇 700 字以內文章）",
      "推薦人 2 位（選填）"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-21",
    "periodFrom": "2028-06",
    "periodTo": "2028-08",
    "periodNote": "依上屆推估：1 個月或 2 個月，約 6 月初到 8 月初",
    "url": "https://arcus-project.com/en/open-call/",
    "estNote": "每年 12 月中收件；2027 夏季梯次於 2026/12/16 23:59（日本時間）截止，依此推估 2028 夏季梯次",
    "reqNote": "以上為 2027 屆要求，下屆以官方公告為準",
    "durationDays": [
      30,
      60
    ],
    "flexible": true,
    "studentRule": "phd"
  },
  {
    "id": "zku-berlin",
    "title": "ZK/U Berlin 駐村 Open Call",
    "org": "ZK/U Zentrum für Kunst und Urbanistik",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "DE",
    "place": "柏林",
    "deadline": "2027-12-15",
    "status": "estimated",
    "fee": "free",
    "selfFunded": true,
    "costAmount": 750,
    "costCurrency": "EUR",
    "costNote": "每月 €750–1,200，依工作室與時間長短",
    "gives": [],
    "offers": "2–6 個月，錄取後兩年內開始，2027 年 3 月起可訂；含空間、水電與駐村活動",
    "eligibility": "藝術家、研究者、行動者與各領域工作者",
    "twEligible": "yes",
    "requirements": [
      "線上表單：提案、實踐、簡介短述",
      "一份 PDF：簡歷＋3–5 個過去計畫（8 頁、10 MB 以內）",
      "一份 PDF：計畫提案 2 頁以內",
      "送出後要點 email 確認信啟用申請"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-21",
    "url": "https://www.zku-berlin.org/open-call/",
    "estNote": "2026 年徵件於 12/18 截止，依此推估下一次年度 Open Call；確切時程以官網為準",
    "reqNote": "以上為 2026 年徵件要求",
    "durationDays": [
      60,
      180
    ]
  },
  {
    "id": "talents-contemporains",
    "title": "Talents Contemporains 當代新秀競賽",
    "org": "Fondation François Schneider",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "瓦特維萊（Wattwiller）",
    "deadline": "2027-11-27",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "最多 7 位得主，各 €15,000（多版次攝影或影像作品 €8,000）並由基金會典藏；負擔得主展覽製作",
    "eligibility": "各國籍成年視覺藝術家，需有藝術學歷或專業背景，且近 5 年有持續的展覽、出版或駐村紀錄；攝影、錄像可投",
    "twEligible": "yes",
    "requirements": [
      "依第 16 屆：報名表、簽名的規章 PDF、身分證件影本",
      "簡歷 2 頁以內",
      "作品集 20 頁 A4 以內、30 MB",
      "創作意圖說明 2 頁以內",
      "3–5 張彩色圖（JPG，每張 5 MB 以內）",
      "錄像作品附片段（MOV/MP4）",
      "每人每年只能投 1 件作品或計畫"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.fondationfrancoisschneider.org/en/contemporary-talents-competition/contemporary-talents-competition-water-wattwiller/",
    "estNote": "2011 年起每年一屆，每屆主題不同；第 16 屆（水）2026/9/23–11/27 收件，依此推估",
    "anyMedium": true,
    "opensEst": "2027-09",
    "amount": "最高 €15,000"
  },
  {
    "id": "residency-2200",
    "title": "2200 新銳藝術家駐村",
    "org": "2200",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "CH",
    "place": "瑞士",
    "deadline": "2027-05-31",
    "status": "open",
    "fee": "unknown",
    "gives": [
      "money",
      "stay",
      "studio"
    ],
    "offers": "約 3 個月（10–14 週），工作室與住宿，每月 CHF 500，交通補助可討論",
    "eligibility": "新銳藝術家（剛畢業、在學或自學皆可），以視覺藝術為主；計畫需從駐地地點出發",
    "twEligible": "yes",
    "requirements": [
      "官網頁面底部的申請表單",
      "官網提到申請通常含聯絡資料、簡歷、作品集、計畫書與圖片",
      "計畫要從駐地地點出發"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-25",
    "url": "https://2200.ch",
    "deadlineNote": "官網：2027 年起每年 5/31 收秋冬梯次；11/30 收隔年 Flims 春夏梯次與 Furka 整季",
    "changed": "2026-12-03",
    "changeNote": "下一梯次（秋冬）2027/5/31 截止",
    "feeNote": "官網沒提到申請費",
    "results": "2027-06",
    "durationDays": [
      70,
      98
    ],
    "amount": "每月 CHF 500"
  },
  {
    "id": "wpp",
    "source": "picter",
    "title": "World Press Photo Contest 2027",
    "org": "World Press Photo Foundation",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "NL",
    "place": "阿姆斯特丹",
    "deadline": "2027-01-13",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "得獎 €1,000，年度照片再加 €10,000；全球巡展與年鑑",
    "eligibility": "專業新聞與紀實攝影師",
    "twEligible": "yes",
    "requirements": [
      "經 Picter 註冊並投件；新參賽者需審核專業身分（記者證、協會會員證明、攝影協會推薦信，或 2025–2026 年至少 1 件具名刊登證明）",
      "單張：2026 年拍攝",
      "組圖：4–10 張，攝於 2025–2026 年，至少 4 張攝於 2026 年",
      "長期計畫：24–30 張同一主題，至少跨 3 個年份，至少 6 張攝於 2026 年",
      "同一張照片只能投一種形式",
      "每張附英文圖說（翻譯者需附原文）",
      "入圍者需於 2027/1/22–2/12 提供相機原始檔",
      "禁止 AI 生成、生成式填補與 AI 放大；手機限一般拍攝模式"
    ],
    "prestige": 3,
    "checked": "2026-12-24",
    "url": "https://www.worldpressphoto.org/contest/2027",
    "dueTime": "13:00",
    "tz": "Europe/Amsterdam",
    "deadlineNote": "12/1 13:00 開放投件",
    "changed": "2026-11-30",
    "changeNote": "已正式公告",
    "results": "2027-04-08",
    "periodFrom": "2027-04-23",
    "periodNote": "4/8 公布得獎者、4/22 公布年度照片；阿姆斯特丹主展 2027/4/23 開幕，閉幕日未公布",
    "amount": "獎金 €1,000 起"
  },
  {
    "id": "pbm-dummy",
    "title": "PhotoBookMuseum Dummy Award",
    "org": "PhotoBookMuseum × MAS Matbaa",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "科隆",
    "deadline": "2027-01-31",
    "status": "open",
    "fee": "paid",
    "feeAmount": 44,
    "feeCurrency": "EUR",
    "feeNote": "€44＋郵資",
    "gives": [
      "show",
      "publish"
    ],
    "offers": "入圍書自 2027/4 起巡迴約 15 國 18 個場地；5 位得主：首獎由 MAS Matbaa 與 PhotoBookMuseum 全額製作出版，另 4 位獲 MAS Matbaa 印製 25% 補助；2028/3 公布得主",
    "eligibility": "使用攝影的國際藝術家、攝影師、平面設計師，不限年齡地區；需未出版（100 本以下自費出版或純數位出版可，含有 ISBN 者）；團體可投",
    "twEligible": "yes",
    "requirements": [
      "2026/11/3–2027/1/31 線上報名並付費（書籍、作者、帳單資料）",
      "報名時填規格（尺寸、裝幀、頁數）、簡短說明、封面圖",
      "寄 1 本實體 dummy 到科隆 PhotoBookMuseum，附列印的報名表",
      "入圍者需於公布後 3 週內再寄第二本",
      "dummy 不退還（可在報名時勾選自費退件）"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-25",
    "url": "https://dummyaward.org/dummy-award-2027/",
    "deadlineNote": "實體 dummy 需於 2027/2/17 前寄達科隆",
    "changed": "2026-11-30",
    "changeNote": "已正式公告",
    "results": "2027-03"
  },
  {
    "id": "langhua",
    "title": "浪花空間 國際藝術進駐",
    "org": "超級浪",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "宜蘭 羅東",
    "deadline": "2027-04-07",
    "status": "estimated",
    "estNote": "2027 年度於 2026/4/7 截止",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "住宿與創作空間；國際申請者機票補助最高 NT$25,000、國內補交通；每日生活費 NT$800；每組 8 週",
    "eligibility": "國內外藝術家、策展人、研究者；另有國內藝術系學生計畫",
    "twEligible": "yes",
    "requirements": [
      "依上屆：中英文駐村計畫",
      "簡歷",
      "作品集",
      "線上申請；學生另附在學證明"
    ],
    "prestige": 1,
    "checked": "2026-12-07",
    "url": "https://www.hyperwavemit.com/opencalls",
    "nat": "any",
    "amount": "每日 NT$800"
  },
  {
    "id": "luma-dummy",
    "title": "LUMA Rencontres Dummy Book Award",
    "org": "Les Rencontres d'Arles × LUMA",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "亞爾",
    "deadline": "2027-05-13",
    "status": "estimated",
    "estNote": "上屆 2026/3/11 開放、5/13 截止（郵戳為憑）",
    "fee": "free",
    "gives": [
      "money",
      "show",
      "publish"
    ],
    "offers": "€25,000 出版製作預算；入圍 dummy 於亞爾攝影節展出",
    "eligibility": "以攝影為主要媒材的專業攝影師或藝術家，不限年齡國籍，需有展覽或出版紀錄",
    "twEligible": "yes",
    "requirements": [
      "依上屆：線上報名（法文或英文）",
      "郵寄實體 dummy 到亞爾，材質、紙張、尺寸要接近成書",
      "每人 1 件未出版、未簽約的計畫",
      "國際寄件的關稅由申請者負擔，否則會被退件"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/luma-rencontres-dummy-book-award-2026",
    "opensEst": "2027-03",
    "amount": "製作費 €25,000"
  },
  {
    "id": "mack-debut",
    "title": "MACK 首本攝影書投稿",
    "org": "MACK",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "GB",
    "place": "倫敦",
    "deadline": "2027-05-31",
    "status": "estimated",
    "estNote": "上次投稿窗口 2026/5/1–5/31，只在窗口期間受理",
    "fee": "unknown",
    "gives": [
      "publish"
    ],
    "offers": "MACK 出版社的首本書投稿窗口",
    "eligibility": "尚未出版過書的藝術家",
    "twEligible": "yes",
    "requirements": [
      "依上次：email 寄 1 份 PDF（草稿編排）＋投稿表單",
      "主旨寫 Submission: 窗口名稱",
      "不接受 WeTransfer、Dropbox 等連結"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://mackbooks.co.uk/pages/submissions",
    "opensEst": "2027-05"
  },
  {
    "id": "tokas-curator",
    "title": "TOKAS 策展人駐村計畫",
    "org": "Tokyo Arts and Space",
    "type": "residency",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京",
    "deadline": "2027-06-16",
    "status": "estimated",
    "estNote": "2027 屆 2026/5/19–6/16 18:00（JST）收件，每年約 5–6 月徵件",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "研究駐村 1–3 個月；TOKAS 負擔機票、研究計畫費與單人住宿；不提供工作室，日本國內交通住宿另計",
    "eligibility": "國際策展人、藝評、文化研究者，不限年齡，3 年以上專業經驗，駐村期間不能是學生；不接受雙人申請",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：申請表 PDF（用 Adobe Reader 填寫，不可改字型）",
      "推薦信 2 封，由申請人從線上表單上傳",
      "作品集，從線上表單上傳"
    ],
    "prestige": 3,
    "checked": "2026-12-14",
    "url": "https://tokyoartsandspace.jp/en/archive/application/2026/20260430-319.html",
    "dueTime": "18:00",
    "tz": "Asia/Tokyo",
    "opensEst": "2027-05",
    "durationDays": [
      30,
      90
    ],
    "studentRule": "during"
  },
  {
    "id": "mondriaan-insideout",
    "title": "Mondriaan Fund × Inside-Out Art Museum 駐村",
    "org": "Mondriaan Fund",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "CN",
    "place": "北京",
    "deadline": "2027-08-27",
    "dueTime": "16:00",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "estNote": "2027 期於 2026/8/27 截止",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "3 個月；藝術家 €8,478、策展人 €5,622（交通、材料、生活），工作室與住宿由基金會直接支付",
    "eligibility": "視覺藝術家、策展人、藝術觀察者，經 Mondriaan Fund 申請",
    "twEligible": "nl",
    "twNote": "需以荷蘭為創作基地，Mondriaan Fund 通常不補助在學學生",
    "requirements": [
      "依上屆：經 Mondriaan Fund 線上申請，填寫希望駐村期間",
      "雙人組需各自申請",
      "需自付 10%（基金會自動扣除）",
      "完整清單見 Mondriaan Fund 駐村頁"
    ],
    "prestige": 2,
    "checked": "2026-12-14",
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/residency/inside-out-art-museum-beijing-china/",
    "periodNote": "2027 期為 2027/3/1–5/30 共 3 個月",
    "durationDays": [
      91,
      91
    ],
    "amount": "藝術家 €8,478"
  },
  {
    "id": "paris-aperture",
    "title": "Paris Photo–Aperture 攝影書獎",
    "org": "Paris Photo × Aperture",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "巴黎",
    "deadline": "2027-09-05",
    "status": "estimated",
    "estNote": "上屆 2026/6/10 開放、9/5 截止，6/10–7/10 早鳥價",
    "fee": "paid",
    "feeAmount": 30,
    "feeCurrency": "USD",
    "feeNote": "上屆首本攝影書 $30／本",
    "gives": [
      "money",
      "show"
    ],
    "offers": "首本攝影書獎 $10,000；共 35 本入圍於 Paris Photo 展出並國際巡展",
    "eligibility": "全球攝影師、藝術家、出版社、機構；需為已出版的書",
    "twEligible": "yes",
    "requirements": [
      "依上屆：寄送實體書",
      "報名表（出版資訊、製作名單、尺寸、印量、封面圖）"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://phmuseum.com/awards/2026-paris-photo-aperture-photobook-awards",
    "opensEst": "2027-06",
    "amount": "獎金 US$10,000"
  },
  {
    "id": "mmca-changdong",
    "title": "MMCA 昌洞國際駐村",
    "org": "韓國國立現代美術館",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "KR",
    "place": "首爾",
    "deadline": "2027-09-18",
    "dueTime": "18:00",
    "tz": "Asia/Seoul",
    "status": "estimated",
    "estNote": "2027 屆於 2026/9/18 截止",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio"
    ],
    "offers": "三期擇一（2027 屆：4/1–6/10、7/1–9/9、9/30–12/9），每期 1 位；免費工作室兼住宿、每月 KRW 1,200,000 津貼（全期約 KRW 3,600,000）；機票、餐費、材料、保險自付",
    "eligibility": "非韓國籍視覺藝術家，英文流利；曾參加 MMCA 駐村者不能申請",
    "twEligible": "yes",
    "requirements": [
      "依上屆：線上系統申請，不收 email",
      "簡歷 PDF（展覽、計畫、駐村、獲獎、學歷）",
      "作品集最多 10 件附圖說；影音檔 .avi 或 .mp4 每件 5 分鐘以內，不收網址",
      "藝術家陳述＋駐村計畫與預期成果 PDF",
      "署名推薦信 1 封（附推薦人 email 與電話）",
      "附件合計 20 MB 以內；入圍者需英文線上面試"
    ],
    "prestige": 3,
    "checked": "2026-12-07",
    "url": "https://www.mmca.go.kr/eng/pr/newsDetail.do?bdCId=202608270010567",
    "twNote": "官方說明以荷蘭或丹麥為基地的藝術家改走 Mondriaan Fund／丹麥藝術基金會的合作名額；以台灣身分申請不受影響",
    "durationDays": [
      71,
      71
    ],
    "flexible": true,
    "nat": "some",
    "natNote": "韓國籍不能申請"
  },
  {
    "id": "kg-select",
    "title": "KG+SELECT（京都國際攝影節衛星展評選）",
    "org": "KYOTOGRAPHIE / KG+",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "京都",
    "deadline": "2027-10-10",
    "status": "estimated",
    "estNote": "2027 屆 2026/8/20–10/10 23:59（JST）收件",
    "fee": "paid",
    "gives": [
      "money",
      "show"
    ],
    "offers": "約 10 組入選，各 JPY 200,000 製作費與約 20 m² 展區，在 KYOTOGRAPHIE 期間聯展；KG+SELECT Award 1 名 JPY 500,000 並於隔年 KYOTOGRAPHIE 正式單元個展",
    "eligibility": "不限年齡、職業、國籍、資歷；攝影或以攝影為基礎的個展提案（含影像、裝置），雙人或團體可，不限主題",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：線上表單申請，不收 email",
      "雙語文字：標題、展覽論述、簡介、網站",
      "約 4 × 5 m 白盒子的展覽配置計畫",
      "作品圖最多 20 張",
      "藝術家照片",
      "共享雲端資料夾連結"
    ],
    "prestige": 2,
    "checked": "2026-12-21",
    "url": "https://kgplus.kyotographie.jp/en/topics/30088/",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "feeAmount": 10000,
    "feeCurrency": "JPY",
    "feeNote": "不退費，含 KYOTOGRAPHIE 通行證 1 張",
    "opensEst": "2027-08"
  },
  {
    "id": "jimei-dummy",
    "title": "集美・阿爾勒 Dummy Book Award（紙上空間）",
    "org": "三影堂 Three Shadows",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "CN",
    "place": "廈門",
    "deadline": "2027-10-10",
    "status": "estimated",
    "estNote": "只查到 2023 屆（10/10 截止），近年是否續辦待確認",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "獎金 RMB 10,000（稅前）；入圍作品於集美・阿爾勒攝影節展出",
    "eligibility": "不限年齡國籍；作者本人投件，未出版的 dummy 或手工書",
    "twEligible": "yes",
    "requirements": [
      "依 2023 屆：先線上投件",
      "入圍後寄實體書到三影堂廈門攝影藝術中心"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://threeshadows.cn/jimei-arles/space-on-paper",
    "amount": "獎金 RMB 1 萬"
  },
  {
    "id": "angkor-workshops",
    "title": "Angkor Photo Workshops 吳哥攝影工作坊",
    "org": "Angkor Photo Festival & Workshops",
    "type": "workshop",
    "for": [
      "photo"
    ],
    "region": "sea",
    "country": "KH",
    "place": "暹粒",
    "deadline": "2027-10-15",
    "status": "estimated",
    "estNote": "吳哥攝影節目前暫停，第 22 屆工作坊 2027/1/23–29 於暹粒舉行，學員由各國校友委員會徵選，只開放部分國別；下一屆日期未公告",
    "fee": "free",
    "gives": [],
    "offers": "免學費；交通與住宿自付；結業作品於攝影節發表",
    "eligibility": "亞洲新銳攝影師，由各國委員會只審本國申請者",
    "twEligible": "check",
    "requirements": [
      "依上屆：全程英文進行",
      "需自備相機與筆電，全程待在暹粒",
      "依國別徵件表單申請；沒有國別徵件者 email 洽詢"
    ],
    "prestige": 2,
    "checked": "2026-12-24",
    "url": "https://angkor-photo.com/",
    "twNote": "2027 屆沒有台灣的國別徵件；官網說沒有委員會的國家可 email workshops@angkor-photo.com 洽詢",
    "changed": "2026-11-30",
    "changeNote": "改為自付交通住宿，國別徵件無台灣"
  },
  {
    "id": "moricaf-curator",
    "title": "MoriCAF 策展人駐村計畫",
    "org": "Mori Contemporary Art Foundation",
    "type": "residency",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京",
    "deadline": "2027-10-31",
    "dueTime": "18:00",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "estNote": "2027 屆於 2026/10/31 截止",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "駐村 1–3 個月（最長 90 天），研究日本當代藝術；提供住宿、來回機票、研究經費最高 JPY 200,000（含稅）；每年 3–4 位",
    "eligibility": "居住日本境外、與日本當代藝術有連結的策展人，5 年以上策展經驗，不限國籍年齡",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：英文申請表，含研究主題與說明 500 字以內、附過往策展計畫網址的作品集",
      "簡歷 PDF",
      "英文署名推薦信 1 封（A4 PDF），另需在表單填 2 位推薦人聯絡方式"
    ],
    "prestige": 2,
    "checked": "2026-12-07",
    "url": "https://mori-caf.jp/en-residency-program/curator-residency-program-2027-application-and-guidelines/",
    "results": "2027-01",
    "durationDays": [
      30,
      90
    ],
    "amount": "研究費 ¥20 萬"
  },
  {
    "id": "foam-talent",
    "title": "Foam Talent Call",
    "org": "Foam 攝影美術館",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "阿姆斯特丹",
    "deadline": "2027-11-15",
    "status": "estimated",
    "estNote": "雙年徵件，上屆 2025/10/1–11/16；12/21 查官網尚未公告下一屆日期，預計 2027 秋",
    "fee": "paid",
    "feeAmount": 30,
    "feeCurrency": "EUR",
    "feeNote": "上屆 €30",
    "gives": [
      "money",
      "travel",
      "show"
    ],
    "offers": "入選 €1,600＋旅費，Foam 雜誌 Talent 專刊與展覽",
    "eligibility": "職涯初期攝影師，不限年齡",
    "twEligible": "yes",
    "requirements": [
      "依上屆：兩組系列作品，各 8–10 張",
      "JPG，長邊至少 2000 px",
      "每組說明 2,000 字元以內",
      "簡要簡歷（PDF 或 2,000 字元以內）",
      "經 Picter 投件"
    ],
    "prestige": 3,
    "source": "picter",
    "checked": "2026-12-21",
    "url": "https://www.foam.org/talent",
    "opensEst": "2027-10",
    "amount": "€1,600"
  },
  {
    "id": "air-taipei",
    "title": "台北藝術進駐 AIR Taipei（國外出訪、國內進駐）",
    "org": "臺北市文化局・台北市文化基金會 藝術村營運部",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台北寶藏巖／國外合作駐村",
    "deadline": "2027-06-30",
    "dueTime": "11:59",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "2027 年度在 2026/6/30 中午截止，9 月底公告",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "國外出訪：合作機構的免費住宿與工作室、台灣來回經濟艙機票、創作補助 NT$10 萬（2027 年度出訪機構：TOKAS、MMCA 高陽、韓國虹梯、大邱藝術發電所、泰國 Silpakorn、加拿大魁北克、德國德勒斯登、瑞士 Atelier Mondial、澳洲 PICA、英國 Platform Asia＋East Street Arts）；國內進駐：寶藏巖工作室兼住宿、創作補助 NT$7.2 萬",
    "eligibility": "國際來訪：外籍藝術家；國外出訪：中華民國國籍成年人，限個人；國內進駐：中華民國國籍、3 年以上創作經驗、非在學（碩博士生可）；2024–2026 年受過該單位進駐獎助者不能申請；同年度只能選一類",
    "twEligible": "yes",
    "twNote": "本國籍看「國外出訪」或「國內進駐」，「國際來訪」限外籍",
    "requirements": [
      "依 2027 年度：線上申請表",
      "國外出訪：中英文簡歷、駐村計畫，並選定一間合作駐村機構",
      "國內進駐：中文簡歷與駐村計畫",
      "團體申請：6 頁以內 PDF，含成員姓名、簡歷、國籍與合作經驗，另附作品集"
    ],
    "prestige": 2,
    "changed": "2026-11-05",
    "changeNote": "補上 2027 年度簡章內容",
    "checked": "2026-12-14",
    "url": "https://www.artistvillage.org/",
    "studentRule": "check",
    "nat": "any",
    "natNote": "外籍請報「國際來訪」類"
  },
  {
    "id": "de-ateliers",
    "title": "De Ateliers 兩年工作室計畫",
    "org": "De Ateliers",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "阿姆斯特丹",
    "deadline": "2027-01-13",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "open",
    "fee": "paid",
    "gives": [
      "money",
      "studio"
    ],
    "offers": "兩年；每週與導師一對一工作室訪談、工作室與工坊、圖書館；可申請共享住宿與基本生活津貼",
    "eligibility": "各國、各領域的職涯初期視覺藝術家（含雙人），不需藝術學歷、無年齡上限；30 歲以上需說明為何屬職涯初期；曾在 Rijksakademie、Jan van Eyck 等荷蘭後學院機構駐村者不可申請；需良好英文",
    "twEligible": "yes",
    "requirements": [
      "線上表單四部分：個人資料與學歷、作品集與藝術家陳述、動機、檢查送出",
      "需良好英文（不需 IELTS 或 TOEFL 證明）",
      "30 歲以上需說明為何屬職涯初期",
      "第二輪審查重視藝術家陳述與動機"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-24",
    "url": "https://de-ateliers.nl/apply",
    "feeAmount": 65,
    "feeCurrency": "EUR",
    "feeNote": "€65 不退費；OECD DAC 低收入國家的國民且居住當地者免費",
    "results": "2027-03",
    "periodFrom": "2027-09",
    "periodTo": "2029-08",
    "periodNote": "兩年計畫，2027–2029 屆",
    "changed": "2026-12-07",
    "changeNote": "已正式公告",
    "deadlineNote": "評審約 2–3 個月，3 月底寄出面試邀請或婉拒信，7 月公布新成員",
    "durationDays": [
      730,
      730
    ]
  },
  {
    "id": "buchsenhausen",
    "title": "Büchsenhausen 藝術與理論研究金",
    "org": "Künstler:innenhaus Büchsenhausen",
    "type": "grant",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "AT",
    "place": "因斯布魯克",
    "deadline": "2028-01-31",
    "dueTime": "23:59",
    "tz": "Europe/Vienna",
    "status": "estimated",
    "estNote": "新任總監進行機構檢討，官方宣布 Fellowship 2026/27 暫停徵件，恢復時間未公布；暫依往年 1 月底截止推估 2028 年",
    "fee": "free",
    "gives": [
      "money",
      "travel",
      "studio"
    ],
    "offers": "至少 5 個月；研究金、製作預算、交流預算、交通補助、工作空間",
    "eligibility": "視覺與媒體藝術家、藝評、理論研究者、策展人",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "完整繳交清單見官網徵件頁",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://www.buchsenhausen.at/en/fellowship-program/call-for-application/",
    "changed": "2026-11-30",
    "changeNote": "2026/27 暫停徵件"
  },
  {
    "id": "rijksakademie",
    "title": "Rijksakademie 駐村",
    "org": "Rijksakademie van beeldende kunsten",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "阿姆斯特丹",
    "deadline": "2027-02-01",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "open",
    "fee": "paid",
    "gives": [
      "money",
      "studio"
    ],
    "offers": "2028 年 1–12 月駐村，可延長一年；年津貼 €21,600、工作預算 €2,500、個人工作室、技術與理論顧問、工坊與圖書館、平價午晚餐、簽證與住宿協助（2027 數據）",
    "eligibility": "各國、各領域藝術家；不需藝術學歷，建議有 2–3 年獨立創作經驗，BA/MA 畢業後一般建議滿 2 年再申請；曾在 Jan van Eyck 或 De Ateliers 駐村者不可；最多申請 3 次；無年齡限制",
    "twEligible": "yes",
    "requirements": [
      "HEIapply 線上表單（1/1 開放，建議截止前 3 天完成 50% 以便取得技術協助）",
      "作品圖片與作品說明",
      "書面陳述與動機",
      "自我介紹影片",
      "簡歷（雙人或團體每人一份，另附合作說明）",
      "需能以英文溝通（不需語言檢定）"
    ],
    "reqNote": "張數、影片長度與字數上限只列在線上表單",
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://rijksakademie.nl/en/residency-apply/apply",
    "deadlineNote": "2027/1/1 00:00 開放線上申請",
    "changed": "2026-11-30",
    "changeNote": "已正式公告",
    "feeAmount": 60,
    "feeCurrency": "EUR",
    "feeNote": "申請費 €60 不退費，OECD DAC 名單國家居民免；入選後每年參加費 €1,875，並需協助募集約 €20,000 年度獎助",
    "periodFrom": "2028-01",
    "periodTo": "2028-12",
    "durationDays": [
      365,
      730
    ],
    "amount": "年津貼 €21,600"
  },
  {
    "id": "de-appel",
    "title": "de Appel 策展人培訓計畫",
    "org": "de Appel",
    "type": "workshop",
    "for": [
      "curator"
    ],
    "region": "eu",
    "country": "NL",
    "place": "阿姆斯特丹（含移地）",
    "deadline": "2027-03-01",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "estNote": "2027/28 屆截至 12/21 官網尚未公告；2026/27 屆於 2026/3/1 23:59 CET 截止，4/14–15 面試，2026/10/19 開始到 2027/7 底，5–6 人",
    "fee": "unknown",
    "gives": [],
    "offers": "10 個月的集體策展計畫，以阿姆斯特丹為基地並移地研究",
    "eligibility": "策展人、製作人、文化工作者、藝術家、團體與研究者，對集體實踐、機構實驗與社會參與式策展有興趣",
    "twEligible": "yes",
    "requirements": [
      "依上屆：一份英文 PDF，檔名 YourName_CP",
      "申請表",
      "簡歷與策展作品集",
      "2 封書面推薦（前導師、同事或社群成員）",
      "入圍者 4 月面試"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-21",
    "url": "https://www.deappel.nl/en/curatorial-programme/566-take-part",
    "feeNote": "依 2026/27 屆：學費 €5,000（工作坊、顧問、移地考察與旅費由 de Appel 負擔）；官網未提申請費"
  },
  {
    "id": "pier2-air",
    "title": "駁二藝術家進駐 PAIR",
    "org": "高雄市政府文化局 駁二藝術特區",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "高雄",
    "deadline": "2027-07-05",
    "status": "estimated",
    "estNote": "2027 年度於 2026/6/1 公告、7/5 截止，10/2 公布 13 位入選",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "60–90 天；工作室與住宿、來回經濟艙機票或高鐵、每日生活費 NT$800、材料費最高 NT$35,000、專案經理協助",
    "eligibility": "各國籍藝術家或 2 人團體，2 年以上創作經驗，跨領域皆可；學生需為研究所以上；需中級英文溝通能力",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "上屆繳交清單未查到，請看 pier2air.tw",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://pier2air.khcc.gov.tw/en",
    "opensEst": "2027-06",
    "durationDays": [
      60,
      90
    ],
    "studentRule": "graduate",
    "nat": "any",
    "amount": "每日 NT$800"
  },
  {
    "id": "jimei-curatorial",
    "title": "集美・阿爾勒 攝影與影像策展人獎",
    "org": "三影堂 Three Shadows × Jimei × Arles",
    "type": "award",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "CN",
    "place": "廈門・北京",
    "deadline": "2027-08-31",
    "dueTime": "12:00",
    "tz": "Asia/Shanghai",
    "status": "estimated",
    "estNote": "2024 屆於 8/31 截止，2024 年由台灣策展人林怡寧、楊佳璇獲獎；官網未查到 2025、2026 屆徵件，是否續辦待確認",
    "fee": "free",
    "gives": [
      "money",
      "travel",
      "show"
    ],
    "offers": "首獎 RMB 100,000（稅前）＋隔年於三影堂北京等地展出；入圍者於集美・阿爾勒發表、受邀北京工作坊（補交通）",
    "eligibility": "中國大陸、港澳、台灣的策展人與研究者，個人或 2 人團隊；提案以攝影、動態影像為主，未曾公開展出",
    "twEligible": "yes",
    "requirements": [
      "依 2024 屆：中英文策展提案",
      "執行時程、學術或公共活動規劃、預算",
      "1–2 個過往展覽或評論範例",
      "策展人簡介",
      "身分證影本",
      "email 寄 capmi@threeshadows.cn，附件 100 MB 以內"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://threeshadows.cn/jimei-arles/curatorial-award/2024-open-call",
    "nat": "some",
    "natNote": "限中國大陸、港澳、台灣",
    "amount": "首獎 RMB 10 萬",
    "photocur": true
  },
  {
    "id": "smith-grant",
    "title": "W. Eugene Smith 人道攝影獎助（含學生組）",
    "org": "W. Eugene Smith Memorial Fund",
    "type": "grant",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "線上投件",
    "deadline": "2027-10-12",
    "dueTime": "23:59",
    "tz": "America/New_York",
    "status": "estimated",
    "estNote": "2026 屆 7/1 開放、10/12 截止，12/15 公布",
    "fee": "paid",
    "feeAmount": 50,
    "feeCurrency": "USD",
    "feeNote": "一般組 US$50；學生組 US$10，可透過合作單位申請減免",
    "gives": [
      "money"
    ],
    "offers": "一般組 US$30,000 獎助一名，另 2 名各 US$10,000；學生組 US$5,000（2026 年給 2 名學生）",
    "eligibility": "18 歲以上專業攝影師，國籍不限；在學者可改報學生組，兩組只能擇一",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：簡介 1,500 字元以內",
      "簡歷 2,000 字元以內或 PDF（選填）",
      "計畫說明 2,000 字元以內",
      "計畫提案 3,000 字元以內，寫清楚經費用途",
      "最多 40 張代表作品；新計畫可放舊作但要標明，不收 AI 生成影像",
      "學生組：第 40 張放有效學生證"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-11-30",
    "url": "https://www.smithfund.org/eugene-smith-grant",
    "opensEst": "2027-07",
    "amount": "首獎 US$30,000"
  },
  {
    "id": "young-portfolio",
    "title": "清里攝影美術館 Young Portfolio 購藏計畫",
    "org": "清里攝影美術館 K*MoPA",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "山梨縣清里",
    "deadline": "2027-03-10",
    "status": "estimated",
    "estNote": "第 31 屆（2026）第一階段 2/10–3/10 收數位檔，官方說明這屆比往年晚開始；美術館長期休館準備遷往河口湖，第 31 屆展覽 2027 年 1 月在東京舉行，12/21 查官網第 32 屆尚未公告",
    "fee": "free",
    "feeNote": "免報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "美術館購藏年輕攝影師的作品並展出（第 30 屆購藏 104 件），每年都可再申請",
    "eligibility": "35 歲以下攝影師，國籍不限（2026 屆放寬到 36 歲）",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：第一階段用 Google 表單上傳最多 30 件作品的數位檔",
      "第二階段（入圍者）：寄送所有作品的實體照片，入選後不接受重印"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-21",
    "url": "https://www.kmopa.com/yp_entry/lang/",
    "opensEst": "2027-02"
  },
  {
    "id": "acac-aomori",
    "title": "青森 ACAC 國際藝術中心 駐村計畫",
    "org": "青森公立大學國際藝術中心 ACAC",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "青森",
    "deadline": "2027-04-10",
    "dueTime": "17:00",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "estNote": "2026 屆 2/25–4/10 17:00（日本時間）收件，核心駐村期 10/9–12/9（可延為 9/15–12/15）；2027 屆尚未公告",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "秋季駐村核心期約 61 晚（可延到 91 晚），分創作者與中介者（研究、策展）兩組；免費工作室與單人房、海外居住者旅費上限 JPY 300,000、每晚日支 JPY 2,400、創作者製作費 JPY 300,000；期末成果展",
    "eligibility": "藝術家、策展人、研究者，不限背景與類型；能用英文或日文溝通；國內外約各 2 名",
    "twEligible": "yes",
    "requirements": [
      "依 2025 屆：線上申請表（Google 表單）",
      "作品集，最多 5 件作品",
      "先讀 Program Overview and Application Guidelines"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://acac-aomori.jp/",
    "opensEst": "2027-02",
    "durationDays": [
      61,
      91
    ],
    "amount": "製作費 ¥30 萬"
  },
  {
    "id": "bellagio",
    "title": "洛克菲勒基金會 Bellagio Center 駐村",
    "org": "The Rockefeller Foundation",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "IT",
    "place": "義大利科莫湖",
    "deadline": "2027-03-31",
    "status": "estimated",
    "estNote": "2027 年度駐村在 2026 年 3 月收意向書（EOI），5 月通知入圍者寫完整申請；確切日期以官網為準",
    "fee": "free",
    "gives": [
      "stay",
      "travel",
      "studio"
    ],
    "offers": "科莫湖畔 26 天駐村，含食宿與工作空間，視需要補助旅費；每梯最多 14 人",
    "eligibility": "各領域皆可（含藝術），計畫要有明確的社會影響與公共效益；特別關注糧食、健康、氣候與發展、AI 等議題",
    "twEligible": "check",
    "twNote": "官網沒有寫國籍限制",
    "requirements": [
      "依 2026 年：第一階段線上提交意向書（EOI）",
      "入圍後提交完整申請",
      "專家審查後面談"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://residency.rockefellerfoundation.org/",
    "opensEst": "2027-03",
    "durationDays": [
      26,
      26
    ]
  },
  {
    "id": "taipei-art-awards",
    "title": "臺北美術獎",
    "org": "臺北市立美術館",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺北",
    "deadline": "2027-06-18",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "2026 屆 5/4–6/18 線上報名，展期 2026/10/24–2027/2/14",
    "fee": "unknown",
    "gives": [
      "money",
      "show"
    ],
    "offers": "首獎 1 名 NT$55 萬（北美館得為首獎規劃個展）；優選最多 5 名各 NT$12 萬；入選作品於北美館展出並收錄專輯",
    "eligibility": "具中華民國國籍或在臺居留證；團體需半數以上具國籍；媒材、尺寸不限，收近兩年完成的作品（2026 屆收 2024 年以後）",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：先加入會員再線上報名",
      "個人資料：最高學歷、展歷、獲獎紀錄",
      "創作理念 1,000 字以內",
      "作品資料：名稱、媒材、尺寸、創作年代與作品展示構想",
      "靜態圖檔 JPG 最多 10 個，每張 3MB 以內",
      "影片、聲音或數位作品以 Vimeo 或 YouTube 連結登錄",
      "通過初審者參加複審口頭簡報（說明 5 分鐘、詢答 8 分鐘）"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://taa.tfam.museum/",
    "anyMedium": true,
    "opensEst": "2027-05",
    "nat": "tw-res",
    "amount": "首獎 NT$55 萬"
  },
  {
    "id": "tfam-solo",
    "title": "北美館 TFAM 年度個展徵件",
    "org": "臺北市立美術館",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺北",
    "deadline": "2027-04-30",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "2027 年度展覽的徵件在 2026/3/2–4/30 收件、7 月底公告",
    "fee": "unknown",
    "gives": [
      "money",
      "show"
    ],
    "offers": "約選 4 案在北美館辦個展；展覽製作費最高 NT$40 萬、專輯印製最高 NT$10 萬",
    "eligibility": "具中華民國國籍或居留證（含就業金卡）；團體需半數以上具國籍；近 5 年入選過北美館徵件者不能申請；不收畢業展與策展人主題展",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應繳資料見 ea.tfam.museum 徵件簡章",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.tfam.museum/News/News_page.aspx?id=2062&ddlLang=zh-tw",
    "anyMedium": true,
    "opensEst": "2027-03",
    "nat": "tw-res",
    "amount": "製作費 NT$40 萬"
  },
  {
    "id": "kaohsiung-award",
    "title": "高雄獎",
    "org": "高雄市立美術館",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "高雄",
    "deadline": "2027-10-31",
    "status": "estimated",
    "estNote": "2027 屆於 2026/10/1–10/31 收件，12/7 公布初審，通過者 2027/1/7–1/10 送件",
    "fee": "unknown",
    "gives": [
      "money",
      "show"
    ],
    "offers": "高雄獎 3 名各 NT$50 萬；評審特別獎 5 名各 NT$10 萬；另有書法篆刻、環境永續特別獎各 NT$10 萬；初審約 25 名入選獎各 NT$3 萬；入選者於高美館展出",
    "eligibility": "具中華民國國籍，或持有在臺居留簽證的個人或團體；五類擇一報名：書寫／書畫、繪畫／版次、空間／裝置、影像／科技媒體、計畫型／跨領域",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應繳資料見 awardkmfa.org.tw 徵件簡章",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://awardkmfa.org.tw",
    "anyMedium": true,
    "opensEst": "2027-10",
    "nat": "tw-res",
    "amount": "首獎 NT$50 萬"
  },
  {
    "id": "terrada-art-award",
    "via": "artit",
    "title": "TERRADA ART AWARD 2027",
    "org": "寺田倉庫",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京天王洲 WHAT MUSEUM（入圍展）",
    "deadline": "2027-02-19",
    "dueTime": "18:00",
    "tz": "Asia/Tokyo",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章沒提到報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "5 組入圍，各 ¥300 萬製作費，在 WHAT MUSEUM 辦入圍展（展出費用從中支付，剩餘算獎金，超出自付）。另有最高 ¥30 萬的下一件作品研究補助、¥10 萬 PIGMENT TOKYO 商品、兩年免費作品倉儲",
    "eligibility": "國籍不限，但要能用日文溝通；報名開始時 18 歲以上未滿 45 歲；至少有一次公開發表；沒入圍過。每人或每組限投一件",
    "twEligible": "yes",
    "twNote": "要能用日文溝通；入圍者須出席 2028 年 3–5 月入圍展（含佈撤展）與頒獎",
    "requirements": [
      "線上表單：姓名、年齡、學歷等基本資料、代表作圖片與作品類型",
      "影片（檔案，或 YouTube、雲端連結）",
      "簡歷、自述、作品集、報導等，一定要用官方範本，否則取消資格",
      "表單不能中途儲存，3 小時逾時，送出後不能改",
      "入圍展至少要有一件新作"
    ],
    "prestige": 2,
    "added": "2026-12-15",
    "checked": "2026-12-25",
    "periodFrom": "2028-04-07",
    "periodTo": "2028-05-07",
    "url": "https://www.terradaartaward.com/ja/",
    "anyMedium": true,
    "results": "2027-10-13",
    "periodNote": "初審 2027/5/20 公布，展覽計畫 7/12 前交",
    "amount": "製作費 ¥300 萬"
  },
  {
    "id": "bug-art-award",
    "via": "artit",
    "title": "第 5 屆 BUG Art Award",
    "org": "BUG（Recruit Holdings）",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京 BUG（入圍展）",
    "deadline": "2027-02-17",
    "dueTime": "17:00",
    "tz": "Asia/Tokyo",
    "deadlineNote": "1/20 10:00 開放報名",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "6 組入圍各 ¥20 萬製作費加 ¥5 萬宣傳費並參加聯展（每組約 9 m²，東京圈以外補交通）；首獎 1 組隔年個展，製作與佈撤展最高 ¥300 萬，另有藝術家費",
    "eligibility": "創作活動 1 到 10 年（自行認定）；個人或團體；國籍不限，但信件往來與面審都用日文（可自費帶口譯）；要能出席所有必到日期",
    "twEligible": "yes",
    "twNote": "審查全程日文，可自費帶口譯",
    "requirements": [
      "展覽計畫（含作品資訊與配置），A4 直式 PDF 最多 3 頁",
      "代表作品圖 1 張（JPEG，3 MB 以內）",
      "陳述 800 字元以內",
      "選填：作品集 A4 PDF 最多 10 頁、影片最多 3 支（YouTube 或 Vimeo）；PDF 合計 30 MB 以內"
    ],
    "prestige": 2,
    "added": "2026-12-15",
    "checked": "2026-12-15",
    "url": "https://bug.art/award/bug-art-award-5/",
    "anyMedium": true,
    "amount": "製作費 ¥20 萬"
  },
  {
    "id": "apexart-intl",
    "via": "ikt",
    "title": "apexart International Open Call（群展提案）",
    "org": "apexart",
    "type": "opencall",
    "for": [
      "curator"
    ],
    "region": "global",
    "country": "WW",
    "place": "提案者選定的城市（紐約以外）",
    "deadline": "2027-03-01",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "5 個獲選提案各約 US$10,000 展覽預算，加 apexart 團隊協助借展與運輸，列入 2027–28 年度展覽",
    "eligibility": "策展人、藝術家、寫作者等都可提，不限地點與經歷；500 字以內的群展概念提案；展覽地點需是提案者去過的城市",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "往年是 500 字群展提案；2027 年的表單 2 月 1 日上線",
    "prestige": 2,
    "added": "2026-12-15",
    "checked": "2026-12-21",
    "url": "https://apexart.org/opencalls.php",
    "estNote": "官網目前只列紐約場；彙整站 artdeadline 引述下一輪國際場為 2027/2/1–3/1，往年也都是 2 月整個月收件",
    "opensEst": "2027-02",
    "amount": "預算 US$10,000"
  },
  {
    "id": "ntcam-annual",
    "title": "新北市美術館 NTCAM 年度申請展",
    "org": "新北市美術館",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "新北鶯歌",
    "deadline": "2027-10-15",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "2026 年度展覽在 2025/7/14–10/15 收件、11 月底公告；2026 年徵件平台未見 2027 年度申請展，下一屆時間未定",
    "fee": "unknown",
    "feeNote": "簡章沒有提到申請費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "製作費最高 NT$50 萬（創作、製作、文宣、攝影紀錄、教育推廣）；6A 展覽室分隔使用，每檔約 109 坪，展期約 12 週",
    "eligibility": "中華民國國籍或有效居留證（含就業金卡）；團體半數以上具國籍；每人每年限一件；不收機關學校、社團聯展、畢業展；不限媒材，鼓勵實驗與跨領域",
    "twEligible": "yes",
    "requirements": [
      "依 2026 年度：基本資料（學歷、展歷、獲獎）",
      "展覽計畫：概念、作品展示構想、空間規劃圖",
      "作品圖 JPG 每張 5 MB 以下；影音 3 分鐘精簡版，附 Vimeo 或 YouTube 連結",
      "參考資料合併為一個 PDF，5 MB 以下"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://admin.ntcart.museum/Upload/E2507006/detail/TW/file/2026NTCAM年度申請展簡章.pdf",
    "anyMedium": true,
    "opensEst": "2027-07",
    "nat": "tw-res",
    "amount": "製作費 NT$50 萬"
  },
  {
    "id": "ontheroad-space",
    "title": "On The Road 藝術空間 年度展覽徵件",
    "org": "攝影之路影像工作室",
    "type": "venue",
    "for": [
      "photo",
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "高雄鹽埕",
    "deadline": "2027-08-31",
    "status": "estimated",
    "estNote": "2027 年度在 2026/8/31 截止、9/10 公布；每檔 4 到 6 週",
    "fee": "free",
    "feeNote": "公告沒有列場租或報名費；文宣設計與運費自付，代售抽成 30%",
    "gives": [
      "show"
    ],
    "offers": "提供展場、行政人員、燈光音響、展前與展期網路宣傳，以及一場講座或座談場地",
    "eligibility": "從事創作或策展的個人或團體，不限年齡、國籍與媒材，歡迎實驗性作品",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：申請人基本資料表",
      "展覽申請計畫書",
      "作品清冊至少 10 件，JPEG 72 dpi、長邊 2000 像素（聯展每人至少 3 件）",
      "參展名冊（聯展與策展）與展覽同意書",
      "資料存光碟，掛號寄到高雄市鹽埕區大勇路 64 號 3 樓"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-11-05",
    "url": "https://artemperor.tw/resources/978",
    "anyMedium": true,
    "nat": "any",
    "photocur": true
  },
  {
    "id": "soulangh-air",
    "title": "蕭壠文化園區 駐村藝術家甄選",
    "org": "臺南市政府文化局",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台南佳里",
    "deadline": "2027-08-31",
    "status": "estimated",
    "estNote": "2027 年駐村在 2026/7/1–8/31 收件（延長至 9/10 23:59）、11 月公告；駐村期 3 月到 10 月之間",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "offers": "最多 90 天：藝術家套房、共用工作室與一間展館；生活費每天 NT$800、展覽製作費每天 NT$200；材料與展演費上限 NT$15 萬由園區代購",
    "eligibility": "國內外藝術家，類別不限，要能用中文或英文溝通；只有藝術家本人能住宿舍",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：線上報名",
      "個人簡歷與駐村計畫（需要助手要先說明）",
      "至少一封推薦信，推薦人親筆簽名，截止前上傳",
      "三個志願進駐日期、器材清單與材料清單",
      "駐村要辦成果展演，加一場親子工作坊或工作室開放日"
    ],
    "prestige": 1,
    "added": "2026-11-06",
    "checked": "2026-12-14",
    "url": "https://air-culture.tainan.gov.tw/",
    "opensEst": "2027-07",
    "durationBands": [
      "中期"
    ],
    "nat": "any",
    "amount": "每日 NT$1,000"
  },
  {
    "id": "aperture-portfolio",
    "title": "Aperture Portfolio Prize 2027",
    "org": "Aperture",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "線上投件（經 Picter）",
    "deadline": "2027-01-06",
    "dueTime": "17:00",
    "tz": "America/New_York",
    "status": "open",
    "fee": "paid",
    "feeAmount": 110,
    "feeCurrency": "USD",
    "feeNote": "不收報名費，但必須是 Aperture 紙本雜誌訂戶（國際 US$110／年），訂閱要涵蓋到 2027 春季 266 期；早鳥優惠已於 12/6 結束",
    "gives": [
      "money",
      "show"
    ],
    "offers": "首獎刊登於 Aperture 雜誌、US$5,000 與 US$1,000 MPB 禮券；4 位入圍各 US$1,000 並在 aperture.org 專題介紹；5 位決選 2027 年 4 月在紐約 AIPAD 攝影博覽會聯展",
    "eligibility": "不限國籍與年齡；限紙本訂戶（數位訂閱不算）；近三年被 Aperture 刊登過的作品不能投；評審看近五年的作品；AI 生成影像要標明",
    "twEligible": "yes",
    "requirements": [
      "雜誌訂戶帳號",
      "10–15 張 JPEG，長邊至少 3,000 像素，附作品資訊",
      "作品陳述 1,500 字元以內",
      "簡歷 2,000 字元以內或一頁 PDF",
      "個人簡介 1,500 字元以內"
    ],
    "results": "2027-03",
    "periodFrom": "2027-04",
    "periodTo": "2027-04",
    "periodNote": "3 月公布入圍、4 月在 AIPAD 公布首獎並展出",
    "prestige": 3,
    "source": "picter",
    "added": "2026-11-18",
    "checked": "2026-12-24",
    "url": "https://aperture.org/calls-for-entry/portfolio-prize/",
    "amount": "首獎 US$5,000"
  },
  {
    "id": "belfast-photo",
    "title": "Belfast Photo Festival 2027 Open Submission",
    "org": "Belfast Photo Festival",
    "type": "opencall",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "GB",
    "place": "北愛爾蘭 貝爾法斯特",
    "deadline": "2027-02-05",
    "dueTime": "23:59",
    "tz": "Europe/London",
    "status": "open",
    "fee": "paid",
    "feeAmount": 26,
    "feeCurrency": "GBP",
    "feeNote": "每件 £26；12/11 23:59 GMT 前早鳥 £22；每件分開付費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "10–15 位入選在 2027 年貝爾法斯特攝影節展出；Spotlight Award £2,000（評審可分給多人）、Spotlight 專訪、英國皇家攝影學會一年會籍、三次導師諮詢，可能有旅費補助；另有瑞士 Photo Schweiz 合作展",
    "eligibility": "攝影或鏡頭媒材創作者，不限國籍，16 歲以上（16、17 歲需監護人同意）；主題不限",
    "twEligible": "yes",
    "requirements": [
      "一件計畫 1–15 張（裝置照也算在內）",
      "攝影書以 PDF 校樣＋封面圖投件",
      "使用生成式 AI 需聲明",
      "經 Picter 線上投件，可投多件，每件分開付費",
      "入選攝影書需專業印製並於 2027/5/1 前寄達主辦單位"
    ],
    "prestige": 2,
    "source": "picter",
    "added": "2026-11-18",
    "checked": "2026-12-24",
    "url": "https://www.belfastphotofestival.com/open-submission-2027",
    "results": "2027-03",
    "periodFrom": "2027-06-03",
    "periodTo": "2027-06-27",
    "periodNote": "2027/3 底或 4 月初 email 通知結果；攝影節 6/3–27",
    "amount": "獎金 £2,000"
  },
  {
    "id": "chico-review",
    "title": "The Chico Review 攝影書營與出版獎",
    "org": "Charcoal Book Club",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "美國蒙大拿 Chico Hot Springs",
    "deadline": "2027-12-06",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 65,
    "feeCurrency": "USD",
    "feeNote": "依 2027 屆：會員 US$25、非會員 US$50、11/29 後晚鳥 US$65；入選後學費 US$5,450 與住宿每晚 US$70–250 需自付（有全額、半額與部分學費獎學金）",
    "gives": [
      "publish"
    ],
    "offers": "依 2027 屆：評審選 80 人參加七天攝影書營，與 25 位以上的攝影師、出版人、策展人工作，含 10 場正式作品審閱；首獎 Charcoal Publishing Prize 由 Charcoal Book Club 出版並全球發行；另有全額、半額與部分學費獎學金",
    "eligibility": "不限國籍，題材不限，看完整、有說服力的作品系列",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "檔案規格與張數見 site.picter.com/chico-review-2027",
    "prestige": 2,
    "source": "picter",
    "added": "2026-11-18",
    "checked": "2026-12-14",
    "url": "https://site.picter.com/chico-review-2027",
    "estNote": "每年舉辦（2025、2026、2027 屆）；2027 屆晚鳥收件 2026/12/6 截止（Picter 顯示 12/7 08:00 UTC），依此推估下一屆"
  },
  {
    "id": "dergreif-guestroom-sarajevo",
    "title": "Der Greif Guest Room：Aida Redžepagić & Jelena Janković「Keep Dancing」",
    "org": "Der Greif × Sarajevo Photography Festival",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "線上展覽（dergreif.org）；可能於 2027 塞拉耶佛攝影節放映",
    "deadline": "2027-01-01",
    "dueTime": "23:59",
    "tz": "Europe/Berlin",
    "status": "open",
    "fee": "paid",
    "feeNote": "自願捐款制，建議 €10；付不起可寄信到 voucher-guestroom@dergreif.org 申請 50% 或全額減免碼",
    "gives": [
      "show"
    ],
    "offers": "客座策展人（塞拉耶佛攝影節創辦人暨總監 Aida Redžepagić 與節目總監 Jelena Janković）選件，在 Der Greif 網站 Guest Room 線上展出，入選作品有機會在 2027 塞拉耶佛攝影節正式節目中放映；主題為以藝術抵抗常規、堅持發聲（從搖滾、龐克、嘻哈到銳舞文化）",
    "eligibility": "攝影創作者，個人或社會議題、紀實或實驗手法皆可；官方頁未列國籍限制；曾入選 Der Greif 其他徵件的影像不能再投",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "張數、檔案格式與文字長度官方頁未寫，見 Picter 投件頁；獎學金金額與公布日也未寫",
    "prestige": 2,
    "url": "https://site.picter.com/guest-room-aida-redzepagic-jelena-jankovic",
    "added": "2026-12-10",
    "checked": "2026-12-24",
    "source": "picter"
  },
  {
    "id": "dergreif-pulse",
    "title": "Der Greif Pulse 主題徵件「Comic Relief」",
    "org": "Der Greif",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "線上展覽（dergreif.org）",
    "deadline": "2027-01-04",
    "dueTime": "23:59",
    "tz": "Europe/Berlin",
    "status": "open",
    "fee": "paid",
    "feeNote": "自願捐款制，建議 €10；付不起可寄信申請 50% 或全額減免碼",
    "gives": [
      "show"
    ],
    "offers": "在 Der Greif Pulse 單元線上展出；參加由 Der Greif 主持的線上同儕評圖；可能受邀加入 Der Greif Studio 代理（銷售與委託）；主題為幽默、反諷與意外",
    "eligibility": "鏡頭媒材藝術家，攝影與影片皆可，不限國籍",
    "twEligible": "yes",
    "requirements": [
      "攝影或影片作品，主題為幽默、反諷與玩心"
    ],
    "reqNote": "張數、檔案格式與文字長度官方頁未寫，見 Picter 投件頁",
    "prestige": 1,
    "url": "https://site.picter.com/comic-relief",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "results": "2027-01",
    "periodFrom": "2027-01",
    "periodTo": "2027-01",
    "periodNote": "Picter 顯示截止延至 2027/1/4 23:59（柏林時間），結果與線上展出約在 1 月後",
    "changed": "2026-12-14",
    "changeNote": "延期至 1/4"
  },
  {
    "id": "dergreif-belgrade",
    "title": "Der Greif × 貝爾格勒攝影月「Reborn」放映徵件",
    "org": "Der Greif × Belgrade Photo Month",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "塞爾維亞 貝爾格勒（Belgrade Photo Month 放映）",
    "deadline": "2027-02-10",
    "dueTime": "23:59",
    "tz": "Europe/Berlin",
    "status": "open",
    "fee": "paid",
    "feeNote": "自願捐款制，建議 €15；付不起可寄信申請 50% 或全額減免碼",
    "gives": [
      "show"
    ],
    "offers": "入選計畫在 2027 年 5 月貝爾格勒攝影月的主放映活動播映，並有機會在 dergreif.org 線上專題刊出；主題「Reborn」：轉變與延續",
    "eligibility": "任何攝影類型或實驗取徑的藝術家，不限國籍",
    "twEligible": "yes",
    "requirements": [
      "鏡頭媒材作品或影像敘事，與主題 Reborn 相關"
    ],
    "reqNote": "張數、影片長度與文字長度官方頁未寫，見 Picter 投件頁",
    "prestige": 1,
    "periodFrom": "2027-05",
    "periodTo": "2027-05",
    "url": "https://site.picter.com/der-greif-x-belgrade-photo-month-reborn-screening",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "results": "2027-04"
  },
  {
    "id": "revelat",
    "title": "Revela't 2027 類比攝影節計畫徵件（主題 Timeless）",
    "org": "Revela't 類比攝影節",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "ES",
    "place": "西班牙 加泰隆尼亞（Revela't 攝影節）",
    "deadline": "2026-12-31",
    "dueTime": "23:59",
    "tz": "Europe/Madrid",
    "status": "open",
    "fee": "paid",
    "feeAmount": 22,
    "feeCurrency": "EUR",
    "feeNote": "Revela't 之友 €11",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "選 3 件計畫：1 件 €1,000、2 件各 €500，作為作品製作或運輸費，並在 Revela't 2027 展出；另有主週末方案（€100 旅費補助、兩晚住宿、全通證、專業會面）",
    "eligibility": "類比攝影（底片、歷史或另類工藝、類比與數位混合流程），系列需已完成或進展充分，不限國籍",
    "twEligible": "yes",
    "requirements": [
      "10–15 張影像",
      "計畫自述，說明與主題 Timeless 的關係",
      "經 Picter 投件"
    ],
    "reqNote": "影像尺寸、格式與字數本屆頁面未寫（2026 屆為長邊 1,500 像素 JPG、簡介 1,500 字元、計畫說明 2,500 字元）",
    "prestige": 1,
    "results": "2027-01-31",
    "periodNote": "1/10 公布入圍、1/31 公布得獎",
    "url": "https://revela-t.cat/en/open-call-2027/",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "changed": "2026-12-21",
    "changeNote": "延期至 12/31（Picter 投件頁已改，官網仍寫 12/20）",
    "amount": "€500 到 1,000"
  },
  {
    "id": "luis-ferreira-alves",
    "title": "Luis Ferreira Alves 國際攝影獎第二屆：當代建築觀看",
    "org": "波多市政府 × Cityscopio",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "PT",
    "place": "葡萄牙 波多",
    "deadline": "2027-01-01",
    "dueTime": "23:59",
    "tz": "Europe/Lisbon",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "首獎 €10,000、二獎 €4,000、三獎 €1,500 器材券（另有限葡萄牙人的新銳獎 €1,500 器材券）；得獎、特別提及與決選作品於 2027 年 7 月展出並收錄於畫冊，前三名各得 3 本",
    "eligibility": "不限國籍，個人或團體皆可，每人（每團體）限投一件；作品不能在其他比賽得過獎",
    "twEligible": "yes",
    "requirements": [
      "一組 9–11 張數位建築攝影作品",
      "計畫說明 2,000 字元以內",
      "計畫標題、年份與地點；每張註明標題、年份與地點",
      "簡介 1,500 字元以內（如有要求）",
      "影像不能有簽名、標誌或浮水印，不得使用生成式 AI",
      "決選者需交 TIFF（Adobe RGB 1998、8 或 16 bit、300 dpi）"
    ],
    "prestige": 1,
    "url": "https://site.picter.com/luis-ferreira-alves-photoaward-2026",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "results": "2027-04-25",
    "periodFrom": "2027-07",
    "periodTo": "2027-07",
    "periodNote": "2027/3 選出決選，4/25 公布結果，7 月展覽與頒獎",
    "amount": "首獎 €10,000"
  },
  {
    "id": "queer-festival-heidelberg",
    "title": "海德堡酷兒藝術節 2027 攝影徵件",
    "org": "Queer Festival Heidelberg",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "德國 海德堡",
    "deadline": "2027-01-06",
    "dueTime": "23:59",
    "tz": "Europe/Berlin",
    "status": "open",
    "fee": "free",
    "gives": [
      "show"
    ],
    "offers": "入選計畫於 2027 年 5 月藝術節期間在海德堡多個場地展出，並收進 queer-festival.de 常設線上展；主辦也在洽談到其他歐洲酷兒藝術節巡展；未提及酬勞",
    "eligibility": "酷兒攝影創作，專業或業餘、個人或團體皆可；主題「Feel free to be seen」",
    "twEligible": "yes",
    "requirements": [
      "一個計畫 10–15 張照片，以「Feel free to be seen」為題",
      "需擁有著作權並取得被攝者同意"
    ],
    "reqNote": "檔案格式與文字要求官方頁未寫，見 Picter 投件頁",
    "prestige": 1,
    "periodFrom": "2027-05",
    "periodTo": "2027-05",
    "url": "https://site.picter.com/queer-festival-heidelberg-2027",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "results": "2027-03",
    "periodNote": "2027/3 通知入選，5/5 公布；5 月藝術節期間展出"
  },
  {
    "id": "ipfa-award",
    "title": "IPFA Award 2026：全球攝影節聯展與個展獎",
    "org": "國際攝影節協會（IPFA）× Experimental Photo Festival",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "WW",
    "place": "全球約 20 個會員攝影節",
    "deadline": "2027-01-11",
    "dueTime": "23:59",
    "tz": "Europe/Madrid",
    "status": "open",
    "fee": "paid",
    "feeAmount": 20,
    "feeCurrency": "EUR",
    "feeNote": "每件 €20，多件分開投件付費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "20 位入選者由會員攝影節各選一位辦個展，補助 €300 製作費（非現金獎）、2027 巴塞隆納 IPFA Meeting 作品集審閱五折、收入 IPFA 攝影師檔案；50 位決選參加 2027 年 7 月從巴塞隆納 Sala Golfes 出發的巡迴聯展，作品集審閱七折",
    "eligibility": "全球攝影師與視覺藝術家，專業、業餘、新銳皆可",
    "twEligible": "yes",
    "requirements": [
      "每件最多 10 張照片",
      "計畫標題與說明",
      "個人與專業資料",
      "經 Picter 投件並付費"
    ],
    "reqNote": "檔案格式與文字長度官方頁未寫",
    "prestige": 1,
    "url": "https://site.picter.com/ipfa-award-2026-your-images-in-photo-festivals-worldwide",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "source": "picter",
    "results": "2027-03",
    "periodFrom": "2027-07",
    "periodNote": "2027 年 3 月公布結果，7 月巡迴聯展在巴塞隆納開幕",
    "amount": "製作費 €300"
  },
  {
    "id": "stadtmuseum-aop",
    "tz": "Europe/Berlin",
    "dueTime": "23:59",
    "title": "慕尼黑市立博物館 Artists on Photography 研究金 2027/2028",
    "org": "Münchner Stadtmuseum 攝影部",
    "type": "grant",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "德國 慕尼黑（最多三次短期研究停留）",
    "deadline": "2027-02-05",
    "deadlineNote": "Picter 投件頁截止 2027/2/5 22:59 UTC（柏林 23:59）",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "show",
      "publish"
    ],
    "offers": "每屆選藝術家與研究者各一位，以館藏使用說明書與相機型錄為題，執行一年。藝術家：€4,000 館藏研究金、€8,000 藝術家酬勞、最高 €10,000 製作預算、最多三次慕尼黑研究行程的交通住宿、專書出版（贈 50 本）、博物館 2031 年重新開館後展出，可能先在外部場地展出。研究者：€4,000 研究酬勞、€2,000 專文稿費，選擇性 €6,000 館藏編目費",
    "eligibility": "全球皆可申請，無年齡限制；藝術家須已有以檔案、拾得影像與收藏為基礎的創作實踐，並有展覽與計畫經歷；研究者須有出版與計畫經歷",
    "twEligible": "yes",
    "requirements": [
      "英文申請",
      "藝術家：一件既有的檔案型計畫作為參考",
      "藝術家：以館藏為基礎的新作提案",
      "藝術家：列出展覽與出版的簡歷",
      "研究者：已出版的樣本文章 10 頁以內（英文或德文）、列出出版的簡歷、對本屆主題的興趣說明",
      "經 Picter 投件"
    ],
    "prestige": 2,
    "source": "picter",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "periodFrom": "2027-04",
    "periodTo": "2028-03",
    "periodNote": "2027 年 4 月起執行一年；成果展在博物館 2031 年重新開館後",
    "url": "https://site.picter.com/muenchner-stadtmuseum-artists-on-photography-2027-2028",
    "results": "2027-04",
    "amount": "酬勞 €8,000"
  },
  {
    "id": "solitude",
    "title": "Akademie Schloss Solitude 駐村獎助",
    "org": "Akademie Schloss Solitude",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "斯圖加特",
    "deadline": "2027-11-14",
    "dueTime": "18:00",
    "tz": "Europe/Berlin",
    "status": "estimated",
    "estNote": "官網預告下次徵件於 2027 秋季、入駐最早 2028 秋；依上屆第一階段 2025/10/15–11/14 18:00 推估，第二階段完整申請 11/24–12/19（限通過者）",
    "fee": "unknown",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "依上屆：6 或 9 個月斯圖加特駐村，每月 €1,300、含水電的家具工作室兼住所、一次來回交通補助",
    "eligibility": "依上屆：完成訓練後 2–10 年獨立創作經驗，不限年齡；視覺、聲音與身體、空間、文字、數位、科學等領域；可 2 人團體（合作滿 2 年）；在學者不可申請（博士生除外），常任教授不可",
    "twEligible": "yes",
    "twNote": "在學期間不能申請，需畢業後",
    "requirements": [
      "依上屆：第一階段線上簡短申請（申請人多的領域可能以匿名抽籤初選）",
      "第二階段受邀者提交完整線上申請",
      "德文或英文"
    ],
    "prestige": 3,
    "added": "2026-11-30",
    "checked": "2026-11-30",
    "url": "https://www.akademie-solitude.de/en/fellowship/application/",
    "opensEst": "2027-10",
    "durationDays": [
      180,
      270
    ],
    "studentRule": "phd",
    "amount": "每月 €1,300"
  },
  {
    "id": "noorderlicht",
    "title": "Noorderlicht 攝影雙年展 Open Call",
    "org": "Noorderlicht",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "荷蘭北部（格羅寧根、菲士蘭、德倫特）",
    "deadline": "2028-12-15",
    "dueTime": "23:59",
    "tz": "Europe/Amsterdam",
    "status": "estimated",
    "fee": "paid",
    "feeAmount": 5,
    "feeCurrency": "EUR",
    "feeNote": "每個計畫 €5",
    "gives": [
      "money",
      "show"
    ],
    "offers": "約 75 位入選 2027/9 開幕的雙年展；依荷蘭藝術家酬勞準則：既有作品 €640、改編既有作品 €1,485、新作或提案 €3,179；主辦負責製作（含自家輸出與裱框）、保險與運輸",
    "eligibility": "攝影與鏡頭媒材藝術家，不限國籍、年齡、資歷，個人或團體皆可，學生也可；每屆主題不同（2027 屆為 PLAY!）",
    "twEligible": "yes",
    "requirements": [
      "經 Zealous 線上投件",
      "可投既有作品、改編既有作品或新作提案，每個計畫分開投件與付費",
      "媒材可為攝影、錄像、裝置、AI 與生成、互動與遊戲、出版物或混合形式"
    ],
    "reqNote": "以上為 2027 屆要求；張數、檔案格式與文字長度只列在 Zealous 投件頁",
    "prestige": 2,
    "added": "2026-11-30",
    "checked": "2026-12-21",
    "periodFrom": "2029-09",
    "periodNote": "依上屆推估，約 9 月開幕",
    "url": "https://noorderlicht.com/en/updates/open-call-noorderlicht-bi%C3%ABnnale-play-2027",
    "estNote": "雙年展；2027 屆（PLAY!）於 2026/12/15 23:59 截止，依此推估 2029 屆約 2028 年底徵件",
    "amount": "酬勞 €640 起"
  },
  {
    "id": "photoville",
    "title": "Photoville Festival Open Call",
    "org": "Photoville",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "紐約（五區戶外展、布魯克林大橋公園貨櫃展）",
    "deadline": "2027-12-22",
    "status": "estimated",
    "fee": "free",
    "feeNote": "獨立藝術家免費；非營利、商業單位或有贊助者需分攤製作費（戶外展約 US$5,000–40,000）",
    "gives": [
      "show"
    ],
    "offers": "入選展覽免負擔設計、輸出、展架、布展、公共責任險與宣傳；無機構支持的獨立藝術家另有小額酬勞（依規模而定）；入選者與團隊一對一線上會議",
    "eligibility": "攝影師、團體、非營利與商業單位皆可；不限年齡、資歷與作品年份",
    "twEligible": "yes",
    "requirements": [
      "依上屆：依展覽類型選表單：戶外展、貨櫃展或公共活動提案",
      "同類別可投多案；兩種展型都適合的投一次並註明",
      "作品需適合公共空間，避免裸露、性、毒品與暴力畫面",
      "入選後自行提供可印刷設計，或交高解析檔與校對過的文字由主辦設計"
    ],
    "reqNote": "張數與檔案規格官網沒寫",
    "prestige": 2,
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "periodNote": "依上屆：展期約三週，紐約布魯克林大橋公園與五區戶外",
    "url": "https://photoville.nyc/",
    "estNote": "2027 屆於 2026/12/22 截止，依此推估下一屆"
  },
  {
    "id": "visit-residency",
    "estNote": "年度駐村；依 2027 屆 2026/12/1 截止推估，主題每屆不同",
    "title": "VISIT 駐村（能源 × 藝術）",
    "org": "E.ON Foundation × Akademie der Künste（VISIT）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "E-WERK Luckenwalde 或柏林藝術學院（先在華沙集訓）",
    "deadline": "2027-12-01",
    "status": "estimated",
    "fee": "unknown",
    "feeNote": "官網未提申請費",
    "gives": [
      "money",
      "stay",
      "studio"
    ],
    "offers": "依上屆：€20,000 創作酬勞與製作費；工作室與住宿；華沙 Ujazdowski 城堡當代藝術中心集訓；2027/11/5–6 於柏林藝術學院研討會發表",
    "eligibility": "各國新銳藝術家，視覺、表演、影像、裝置、聲音、寫作、新媒體皆可；主題 Human Machine／ENERGY GHOSTS（藝術、能源與生態）；雙人或團體共用一份獎助",
    "twEligible": "yes",
    "twNote": "非申根免簽者需辦 90 天申根簽證（台灣護照免簽）",
    "requirements": [
      "依上屆：線上表單需一次填完（無法暫存）",
      "學經歷摘要、重要展覽與獎項清單",
      "計畫名稱、說明（與主題的關係、社會意義）、預算、時程",
      "作品集 PDF，20 MB 以內",
      "草圖 PDF（選填，20 MB 以內）與最多 5 個連結（選填）",
      "需具專業英文能力",
      "駐地期間至少 75% 時間在場"
    ],
    "prestige": 2,
    "added": "2026-11-30",
    "checked": "2026-12-03",
    "periodFrom": "2028-08",
    "periodTo": "2028-11",
    "url": "https://visit-energy.com/en/programme",
    "amount": "€20,000"
  },
  {
    "id": "arcus-research-winter",
    "title": "ARCUS Research 冬季短期駐村",
    "org": "ARCUS Project",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "茨城 守谷（東京約 1 小時）",
    "deadline": "2027-12-15",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "fee": "free",
    "selfFunded": true,
    "costAmount": 400000,
    "costCurrency": "JPY",
    "costNote": "6 週 JPY 400,000（含工作室、住宿、行前導覽）；交通、餐費、保險、製作費自付",
    "gives": [],
    "offers": "2028/1/14–2/24 六週，選 3 位；工作室與住宿，錄取後可開錄取信申請補助",
    "eligibility": "藝術家、策展人、研究者、作家等藝術文化工作者；駐村期間不能是在學生（博士生除外），需英文溝通",
    "twEligible": "yes",
    "requirements": [
      "與夏季駐村共用同一份徵件，申請時註明冬季",
      "一份 A4 PDF（6 MB 以內），放進以「姓_名」命名的資料夾壓縮",
      "寄 arcus@arcus-project.com，主旨依當屆公告",
      "申請表、簡歷、計畫與作品資料依官方 Program Outline 與 Entry Form",
      "可能要求補件與視訊面試"
    ],
    "periodFrom": "2029-01",
    "periodTo": "2029-02",
    "prestige": 2,
    "url": "https://arcus-project.com/en/open-call/",
    "added": "2026-11-30",
    "checked": "2026-12-21",
    "estNote": "2028 冬季梯次與 2027 夏季梯次合併徵件，於 2026/12/16 截止；下一屆冬季梯次是否續辦未公告，依此推估",
    "periodNote": "依上屆推估：1 月中到 2 月底約六週",
    "reqNote": "以上為上屆要求，下屆以官方公告為準",
    "durationDays": [
      42,
      42
    ],
    "studentRule": "phd"
  },
  {
    "id": "ttmofa-residency",
    "via": "tasa",
    "title": "臺東美術館 116 年藝術家進駐計畫",
    "org": "臺東美術館",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺東美術館",
    "deadline": "2027-02-10",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "offers": "2027 年 3–12 月間進駐 30–60 天；個人套房、工作室與設備、腳踏車；創作材料費上限 NT$20,000（含健保與稅），另在館外展出至少 5 件可再加材料費上限 NT$10,000",
    "eligibility": "年滿 20 歲，不限國籍與藝術形式；需具基本中英文溝通能力",
    "twEligible": "yes",
    "twNote": "交通、保險、簽證與作品回運自付",
    "requirements": [
      "申請表（附件一）與作品清單（附件二）",
      "作品最多 10 件",
      "影片最多 3 支，每支 3 分鐘以內（可用連結）",
      "Email 寄送，附件合計 10 MB 以內，超過用雲端連結；主旨照簡章格式"
    ],
    "prestige": 1,
    "url": "http://tm.ccl.ttct.edu.tw",
    "added": "2026-12-16",
    "checked": "2026-12-16",
    "periodFrom": "2027-03",
    "periodTo": "2027-12",
    "periodNote": "進駐 30–60 天",
    "durationDays": [
      30,
      60
    ],
    "flexible": true,
    "nat": "any",
    "amount": "材料費 NT$2 萬"
  },
  {
    "id": "kdmofa-tokyo",
    "via": "tasa",
    "title": "關渡美術館 × 東京藝術大學 國際對等交換駐村 2027（限北藝大）",
    "org": "國立臺北藝術大學關渡美術館",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京上野 東京藝術大學國際藝術創造研究科",
    "deadline": "2026-12-28",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "兩個梯次（6–8 月、9–11 月）各 1 人；住宿（無工作室）、來回經濟艙機票、創作材料費、生活津貼（依當年度經費核定）",
    "eligibility": "中華民國國籍，北藝大在學或畢業的碩博士生、藝術家或策展人，並從事專業創作、策展或研究 3 年以上",
    "twEligible": "check",
    "twNote": "不是北藝大在學或畢業的不能投",
    "requirements": [
      "申請表",
      "中英文簡報檔：個人照、10 張以上作品圖或影音、中英文簡歷或策展經歷、自我介紹",
      "email 到 kuandumuseum@gmail.com，主旨照公告格式"
    ],
    "prestige": 2,
    "url": "https://kdmofa.tnua.edu.tw/mod/course/index.php?REQUEST_ID=e82ed5fc895d26c647025690a5eb7e39f9459674ddd292c151a59f066c54c335",
    "added": "2026-12-16",
    "checked": "2026-12-26",
    "durationDays": [
      90,
      90
    ],
    "flexible": true,
    "deadlineNote": "官網沒寫幾點",
    "periodFrom": "2027-06",
    "periodTo": "2027-11",
    "periodNote": "6–8 月或 9–11 月擇一，暫定",
    "changed": "2026-12-26",
    "changeNote": "更正資格：限北藝大在學或畢業",
    "nat": "tw"
  },
  {
    "id": "kdmofa-seoul",
    "via": "tasa",
    "title": "關渡美術館 × 首爾藝術空間衿川 國際對等交換駐村 2027",
    "org": "國立臺北藝術大學關渡美術館",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "KR",
    "place": "首爾 Seoul Art Space Geumcheon",
    "deadline": "2026-12-28",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "正取 2 名，2027 年 7–9 月間至少一個月；住宿、工作室、來回經濟艙機票、創作材料費、生活津貼（依當年度經費核定）；衿川會引介韓國機構負責人與策展人",
    "eligibility": "中華民國國籍的藝術家，從事專業藝術創作 3 年以上；只收藝術家，不收策展人",
    "twEligible": "yes",
    "requirements": [
      "申請表",
      "中英文簡報檔：個人照、10 張以上作品圖或影音",
      "email 到 kuandumuseum@gmail.com，主旨照公告格式"
    ],
    "prestige": 2,
    "url": "https://kdmofa.tnua.edu.tw/mod/course/index.php?REQUEST_ID=e82ed5fc895d26c647025690a5eb7e39f9459674ddd292c151a59f066c54c335",
    "added": "2026-12-16",
    "checked": "2026-12-26",
    "periodFrom": "2027-07",
    "periodTo": "2027-09",
    "durationDays": [
      30,
      90
    ],
    "flexible": true,
    "deadlineNote": "官網沒寫幾點",
    "nat": "tw"
  },
  {
    "id": "hsinchu-curator",
    "via": "user",
    "title": "116 年度新竹市「策展人培力計畫」",
    "org": "新竹市文化局・新竹市文化基金會",
    "type": "grant",
    "for": [
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "新竹市美術館",
    "deadline": "2027-01-15",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "changed": "2026-12-16",
    "changeNote": "截止由 12/16 延到 1/15 17:00，展覽執行補助提高到 100 萬",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "選出一組策展提案，展覽執行補助上限 NT$100 萬（含稅），2027/10/5–12/12 在新竹市美術館展出；三階段：公開徵件與初選、策展工作坊與提案修正、決選與展覽執行",
    "eligibility": "中華民國國籍個人，或持在台居留證（實際居住 5 年以上），或在台立案的團體、工作室、公司、法人；團體最多 3 人且每人都要符合",
    "twEligible": "yes",
    "twNote": "提案要配合 2027 年度主題「後人類景觀」並與在地議題相關",
    "requirements": [
      "申請計畫書與資料表（用打字填寫）",
      "策展及資料授權同意書",
      "切結書",
      "Email 寄到 visualartsection2026@gmail.com"
    ],
    "prestige": 1,
    "url": "https://reurl.cc/p83xW4",
    "added": "2026-12-16",
    "checked": "2026-12-16",
    "periodFrom": "2027-10-05",
    "periodTo": "2027-12-12",
    "results": "2027-02",
    "nat": "tw-res",
    "natNote": "外籍要有居留證並在台實際居住 5 年以上",
    "amount": "最高 NT$100 萬"
  },
  {
    "id": "absolute-criticism",
    "via": "tasa",
    "title": "2027 文字力・評藝堂：南方藝術測候所",
    "org": "絕對藝力・絕對空間",
    "type": "workshop",
    "for": [
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台南、高雄與合作場館",
    "deadline": "2026-12-31",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "free",
    "gives": [
      "money"
    ],
    "offers": "藝術評論寫作培力，選 8 位：媒合藝術家與機構、四位資深評論人帶領、8 次田野與線上聚會、協助投稿媒體；交出 3,000 字以上評論後給稿酬 NT$10,000（含交通）",
    "eligibility": "不限身分，能全程參加者優先，過去參加過也可再申請",
    "twEligible": "yes",
    "twNote": "2–4 月實地走訪、5–8 月週末線上聚會、10 月下旬成果發表",
    "requirements": [
      "線上報名表",
      "個人藝術寫作一篇，2,000 字以上",
      "約 300 字提案：想寫的藝術家或主題"
    ],
    "prestige": 1,
    "url": "https://absoluteart.space/2027-Art-Criticism-Hall",
    "added": "2026-12-16",
    "checked": "2026-12-24",
    "periodFrom": "2027-02",
    "periodTo": "2027-10",
    "results": "2027-01",
    "nat": "any",
    "amount": "稿酬 NT$1 萬"
  },
  {
    "id": "aiav-fellowship",
    "title": "秋吉台國際藝術村 AIR Fellowship 2027",
    "org": "秋吉台國際藝術村 Akiyoshidai International Art Village（AIAV）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "山口 美祢 秋吉台",
    "deadline": "2027-01-17",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "deadlineNote": "2026/12/1 10:00 開始收件",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章未提報名費",
    "gives": [
      "stay",
      "studio"
    ],
    "offers": "最長 2 個月，三個時段擇一（2027/5/7–7/30、9/1–12/26、2028/1/6–2/29）；免費個人房、工作室與交流活動空間、設施使用費與交流活動經費、田野調查陪同、錄取信；旅費、生活費、製作費自付",
    "eligibility": "國內外各領域藝術家；需符合其一：已獲國際或國家級基金會補助、曾入選或駐村 AIAV、政府／教育／文化交流機構推薦信、AIAV 委員推薦信",
    "twEligible": "yes",
    "twNote": "不限國籍，但需先有補助證明（例如國藝會）或機構推薦信",
    "requirements": [
      "作品集：5 分鐘以內影片網址或最多 10 張 JPG",
      "交流與推廣活動構想圖 4 張 JPG",
      "簡歷 A4 PDF 2 頁以內",
      "補助證明或推薦信（擇一，推薦信需署名與機構信頭）",
      "全部放同一資料夾壓成 ZIP，只能用線上表單上傳"
    ],
    "results": "2027-02",
    "prestige": 2,
    "url": "https://aiav.jp/en/11378/",
    "added": "2026-11-30",
    "checked": "2026-12-24",
    "durationDays": [
      0,
      60
    ],
    "flexible": true
  },
  {
    "id": "mmca-researcher",
    "title": "MMCA 國際研究者駐村（策展人、評論、研究者）",
    "org": "韓國國立現代美術館",
    "type": "residency",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "KR",
    "place": "首爾",
    "deadline": "2027-09-18",
    "dueTime": "18:00",
    "tz": "Asia/Seoul",
    "status": "estimated",
    "estNote": "2027 屆於 2026/9/18 截止",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio"
    ],
    "offers": "三期擇一，每期約 10 週（2027 屆共選 4 位）；免費工作室兼住宿、每月 KRW 1,200,000 津貼（全期約 KRW 3,600,000）；機票、餐費、材料自付",
    "eligibility": "研究亞洲現當代藝術的策展人、評論、獨立研究者，5 年以上專業經驗，英文流利，非韓國籍；曾參加 MMCA 駐村者不能申請",
    "twEligible": "yes",
    "requirements": [
      "依上屆：線上系統申請，不收 email",
      "簡歷 PDF",
      "作品集最多 10 個 PDF（論文、研究、展覽紀錄）",
      "自薦信 800 字以內＋研究計畫 1,000 字以內（含預期成果）",
      "署名推薦信 1 封（附推薦人 email 與電話）",
      "附件 20 MB 以內"
    ],
    "prestige": 3,
    "url": "https://www.mmca.go.kr/eng/pr/newsDetail.do?bdCId=202608270010566",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "durationDays": [
      70,
      70
    ],
    "flexible": true,
    "nat": "some",
    "natNote": "韓國籍不能申請",
    "amount": "每月 ₩120 萬"
  },
  {
    "id": "faam-air",
    "title": "福岡亞洲美術館 駐村計畫",
    "org": "福岡亞洲美術館 FAAM",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "福岡",
    "deadline": "2027-01-25",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "estNote": "FY2026 屆 2025/12/16 公告、12/25–2026/1/25 23:59（日本時間）收件；12/28 查官網仍只有 FY2026 屆（已截止），FY2027 屆還沒公告",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "三個時段（約 70–90 天），每期約 2 位；來回經濟艙機票、每日生活費 JPY 2,400、美術館指定公寓、Artist Cafe Fukuoka 工作室、創作協助費最高 JPY 500,000，期末於美術館展出",
    "eligibility": "不限國籍與居住地；有當代藝術經歷、願意持續參與亞洲藝術交流；需基本日文或英文；每週約投入 5 天；需藝術專業人士或機構推薦信",
    "twEligible": "yes",
    "requirements": [
      "依 FY2026 屆：申請表 1–3（含作品清單）",
      "推薦信（官方格式，由藝術專業人士或機構出具）",
      "近 5 年作品圖最多 10 張（最多 5 件）",
      "本人照片",
      "影片提供下載連結",
      "總計 20 MB 以內，線上表單提交"
    ],
    "prestige": 2,
    "url": "https://faam.city.fukuoka.lg.jp/en/residence/requirement/",
    "added": "2026-11-30",
    "checked": "2026-12-28",
    "opensEst": "2026-12",
    "durationDays": [
      70,
      90
    ],
    "flexible": true,
    "amount": "製作費 ¥50 萬"
  },
  {
    "id": "parasite-workshops",
    "title": "Para Site 藝術工作者工作坊",
    "org": "Para Site 藝術空間",
    "type": "workshop",
    "for": [
      "photo",
      "curator"
    ],
    "region": "ea",
    "country": "HK",
    "place": "香港",
    "deadline": "2027-06-08",
    "dueTime": "10:00",
    "tz": "Asia/Hong_Kong",
    "status": "estimated",
    "estNote": "2026 屆於 6/8 10:00（香港時間）截止，8/22–30 與 Para Site 國際研討會同期舉行",
    "fee": "free",
    "feeNote": "免學費",
    "gives": [],
    "offers": "約一週密集工作坊，與國際研討會同期；免學費，少數名額提供旅費與住宿獎學金，其餘交通住宿自付",
    "eligibility": "全球策展人、藝術家、研究者、寫作者與文化工作者；英文進行，需全程參加（含行前線上課）",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：單一 PDF，檔名「姓_名.pdf」，含目錄與頁碼的封面",
      "專業簡介 250 字以內",
      "兩篇各 400 字以內的回應（依年度題目）",
      "簡歷 2 頁以內",
      "申請獎學金需附推薦信 1 封",
      "email 寄 application@para-site.art"
    ],
    "prestige": 2,
    "url": "https://www.para-site.art/?p=36234",
    "added": "2026-11-30",
    "checked": "2026-12-07"
  },
  {
    "id": "gb-curator-course",
    "title": "光州雙年展學院 國際策展人課程",
    "org": "光州雙年展基金會 Gwangju Biennale Foundation",
    "type": "workshop",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "KR",
    "place": "光州・首爾",
    "deadline": "2027-07-05",
    "dueTime": "23:59",
    "tz": "Asia/Seoul",
    "status": "estimated",
    "estNote": "2026 屆 6/18–7/5 收件（2025 屆 6/15 截止），課程於 8 月底到 9 月初",
    "fee": "free",
    "gives": [
      "stay",
      "travel"
    ],
    "offers": "約兩週課程（2026 屆 8/29–9/10）；免學費、課程期間住宿、部分機票補助、結業證書",
    "eligibility": "35 歲以下當代藝術工作者、策展人、評論、藝術家；曾參加者不能再申請",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：全部英文，分開的 PDF",
      "申請表：動機與貢獻 500 字以內、目前策展實踐與問題 500 字以內",
      "簡歷",
      "策展作品集 10 頁以內",
      "推薦信（選填，需與申請一起送）",
      "email 寄 curatorcourse@gwangjubiennale.org，主旨 GBICC_姓名"
    ],
    "prestige": 2,
    "url": "https://gwangjubiennale.org/en/Board/12106/detailView.do",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "opensEst": "2027-06"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "id": "tcam-residency",
    "estNote": "依「2027 臺中市立美術館駐館計畫」2026/11/30 23:59 截止推估；官方未說明是否每年辦理",
    "title": "臺中市立美術館 駐館計畫",
    "org": "臺中市立美術館",
    "type": "residency",
    "for": [
      "photo"
    ],
    "place": "臺中 綠美圖",
    "deadline": "2027-11-30",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "fee": "free",
    "feeNote": "簡章沒有報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依上屆：創作製作費最高 NT$60 萬（含研究、創作、製作、公開活動、旅運與住宿）；境外入選者另補助一次經濟艙來回機票；可使用美術館與圖書館館藏、檔案與空間；成果可能納入 2027/10/8–2028/2/6 聯展並另給展覽製作經費",
    "eligibility": "國籍與年齡不限，需五年以上公開發表經驗；視覺藝術、表演、聲音、音樂、文學、影像與人文社會科學跨領域研究皆可；住宿自理；只錄取 1 名（個人或團體）；在學者不得以畢業製作為主要目的",
    "twEligible": "yes",
    "requirements": [
      "依上屆：申請資料表（附件一）",
      "履歷或個人簡介 3 頁以內",
      "創作自述或申請動機：中文 300 字或英文 200 字以內",
      "計畫提案：中文 800 字或英文 500 字以內",
      "作品集 15 頁以內；圖片 JPEG 單張 3MB 以內，影音 MP3／MP4 3 分鐘以內以連結附上",
      "預算規劃表",
      "全部合併為單一 PDF，10MB 以內，email 寄 penny8036@taichung.gov.tw；可另附 3 分鐘影片"
    ],
    "prestige": 2,
    "periodFrom": "2028-04",
    "periodTo": "2028-09",
    "periodNote": "依上屆：4 到 9 月間至少連續駐館 2 個月；12 月中第一階段通知，1 月面試",
    "results": "2028-02",
    "url": "https://www.tcam.museum/zh/news/%e8%87%ba%e4%b8%ad%e5%b8%82%e7%ab%8b%e7%be%8e%e8%a1%93%e9%a4%a8%e6%8e%a8%e5%87%ba%e3%80%8c%e7%be%8e%e8%a1%93%e9%a4%a8%e8%88%87%e5%9c%96%e6%9b%b8%e9%a4%a8%e4%b9%8b%e9%96%93%e3%80%8d%e9%a7%90%e9%a4%a8",
    "durationBands": [
      "中期"
    ],
    "flexible": true,
    "nat": "any",
    "amount": "最高 NT$60 萬"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-11-30",
    "id": "skm-photo-contest",
    "title": "SKM PHOTO 新光三越國際攝影大賽",
    "org": "新光三越文教基金會",
    "type": "award",
    "for": [
      "photo"
    ],
    "place": "台北",
    "deadline": "2027-10-31",
    "status": "estimated",
    "estNote": "依 2027 屆 2026/9/1–10/31 收件推估，每年辦理",
    "fee": "unknown",
    "gives": [
      "money",
      "show"
    ],
    "offers": "獎品總值最高 NT$40 萬，首獎 US$5,000；得獎作品於隔年 3 到 4 月 SKM PHOTO 展覽展出",
    "eligibility": "不限年齡與國籍，主題自訂；每件作品為 5 張一組、合起來說一個視覺故事",
    "twEligible": "yes",
    "requirements": [
      "依 2027 屆：5 張照片為一組作品",
      "線上報名，另需實體繳件"
    ],
    "reqNote": "檔案規格、報名費與評審時程未在官網頁面列出，見簡章",
    "prestige": 2,
    "periodFrom": "2028-03",
    "periodTo": "2028-04",
    "url": "https://culture.skm.com.tw/ActEvent/Cweb/?ActUUID=807a24b9-5380-41f0-96e2-b98636e0267e",
    "opensEst": "2027-09",
    "nat": "any",
    "amount": "首獎 US$5,000"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-11-30",
    "id": "skm-wu-grant",
    "title": "吳東興攝影贊助計畫",
    "org": "新光三越文教基金會 SKM PHOTO",
    "type": "grant",
    "for": [
      "photo"
    ],
    "place": "台北",
    "deadline": "2027-10-31",
    "status": "estimated",
    "estNote": "依 2026 年 9/1–10/31 收件推估；得主於隔年 3 月 SKM PHOTO 博覽會公布",
    "fee": "unknown",
    "gives": [
      "money"
    ],
    "offers": "每年 2 名創作者，各 NT$50 萬創作贊助金",
    "eligibility": "申請資格與題材限制在官網頁面上沒有寫",
    "twEligible": "check",
    "twNote": "簡章未查到，資格待確認",
    "requirements": [],
    "reqNote": "官網只寫收件期間與名額，簡章未查到；請看 SKM PHOTO 國際攝影系列活動頁",
    "prestige": 2,
    "url": "https://culture.skm.com.tw/ActEvent/Cweb/?ActUUID=807a24b9-5380-41f0-96e2-b98636e0267e",
    "opensEst": "2027-09",
    "nat": "check",
    "amount": "NT$50 萬"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-12-14",
    "id": "tsungyeh-air",
    "title": "總爺藝文中心 國際藝術進駐計畫",
    "org": "臺南市政府文化局",
    "type": "residency",
    "for": [
      "photo"
    ],
    "place": "台南 麻豆 總爺藝文中心",
    "deadline": "2027-08-31",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "依 2027 年度 2026/7/1–8/31 收件、9 月評選、11 月公告推估",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "offers": "45 到 90 天；藝術家本人住宿、共用工作室、多媒體設備與腳踏車；生活創作費每天最高 NT$1,000（每 30 天上限 NT$3 萬、總上限 NT$9 萬）；材料與展覽費上限 NT$15 萬由主辦單位代管；機票未提",
    "eligibility": "所有藝術領域，需中文或英文溝通能力並能獨立做田野調查；2027 年主題「現地製作藝術」，作品需在地製作並結合總爺古蹟建築",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：線上申請",
      "簡歷與駐村計畫（需要助手要在計畫中說明）",
      "至少一封推薦人簽名的推薦信",
      "揭露同年度其他駐村",
      "駐村期間至少一場展演與一場工作坊，結束交報告"
    ],
    "prestige": 1,
    "periodNote": "2027 年度分三期：1/4–4/9、4/7–7/6、5/31–8/30，擇一",
    "url": "https://air-culture.tainan.gov.tw/index.php?inter=news&id=1&did=6",
    "opensEst": "2027-07",
    "nat": "check",
    "natNote": "官網沒寫國籍限制",
    "amount": "每日 NT$1,000"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "id": "tnam-tamplus",
    "title": "臺南市美術館 TAM+ 展覽計畫徵件",
    "org": "臺南市美術館",
    "type": "venue",
    "for": [
      "curator"
    ],
    "place": "台南 南美館 1 館展覽室 A＋工作坊",
    "deadline": "2027-06-30",
    "status": "estimated",
    "estNote": "依 2026 年 5/1–6/30 收件（延長至 7/7，郵戳為憑）、9 月公布推估",
    "fee": "unknown",
    "feeNote": "簡章沒有提到報名費、場租或製作費；入選者需自付作品保險",
    "gives": [
      "show"
    ],
    "offers": "南美館展覽室 A＋工作坊約 100 坪，每年 2 檔、每檔約 60 天",
    "eligibility": "具中華民國國籍；個人或團體都要由策展人代表投件；不收機關、學校社團聯展與畢業展；以視覺藝術為主，媒材不拘；優先：計畫型個展或主題展、連結臺南在地的策展、已獲補助待展出的案子",
    "twEligible": "yes",
    "requirements": [
      "依 2026 年：報名表、策展論述 3,000 到 5,000 字、作品清單、展覽規劃設計圖、經費預算表、個資同意書與授權切結書（紙本與電子檔）",
      "作品圖 JPG 每張 2MB 以下；影音 150MB 以下、3 分鐘精簡版",
      "展場配置圖 JPG 或 PDF",
      "檔案存隨身碟，以專用信封掛號郵寄",
      "複審需面試"
    ],
    "prestige": 2,
    "url": "https://www.tnam.museum/exhibition/exhibition-application",
    "opensEst": "2027-05",
    "nat": "tw"
  },
  {
    "region": "global",
    "country": "WW",
    "added": "2026-11-30",
    "checked": "2026-11-30",
    "id": "moc-overseas-air",
    "title": "文化部 選送文化人才出國駐村（ISCP、Bethanien、西帖藝術村等）",
    "org": "文化部",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "place": "紐約 ISCP、洛杉磯 18th Street、柏林 Künstlerhaus Bethanien、巴塞隆納 Hangar、巴黎西帖藝術村、荷蘭 EKWC 等",
    "deadline": "2027-10-15",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "依 115 年度（2026 年駐村）2025/9/15–10/15 收件推估；116 年度收件日期未查到，駐村地每年公告",
    "fee": "free",
    "gives": [
      "money",
      "travel",
      "studio"
    ],
    "offers": "文化部直接支付工作室費用，補助來回經濟艙機票、簽證、保險、創作費與生活費（各有上限）；視覺藝術與策展駐村 2 到 6 個月（115 年度：ISCP 5 個月 2 名、Bethanien 5.5 個月 2 名、西帖 6 個月視覺／策展 2 名、18th Street 3 個月 3 名、Hangar 2 個月 2 名、EKWC 陶瓷 3 個月 2 名）",
    "eligibility": "中華民國國籍且無出國限制；非在學學生（含碩博士生與休學者，駐村機構另有規定除外）；英語或駐村國語言溝通能力；分視覺藝術、獨立策展人、表演、文學、漫畫、影視等類別，各有資格條件",
    "twEligible": "yes",
    "twNote": "在學中（含碩士生）不能申請，畢業後再投",
    "requirements": [
      "依作業要點：文化部獎補助資訊網線上申請",
      "申請書、個人資料、經歷簡介與駐村計畫",
      "依類別附作品資料（影音用 WMV 或 MP4）",
      "進駐意願表與申請文件資料表"
    ],
    "prestige": 2,
    "url": "https://www.hccc.gov.tw/Utility/DisplayFile?id=15397",
    "opensEst": "2027-09",
    "studentRule": "check",
    "nat": "tw"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "id": "hsinchu-railway-air",
    "title": "新竹鐵道倉庫藝術基地 短期駐村",
    "org": "新竹市文化局（智邦藝術基金會協辦）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "place": "新竹市 東區 鐵道藝術村",
    "deadline": "2027-08-31",
    "dueTime": "18:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "依 2027 年度 2026/8/1–8/31 收件、9/16 簡報複審、9/23 公布推估",
    "fee": "free",
    "feeNote": "保證金 NT$1,000 期滿退還；水電與清潔等自付",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "offers": "每期 4 個月、限 1 位；30 平方公尺工作室 24 小時可用；材料費 NT$2 萬、展覽企劃費 NT$3 萬、住宿補助每月 NT$6,000（基地不提供住宿）",
    "eligibility": "不限國籍與媒材；個人需滿 20 歲，團體需 2 人以上或依法登記的法人機構",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：線上申請（audition.aafoundation.tw）",
      "通過初審者參加簡報複審"
    ],
    "reqNote": "詳細繳交清單見申請網站",
    "prestige": 1,
    "periodNote": "2027 年度兩期：3/1–6/30、7/1–10/31",
    "url": "https://audition.aafoundation.tw/general-info",
    "opensEst": "2027-08",
    "durationDays": [
      120,
      120
    ],
    "flexible": true,
    "nat": "any",
    "amount": "NT$5 萬加住宿費"
  },
  {
    "region": "tw",
    "country": "TW",
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "id": "kingcar-residency",
    "title": "金車文藝中心 藝術家駐館計畫",
    "org": "金車文教基金會",
    "type": "residency",
    "for": [
      "photo"
    ],
    "place": "台北 金車文藝中心承德館",
    "deadline": "2027-08-31",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "依 2027 年度 2026/8/1–8/31 收件、10 月書審、11 月面談、2027/1 月底公布推估",
    "fee": "unknown",
    "feeNote": "簡章沒有提到報名費",
    "gives": [
      "money",
      "studio",
      "show"
    ],
    "offers": "每期研創經費 NT$5 萬（含稅），承德館 4 樓空間使用權與基本佈展工具；期末個展；不含住宿；共 2 名、每期 1 名",
    "eligibility": "年滿 20 歲，具中華民國國籍或持在臺居留證、工作許可；不限藝術形式；需中文或英文基本溝通能力",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：官網線上報名",
      "個人簡歷、駐館企劃書、作品清冊（皆用指定模板）",
      "作品圖檔 8 到 10 張",
      "通過書審者參加現場面談",
      "駐館期間至少一場社區工作坊或講座"
    ],
    "prestige": 1,
    "periodNote": "2027 年度：6 月底到 9 月、9 月底到 12 月底兩期",
    "url": "https://www.kingcarart.org.tw/projects-detail/199",
    "opensEst": "2027-08",
    "flexible": true,
    "nat": "tw-res",
    "natNote": "外籍要有居留證或工作許可",
    "amount": "NT$5 萬"
  },
  {
    "id": "tcam-all-welcome",
    "title": "臺中市立美術館 All Welcome 打開門：徵件中（2028 年展覽）",
    "org": "臺中市立美術館",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺中 中美館 展覽室 B",
    "deadline": "2027-01-09",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章未列報名費；不收場租，館方提供展覽經費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "錄取至多 3 案，另備取 2 案；展覽室 B 每間分 2 個展區，每展區最高 NT$50 萬，同時申請兩展區最高 NT$100 萬（含稅，依政府採購法簽約），可用於創作費、運輸布卸、展場製作、文宣設計印刷、器材與藝術品保險；館方另提供展覽空間、宣傳與開幕活動；每檔以 16 週為原則（含布卸展）",
    "eligibility": "從事藝術創作的個人或團體，國籍與居住地不限；視覺藝術類，媒材形式不限，須依館方空間規劃；3 年內新作需占展出作品 50% 以上（以截止日為準）；鼓勵與策展人合作提案；展覽計畫須未曾公開發表；不收機關社團成果展、學校畢業展、升等或學分學位展及營利、宗教活動",
    "twEligible": "yes",
    "requirements": [
      "申請表（簡章附件 2）：基本資料、學歷、獲獎、專業與展出經歷",
      "身分證明文件影本（身分證、居留證或護照）與最高學歷證明影本",
      "計畫書（簡章附件 3，中文或英文）：創作動機與作品理念、展出作品清冊、展場設計規劃、經費概算表",
      "作品圖檔上傳個人雲端並在申請表附網址：圖片 JPEG 單張 3MB 以內，影音 MP3／MP4 3 分鐘以內",
      "作品集等其他參考資料",
      "email 寄 opencall@tcam.museum，主旨註明「中美館All Welcome 打開門：徵件中計畫－計畫名稱－申請人姓名」，3 天內未收到回信需主動聯繫"
    ],
    "prestige": 2,
    "added": "2026-12-07",
    "checked": "2026-12-28",
    "periodFrom": "2028-07",
    "periodTo": "2028-12",
    "periodNote": "2028 年下半年，實際檔期由館方安排",
    "results": "2027-03-15",
    "url": "https://www.tcam.museum/zh/news/opencallfor2028-ag",
    "anyMedium": true,
    "nat": "any",
    "amount": "最高 NT$100 萬"
  },
  {
    "id": "tcam-art-supporting",
    "title": "臺中市立美術館 Art Supporting Project 策展支持（2028 年展覽）",
    "org": "臺中市立美術館",
    "type": "opencall",
    "for": [
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺中 中美館 展覽室 B",
    "deadline": "2027-01-09",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章未列報名費；不收場租，館方提供展覽經費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "錄取 1 案，另備取 1 案；展覽室 B 每展區最高 NT$50 萬，同時申請兩展區最高 NT$100 萬（含稅，依政府採購法簽約），可用於策展費、運輸布卸、展場製作、文宣與保險；館方聘國內外策展人與專家擔任顧問導師並設觀察員，可在申請時提出希望的導師人選；展期 16 週為原則（含布卸展）",
    "eligibility": "從事視覺藝術策展規劃的個人或團體，國籍與居住地不限，媒材形式不限；申請者或團體成員 40 歲以下優先（以截止日為準）；展覽計畫須未曾公開發表；不收機關社團成果展、學校畢業展、升等或學分學位展及營利、宗教活動；獲選者需定期與顧問導師開會並提交紀錄或工作日誌",
    "twEligible": "yes",
    "requirements": [
      "申請表（簡章附件 2）：基本資料、學歷、獲獎、專業與展出經歷、重要著作",
      "身分證明文件影本（身分證、居留證或護照）與最高學歷證明影本",
      "計畫書（簡章附件 3，中文或英文）：策展動機與作品理念、展出作品清冊、展場設計規劃、經費概算表",
      "作品圖檔上傳個人雲端並在申請表附網址：圖片 JPEG 單張 3MB 以內，影音 MP3／MP4 3 分鐘以內",
      "作品集等其他參考資料",
      "email 寄 opencall@tcam.museum，主旨註明「中美館 Art Supporting Project 策展支持計畫－計畫名稱－申請人姓名」",
      "兩階段審查：書面審查後面談簡報"
    ],
    "prestige": 2,
    "added": "2026-12-07",
    "checked": "2026-12-28",
    "periodFrom": "2028-01",
    "periodTo": "2028-06",
    "periodNote": "2028 年上半年，實際檔期由館方安排",
    "results": "2027-03-15",
    "url": "https://www.tcam.museum/zh/news/opencallfor2028-ag",
    "nat": "any",
    "amount": "最高 NT$100 萬"
  },
  {
    "id": "tokas-icr",
    "title": "TOKAS 國際創作者駐村計畫（International Creator Residency）",
    "org": "Tokyo Arts and Space",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "東京 墨田區（TOKAS Residency）",
    "deadline": "2027-06-16",
    "dueTime": "18:00",
    "tz": "Asia/Tokyo",
    "status": "estimated",
    "estNote": "每年 5 到 6 月徵件；2027 屆於 2026/5/19 開放、6/16 18:00（JST）截止，依此推估下一屆",
    "fee": "unknown",
    "feeNote": "官網與簡章未提到報名費",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "依 2027 屆：三期（5–7 月、9–11 月、隔年 1–3 月）共約 6 位，每期 2 位；來回經濟艙機票、生活費每日 JPY 4,200、創作計畫費 JPY 300,000（皆未稅，另扣 20.42% 所得稅）；單人房 25 m² 與共用工作室（雙人組為 49 m² 雙人房，生活費與計畫費只給一人）",
    "eligibility": "居住在日本以外，視覺藝術、設計或建築 5 年以上經驗，英文可與駐村者及職員溝通，能獨立生活與工作；不限國籍與年齡；學生不能申請（博士候選人除外）；雙人組至少一人住在日本以外",
    "twEligible": "yes",
    "twNote": "簡章寫學生不能申請（博士候選人除外），碩士在學期間申請前先向 TOKAS 確認",
    "requirements": [
      "依上屆：英文申請表 PDF，需用 Adobe Reader 填寫，表格有字型與字數設定不可更改，檔名改為本人姓名",
      "推薦信 2 封：來自兩位不同的藝術、文化或教育領域推薦人，英文或日文，簽名並註明日期，A4 PDF，由申請人從線上表單上傳",
      "作品集 1 個 PDF：A4 橫式最多 6 頁、最多 3 件計畫、10MB 以內、單張圖 1MB 以內，文字需可選取，第 1 頁要有姓名並註明在各計畫中的角色",
      "影音以連結提供，連結需保持有效到評審結束（上屆為 9/15）",
      "線上表單送件；詢問需在截止前約 9 天送出"
    ],
    "prestige": 3,
    "added": "2026-12-07",
    "checked": "2026-12-14",
    "periodFrom": "2028-05",
    "periodTo": "2029-03",
    "periodNote": "依上屆推估：5–7 月、9–11 月、隔年 1–3 月三期擇一",
    "results": "2027-10",
    "url": "https://www.tokyoartsandspace.jp/en/archive/application/2026/20260430-317.html",
    "opensEst": "2027-05",
    "studentRule": "candidate",
    "amount": "計畫費 ¥30 萬"
  },
  {
    "id": "arko-art-studio",
    "title": "ARKO Art Studio 首爾平倉洞駐村",
    "org": "韓國文化藝術委員會 Arts Council Korea（ARKO 美術館）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "KR",
    "place": "首爾 平倉洞",
    "deadline": "2027-02-18",
    "dueTime": "23:59",
    "tz": "Asia/Seoul",
    "status": "estimated",
    "estNote": "2025 年開辦；2026 屆於 2026/2/2–2/18 23:59（KST）以 email 收件，依此推估 2027 屆",
    "fee": "unknown",
    "feeNote": "公告未提到報名費",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "依 2026 屆：每期 5 位、全年 10 位，3–7 月或 8–12 月擇一期；個人工作室 31–52 m²；每月製作費 KRW 500,000 與生活費 KRW 500,000；國際藝術家另實報實銷來回機票最高 KRW 2,000,000、住宿每月最高 KRW 1,200,000（或由主辦提供住處）；策展人媒合、導師、工作室參訪與 ARKO 美術館兩個月聯展；餐費、市內交通、簽證與保險自付",
    "eligibility": "依 2026 屆：不限國籍，5 年以上視覺藝術專業經歷（含研究與策展），英文流利；需能取得至少 4 個月的韓國簽證並開立韓國銀行帳戶；限個人申請，不收團體；當年獲 ARKO 定期補助者不能申請",
    "twEligible": "yes",
    "requirements": [
      "依上屆：全部使用官方指定的 .ppt 申請格式",
      "個人陳述：英文 500 words 以內",
      "創作實踐計畫：英文 500 words 以內",
      "作品集：圖檔最多 10 個（JPG 或 PDF），或影片 1 支（AVI／MP4，5 分鐘以內），附指定格式的介紹頁",
      "簡歷：展覽、計畫、駐村、獲獎、學歷，用指定格式",
      "全部附件合計 100MB 以內，email 寄 arkoresidency@arko.or.kr"
    ],
    "prestige": 2,
    "added": "2026-12-07",
    "checked": "2026-12-07",
    "periodFrom": "2027-03",
    "periodTo": "2027-12",
    "periodNote": "依上屆推估：3–7 月或 8–12 月擇一期",
    "results": "2027-03",
    "url": "https://www.arko.or.kr/artcenter/board/view/503?cid=716979",
    "opensEst": "2027-02",
    "amount": "每月 ₩100 萬"
  },
  {
    "id": "foto-bali-festival",
    "title": "FOTO Bali Festival Open Call",
    "org": "FOTO Bali Festival",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "sea",
    "country": "ID",
    "place": "峇里島 Nuanu Creative City",
    "deadline": "2027-01-24",
    "dueTime": "23:59",
    "tz": "Asia/Makassar",
    "status": "open",
    "fee": "free",
    "gives": [
      "show"
    ],
    "offers": "入選作品於 2027 FOTO Bali Festival（Nuanu Creative City）展出，主辦負擔製作與布展費用；沒有獎金或藝術家酬勞，不提供旅費與住宿",
    "eligibility": "不限國籍，投件時年滿 18 歲；作品不必與峇里島或印尼有關；2027 屆主題「Seen / Unseen: Sekala / Niskala」；接受攝影、攝影書與影片；進行中的計畫需完成 50% 以上並於 2027/5/1 前完成；AI 生成影像不收",
    "twEligible": "yes",
    "requirements": [
      "最多投兩組作品",
      "攝影：每組 5–20 張 JPEG，長邊 2,000 px、100 dpi、品質 8，依序編號",
      "攝影書：PDF，註明 dummy 或已出版及開本規格",
      "影片：MOV 或 MP4，720p 或 HD，10 分鐘以內、1GB 以內",
      "計畫說明 300 words 以內、簡介 150 words 以內（Word 或 PDF）"
    ],
    "prestige": 1,
    "added": "2026-12-07",
    "checked": "2026-12-28",
    "results": "2027-03",
    "url": "https://www.fotobalifestival.com/opencall",
    "periodFrom": "2027-06-04",
    "periodTo": "2027-07-11",
    "periodNote": "第三屆攝影節，峇里島 Tabanan 的 Nuanu Creative City",
    "changed": "2026-12-24",
    "changeNote": "已正式公告"
  },
  {
    "id": "mplus-sigg-fellowship",
    "title": "M+ 希克中國藝術研究資助計劃（Sigg Fellowship）",
    "org": "M+ 博物館",
    "type": "grant",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "HK",
    "place": "香港 M+",
    "deadline": "2028-11-30",
    "dueTime": "23:59",
    "tz": "Asia/Hong_Kong",
    "status": "estimated",
    "estNote": "約每兩年一屆（2020、2022/23、2024/25、2026/27）；2026/27 屆於 2026/11/30 23:59（UTC+8）截止、2027 年初公布，依此推估下一屆",
    "fee": "unknown",
    "feeNote": "官網未提到報名費",
    "gives": [
      "money",
      "travel"
    ],
    "offers": "依 2026/27 屆：HKD 200,000 資助，涵蓋旅費、生活、保險與研究費用；在 M+ 駐留 3–6 個月，可使用館藏、圖書館與檔案並與策展團隊交流；結束時在香港公開演講，並為 M+ Magazine 撰寫中文 7,500 字以上或英文 5,000 words 以上的文章",
    "eligibility": "個人或研究團體，不限國籍與年齡；需有相關領域研究所學位，或大學學位加 3 年以上相關工作或學術研究經驗；中文或英文讀寫流利；研究需與中國視覺藝術相關，且為新研究或未發表研究的延伸；需取得香港簽證；M+ 對研究成果有優先出版權",
    "twEligible": "yes",
    "requirements": [
      "依上屆：研究計畫 1,000 字以內（中文或英文擇一，英文為 1,000 words）",
      "完整簡歷：學歷、經歷、榮譽、獲獎與出版",
      "推薦信 2 封（學術或專業），由推薦人直接 email 寄給 M+",
      "入圍者可能需面試（實體或線上）"
    ],
    "prestige": 2,
    "added": "2026-12-07",
    "checked": "2026-12-07",
    "url": "https://www.mplus.org.hk/en/awards-and-fellowships/sigg-fellowship-for-chinese-art-research",
    "amount": "HK$20 萬"
  },
  {
    "id": "poyi",
    "title": "Pictures of the Year International（POY 84）",
    "org": "Pictures of the Year International（密蘇里大學新聞學院 Reynolds 新聞研究所）",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "美國密蘇里州哥倫比亞（線上投件，評審線上直播）",
    "deadline": "2027-01-10",
    "dueTime": "23:59",
    "tz": "America/Chicago",
    "status": "open",
    "fee": "paid",
    "feeAmount": 50,
    "feeCurrency": "USD",
    "feeNote": "先在 poy.org 付費取得代碼，再到 Picter 投件；2027/1/5 起漲為 US$60，以付費日為準，付費後可到截止前再完成投件",
    "gives": [
      "money"
    ],
    "offers": "1944 年創辦的新聞攝影與紀實年度獎；國際年度攝影師、年度攝影師、World Understanding Award、Environmental Vision Award 各 US$1,000 與 Tiffany 水晶獎座，各類別第一名獲獎牌",
    "eligibility": "業餘與專業攝影師皆可，獨立工作或任職媒體、通訊社、NGO 都可以；不收品牌內容、以雇主或客戶為題材的作品，以及缺乏編輯獨立性的官方媒體作品",
    "twEligible": "yes",
    "requirements": [
      "作品需於 2026/1/1–12/31 拍攝或首次發表；2025 年拍攝者需在 2026 年首次發表",
      "多數類別需曾由第三方媒體（紙本或線上）發表，個人網站與社群不算；未發表的圖片故事至少 60% 需為 2026 年拍攝",
      "每人最多 15 件，單張與圖片故事類別各最多 10 件",
      "JPG，長邊至少 3,000 像素、300 dpi，內嵌 IPTC（標題、作者、圖說、地點、拍攝日期）",
      "每張附英文圖說（含日期，不寫攝影者姓名）；影片與網頁類交 JPG 縮圖與網址",
      "不收擺拍（肖像除外）與 AI 生成或修改的影像"
    ],
    "prestige": 2,
    "source": "picter",
    "added": "2026-12-14",
    "checked": "2026-12-24",
    "url": "https://poy.org/84/rules.html",
    "amount": "獎金 US$1,000"
  },
  {
    "id": "sipf",
    "title": "新加坡國際攝影節 SIPF Open Call（作品集、攝影書）",
    "org": "Singapore International Photography Festival（DECK）",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "sea",
    "country": "SG",
    "place": "新加坡（雙年展，10 月到 11 月）",
    "deadline": "2028-05-31",
    "dueTime": "23:59",
    "tz": "Asia/Singapore",
    "status": "estimated",
    "fee": "paid",
    "feeNote": "2026 屆 PhMuseum 列報名費 €25–38（依類別）；2024 屆作品集 US$45、攝影書 US$30",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依上屆：入選者在 SIPF Open Call Showcase 展出；最佳作品集、最佳已出版攝影書、最佳 Dummy 各獲 SIPF Open Call Award SGD 2,000；交通住宿自理",
    "eligibility": "依上屆：開放國際藝術社群；攝影書（含 dummy）需在截止前完成實體",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "張數、文字與檔案規格列在 Picter 投件頁的 Categories 與 FAQ，下一屆公告後再補",
    "prestige": 2,
    "source": "picter",
    "added": "2026-12-14",
    "checked": "2026-12-14",
    "estNote": "雙年展；第 10 屆（2026）4/8 開放，PhMuseum 列 5/17 截止，Picter 顯示 5/31 23:59（新加坡時間），依此推估 2028 年第 11 屆",
    "url": "https://site.picter.com/sipf-opencall-2026",
    "opensEst": "2028-04",
    "amount": "獎金 S$2,000"
  },
  {
    "id": "co-berlin-talent",
    "via": "picter",
    "title": "C/O Berlin Talent Award 2028（Artist 藝術家組）",
    "org": "C/O Berlin Foundation",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "柏林 C/O Berlin（Amerika Haus）",
    "deadline": "2027-01-25",
    "dueTime": "12:00",
    "tz": "Europe/Berlin",
    "deadlineNote": "2027/1/5 11:00 開放投件，只收 20 天",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "show",
      "publish"
    ],
    "offers": "€5,000 獎金；在 C/O Berlin 舉辦個展並出版專書（收錄 Writer 組得主的訪談與評論文章），並與 Writer 組得主共同座談；主題「Networked Intimacies」",
    "eligibility": "創作生涯初期、展覽與出版經驗有限的攝影或鏡頭媒材藝術家；C/O Berlin 官網寫 35 歲以下（Picter 頁未寫年齡）；作品不能已在機構個展展出或出版成專書；未寫國籍限制",
    "twEligible": "yes",
    "requirements": [
      "作品須回應主題「Networked Intimacies」並使用攝影或鏡頭媒材",
      "經 Picter 線上投件，所有資料用英文"
    ],
    "reqNote": "張數、檔案格式與字數投件頁未寫，1/5 開放後再確認",
    "prestige": 2,
    "periodNote": "2027 春季由評審選出得主",
    "url": "https://site.picter.com/c-o-berlin-talent-award-2028-artist",
    "added": "2026-12-21",
    "checked": "2026-12-24",
    "amount": "獎金 €5,000"
  },
  {
    "id": "delfina-taiwan",
    "via": "artres",
    "title": "倫敦 Delfina Foundation 臺灣藝術家與策展人駐村",
    "org": "Delfina Foundation × 文化部駐英國代表處文化組",
    "type": "residency",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "GB",
    "place": "倫敦 Delfina Foundation",
    "deadline": "2027-02-22",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "依 2026 屆：12 週駐村，含臺灣倫敦來回經濟艙機票、機場接送一次、每日零用金 £35、材料費上限 £800、倫敦交通卡、單人雅房住宿（共用衛浴與廚房）；每年選 1 名",
    "eligibility": "臺灣籍當代藝術家或策展人，英文流利、出國不受限制（如兵役）；研究主題不限",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "2027 屆尚未公告；2026 屆依簡章填線上報名表（Cognito Forms），第一輪作品集書審、第二輪視訊面談，結束後 14 天內交 2,000 字以上心得報告",
    "prestige": 2,
    "periodNote": "2026 屆駐村期間為 6/25–9/11，3 月下旬通知結果",
    "estNote": "文化部與 Delfina 每年合作：2026 屆 2/22 截止、2025 屆 3/9、2023 屆 2/28；12/21 查官網 2027 屆尚未公告，依 2026 屆推估",
    "url": "https://www.delfinafoundation.com/open-calls/current/open-call-for-taiwanese-artists-and-curators-10-43557/",
    "added": "2026-12-21",
    "checked": "2026-12-21",
    "durationDays": [
      84,
      84
    ],
    "nat": "tw",
    "amount": "每日 £35"
  },
  {
    "id": "quai-branly-photo",
    "via": "phmuseum",
    "title": "法國凱布朗利博物館攝影獎 2027",
    "org": "Musée du quai Branly – Jacques Chirac",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "FR",
    "place": "巴黎",
    "deadline": "2027-03-15",
    "dueTime": "23:59",
    "tz": "Europe/Paris",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel"
    ],
    "offers": "選 2 位得主，各 €30,000 製作新計畫（含作品權利轉讓）；博物館負擔來巴黎沖印輸出的交通、日支與住宿及最終作品製作，入選作品進入館藏",
    "eligibility": "非歐洲的攝影師或以攝影創作的藝術家（非洲、美洲、亞洲、大洋洲），不限年齡、不限主題；不以新手為對象，重視資歷，優先超越傳統紀實或報導的計畫",
    "twEligible": "yes",
    "requirements": [
      "原創計畫提案",
      "身分證明文件",
      "簡歷",
      "作品集",
      "意圖說明（note of intent）",
      "計畫影像",
      "經 démarches-simplifiées 線上平台（mqb_prixphoto_2027）申請"
    ],
    "reqNote": "張數、檔案格式與字數見官方 PDF 簡章",
    "prestige": 2,
    "url": "https://www.quaibranly.fr/en/node/6542",
    "added": "2026-12-21",
    "checked": "2026-12-21",
    "nat": "some",
    "natNote": "限非歐洲攝影師",
    "amount": "€30,000"
  },
  {
    "id": "fotografia-europea",
    "via": "phmuseum",
    "title": "Fotografia Europea 2027 Open Call（主題 Imparare dagli altri）",
    "org": "Fotografia Europea（Fondazione Palazzo Magnani × 雷焦艾米利亞市）",
    "type": "opencall",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "IT",
    "place": "義大利 雷焦艾米利亞",
    "deadline": "2027-01-15",
    "dueTime": "13:00",
    "tz": "Europe/Rome",
    "status": "open",
    "fee": "paid",
    "feeAmount": 25,
    "feeCurrency": "EUR",
    "feeNote": "每件 €25，PayPal 付款",
    "gives": [
      "money",
      "show"
    ],
    "offers": "選出的計畫獲 €3,000 展覽製作費，納入 2027 攝影節正式節目（4/22–6/6）；主辦提供展場、布卸展協調、展期保險與宣傳（外部合作者酬勞由製作費支出）",
    "eligibility": "在歐洲出生或居住的攝影師、策展人與團體，不限年齡",
    "twEligible": "eu",
    "twNote": "限在歐洲出生或居住；住荷蘭可申請，回台後不符資格",
    "requirements": [
      "10 張影像（合計 10 MB 以內）",
      "藝術家與計畫資料",
      "線上報名表",
      "繳費證明"
    ],
    "reqNote": "文字長度官方頁未寫",
    "prestige": 2,
    "results": "2027-02",
    "periodFrom": "2027-04-22",
    "periodTo": "2027-06-06",
    "periodNote": "2 月中前公布結果",
    "url": "https://www.fotografiaeuropea.it/fe2027-open-call/",
    "added": "2026-12-21",
    "checked": "2026-12-21",
    "amount": "製作費 €3,000",
    "photocur": true
  },
  {
    "id": "fesk-book-award",
    "via": "phmuseum",
    "title": "FE+SK Book Award 2027 攝影書出版獎",
    "org": "Fotografia Europea × Skinnerboox",
    "type": "photobook",
    "for": [
      "photo",
      "curator"
    ],
    "region": "eu",
    "country": "IT",
    "place": "義大利 雷焦艾米利亞（Fotografia Europea）",
    "deadline": "2027-01-29",
    "dueTime": "13:00",
    "tz": "Europe/Rome",
    "status": "open",
    "fee": "paid",
    "feeAmount": 10,
    "feeCurrency": "EUR",
    "feeNote": "€10，PayPal 付款",
    "gives": [
      "publish"
    ],
    "offers": "由 Skinnerboox 出版攝影書，印量 500 本，在 Fotografia Europea 開幕週（2027/4/22–25）發表",
    "eligibility": "攝影師、策展人與團體，不限年齡與國籍；計畫不必已編輯設計，印量 100 本以下的自費出版品也可投",
    "twEligible": "yes",
    "requirements": [
      "線上表單",
      "計畫 PDF 一份（25 MB 以內）",
      "繳費證明"
    ],
    "reqNote": "頁數與文字要求見官方 Terms PDF",
    "prestige": 1,
    "periodFrom": "2027-04-22",
    "periodTo": "2027-04-25",
    "url": "https://www.fotografiaeuropea.it/en/fesk-book-award/",
    "added": "2026-12-21",
    "checked": "2026-12-21",
    "photocur": true
  },
  {
    "id": "george-town-festival",
    "via": "otm-asia",
    "title": "喬治市藝術節 George Town Festival 2027 國際徵件",
    "org": "George Town World Heritage Incorporated（GTWHI）",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "sea",
    "country": "MY",
    "place": "馬來西亞 檳城 喬治市",
    "deadline": "2026-12-31",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章沒提到申請費",
    "gives": [
      "show",
      "stay",
      "travel"
    ],
    "offers": "入選計畫在 2027/8/6–15 藝術節呈現，主題 Adanya Bersama（共存）。主辦負擔國際與馬國境內交通、檳城飯店、餐食、場地與演出拍攝許可；藝術家費和製作費由你在預算裡提出，由主辦決定",
    "eligibility": "馬來西亞與國際的藝術家、創作者與團體，類型不限，歡迎跨國與跨領域合作；簡章沒特別寫攝影",
    "twEligible": "yes",
    "requirements": [
      "5 頁提案：計畫內容、目標觀眾、類型、技術需求、申請者與團隊介紹、是否參加過、合作單位或贊助",
      "3 分鐘短片連結",
      "預算表，寫明希望藝術節負擔哪些（藝術家費、製作費）",
      "email 到 proposal@georgetownfestival.com"
    ],
    "prestige": 2,
    "periodFrom": "2027-08-06",
    "periodTo": "2027-08-15",
    "url": "https://gtwhi.com.my/george-town-festival/",
    "added": "2026-12-21",
    "checked": "2026-12-25",
    "anyMedium": true,
    "deadlineNote": "馬來西亞時間 12/31 前寄到主辦信箱，簡章沒寫幾點",
    "results": "2027-03"
  },
  {
    "id": "acc-creators",
    "title": "光州國立亞洲文化殿堂 ACC CREATORS 駐村",
    "org": "National Asian Culture Center（ACC）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "KR",
    "place": "光州",
    "deadline": "2027-03-01",
    "dueTime": "23:59",
    "tz": "Asia/Seoul",
    "status": "estimated",
    "estNote": "2026 屆 2/13–3/1 收件，駐村 6/27–11/30",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio",
      "show"
    ],
    "offers": "駐村約 5 個月；每人津貼 KRW 250 萬、計畫製作費 KRW 2,000–3,000 萬，提供交通、工作室與住宿；選 8 組，期末聯展",
    "eligibility": "藝術、媒體、設計、建築、工程等領域的藝術家、創作者、研究者，最多 2 人一組；依年度主題提案（2026 年：Speculative Communities）",
    "twEligible": "check",
    "twNote": "2026 屆公告摘要沒有寫國籍限制，申請前看完整簡章",
    "requirements": [
      "依 2026 屆：指定格式的計畫提案",
      "簡歷與作品集 PDF（格式不拘）",
      "書面審查後有線上簡報與面試"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.acc.go.kr/en/",
    "opensEst": "2027-02",
    "durationDays": [
      150,
      150
    ],
    "amount": "津貼 ₩250 萬"
  },
  {
    "id": "cmp-eda",
    "title": "勤美術館 EDA Platform 2027 公開徵件",
    "org": "勤美璞真文化藝術基金會・勤美術館",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台中勤美術館（另有勤美誠品綠園道戶外 LED）",
    "deadline": "2027-02-01",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到報名費，簡章在 Google 雲端；展售作品依定價 65% 給創作者（媒體報導）",
    "gives": [
      "show"
    ],
    "offers": "2027 主題「當代症候群：蒐藏液態的我們」（總策劃法咪咪）。四類：一般展區（不限媒材，展售）、365 當代共感標本（20 公分立方內，售價 NT$3,650）、Window Shopping 櫥窗實驗（5 組，各 NT$5 萬製作補助）、流動世代 30 秒影像（戶外 LED 播放）",
    "eligibility": "年滿 20 歲的創作者（媒體報導）；國籍限制官網頁面未寫，詳見簡章",
    "twEligible": "yes",
    "requirements": [
      "Google 表單線上報名，四個展區的表單不同",
      "投件作品簡報，用官方公版",
      "一般展區尺寸不限；共感標本 20×20×20 公分以內；櫥窗 3×2×1 公尺的裝置；流動世代 30 秒影像，可用 AI"
    ],
    "prestige": 1,
    "added": "2026-12-15",
    "checked": "2026-12-25",
    "periodFrom": "2027-06",
    "periodNote": "6 月中或 7 月中起展出",
    "results": "2027-03",
    "url": "https://cmp-inspiration.org.tw/eda-call/",
    "anyMedium": true,
    "nat": "check"
  },
  {
    "id": "huashan-visual",
    "title": "華山 1914 年度視覺藝術展覽徵件",
    "org": "華山 1914 文化創意產業園區",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台北華山（芳釀所、鍋爐室或數位櫥窗）",
    "deadline": "2027-02-11",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "deadlineNote": "第一梯；第二梯 2027/7/15 截止（簡章另一處寫 7/30，投件前向華山確認）；第一梯 2/26 公告",
    "status": "open",
    "fee": "unknown",
    "feeNote": "專案場租優惠或場租免費，依入選作品的展出場域與檔期另議，金額未公開",
    "gives": [
      "money",
      "show"
    ],
    "offers": "華山場館、戶外空間或數位櫥窗展出；執行經費最高 NT$30 萬（含稅）；2027 主題「登入／登出：2027 數位原民的生存說明書」，分視覺展覽類與數位生成類共六個子題",
    "eligibility": "中華民國國籍或合法居留的外籍人士，在國內從事視覺、科技、新媒體、生成式藝術、裝置或跨域創作的個人或團隊；特別鼓勵動態視覺、即時生成與互動裝置",
    "twEligible": "yes",
    "requirements": [
      "線上報名表單（SurveyCake）",
      "依公版簡報製作提案計畫書，存成 PDF 上傳：創作理念、與主題及子題的關聯、設置方式與空間配置、作品視覺模擬圖",
      "入選者需提供 30 秒到 1 分鐘創作紀錄影像並發 2 則社群貼文"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-24",
    "url": "https://www.huashan1914.com/news/2027%20%E5%B9%B4%E5%BA%A6%E8%A6%96%E8%A6%BA%E8%97%9D%E8%A1%93%E5%B1%95%E8%A6%BD%E5%BE%B5%E4%BB%B6%E8%BE%A6%E6%B3%95",
    "results": "2027-02-26",
    "changed": "2026-11-30",
    "changeNote": "第一梯截止改為 2/11",
    "anyMedium": true,
    "nat": "tw-res",
    "amount": "最高 NT$30 萬"
  },
  {
    "id": "kingcar-gallery",
    "title": "金車藝術空間 年度個展徵件",
    "org": "金車文藝中心 KCCA",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "金車文藝中心安排的展出空間",
    "deadline": "2027-06-30",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "2027 年度（展期 2027/2–2028/2）在 2026/6/1–6/30 收件，8 月公布第一階段",
    "fee": "unknown",
    "feeNote": "簡章沒有提到費用",
    "gives": [
      "show"
    ],
    "offers": "個展 1.5 到 2 個月，展出地點由金車協調安排",
    "eligibility": "20 到 45 歲的藝術創作者；分平面、立體、其他藝術創作三類（攝影沒有明列）",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：線上報名，作品照片至少 8 件，每張標註姓名、作品名稱、媒材、尺寸、年份",
      "通過者參加兩天展前訓練，再交展覽企劃案"
    ],
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.kingcarart.org.tw/projects-detail/197",
    "anyMedium": true,
    "opensEst": "2027-06",
    "nat": "check"
  },
  {
    "id": "chengmei-gallery",
    "title": "成美藝廊 年度展覽徵件",
    "org": "頂新和德文教基金會",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "彰化永靖",
    "deadline": "2027-08-31",
    "status": "estimated",
    "estNote": "2027 年度在 2026/7/1–8/31 收件，10 月底公布",
    "fee": "free",
    "feeNote": "入選免費展出（報名費沒有提到）",
    "gives": [
      "show"
    ],
    "offers": "在成美藝廊免費展出，可搭配導覽、講座、工作坊、親子活動",
    "eligibility": "國內外藝術工作者、藝文團體、學校與素人創作者，不限媒材與形式",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應繳資料見基金會的徵件簡章",
    "prestige": 1,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.cna.com.tw/postwrite/chi/437782",
    "anyMedium": true,
    "opensEst": "2027-07",
    "nat": "any"
  },
  {
    "id": "aoyf",
    "title": "AOYF 人權攝影獎",
    "org": "AOYF × 日內瓦攝影中心",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "CH",
    "place": "日內瓦",
    "deadline": "2027-12-20",
    "dueTime": "23:59",
    "tz": "Europe/Zurich",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依第七屆（主題「後真相：受質疑的現實」）：首獎 CHF 10,000（現金 CHF 7,000＋計畫發展金 CHF 3,000），其餘 4 位決選各 CHF 1,000；5 位決選各有最高 CHF 1,500 製作支援，2027/6/16–8/21 於日內瓦圖書館 Espace Ami-Lullin 聯展（日內瓦攝影中心主辦）",
    "eligibility": "18 歲以上藝術家，不限國籍與居住地，不需藝術學歷；個人或團體皆可，每人（每團體）限投一件",
    "twEligible": "yes",
    "requirements": [
      "依第七屆：計畫標題",
      "8–25 張影像，或動態影像作品 10 分鐘以內（全片或節錄）",
      "計畫陳述 300 字以內（英文字數）",
      "藝術家簡介 150 字以內（英文字數），附聯絡資訊",
      "圖說與相關技術資訊",
      "經 Picter 投件"
    ],
    "reqNote": "檔案格式與大小官方頁未寫",
    "prestige": 2,
    "source": "picter",
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://site.picter.com/aoyf-prize-2027",
    "estNote": "依第七屆 2026/12/20 23:59（蘇黎世時間）截止推估；官方沒寫明是否每年舉辦",
    "amount": "首獎 CHF 10,000"
  },
  {
    "id": "rokko-meets-art",
    "via": "ncaf-results",
    "title": "神戶六甲山藝術節 公開徵件（神戸六甲ミーツ・アート）",
    "org": "神戸六甲ミーツ・アート 事務局",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "ea",
    "country": "JP",
    "place": "神戶 六甲山",
    "deadline": "2027-04-05",
    "status": "estimated",
    "estNote": "依 2026 屆 2/1–4/5 收件推估；官方新聞稿說 2027 屆徵件細節 2026 年 12 月起公布",
    "opensEst": "2027-02",
    "fee": "unknown",
    "feeNote": "徵件頁未提報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依 2026 屆：約 15 組入選，每組製作補助 JPY 300,000，作品在六甲山各場地戶外或室內展出（2026 屆展期 8/29–11/29）",
    "eligibility": "依 2026 屆：不限年齡、國籍、職業或業餘；提案需因應六甲山場地",
    "twEligible": "yes",
    "requirements": [
      "依 2026 屆：作品計畫書（官方表格），PDF 2MB 以內",
      "網路或郵寄投件，郵寄以郵戳為憑"
    ],
    "prestige": 2,
    "added": "2026-12-22",
    "checked": "2026-12-22",
    "url": "https://rokkomeetsart.jp/koubo/",
    "amount": "製作費 ¥30 萬"
  },
  {
    "id": "otte1",
    "via": "ncaf-results",
    "title": "otte1 藝術家之家駐村獎學金（Künstlerhaus Eckernförde）",
    "org": "otte1 Künstlerhaus Eckernförde",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "DE",
    "place": "德國北部 埃肯弗德（波羅的海岸）",
    "deadline": "2027-08-31",
    "status": "estimated",
    "estNote": "官網：2027 年度申請已結束，通常夏天收隔年度；往年查到 8/31 截止，依此推估 2028 年度",
    "opensEst": "2027-06",
    "fee": "free",
    "feeNote": "官網未收申請費",
    "gives": [
      "stay",
      "studio"
    ],
    "offers": "約 3 個月駐村獎學金，提供住宿與工作室；彙整站寫每月 EUR 1,000，官網金額待下一屆簡章確認",
    "eligibility": "視覺藝術、作曲、文學三類；國籍條件以下一屆簡章為準",
    "twEligible": "check",
    "twNote": "國藝會補助名單有台灣藝術家去過，但官網沒寫明國籍條件",
    "requirements": [],
    "reqNote": "下一屆簡章未公布",
    "prestige": 1,
    "added": "2026-12-22",
    "checked": "2026-12-22",
    "url": "https://www.otte1.org/en/application/",
    "durationDays": [
      90,
      90
    ]
  },
  {
    "id": "skowhegan",
    "via": "ncaf-results",
    "title": "Skowhegan 夏季駐村（School of Painting & Sculpture）",
    "org": "Skowhegan School of Painting & Sculpture",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "US",
    "place": "美國緬因州 Skowhegan",
    "deadline": "2027-10-16",
    "dueTime": "23:59",
    "tz": "America/New_York",
    "status": "estimated",
    "estNote": "依 2027 年夏季梯次 2026/9/1–10/16 收件推估 2028 年夏季梯次",
    "opensEst": "2027-09",
    "fee": "paid",
    "feeAmount": 25,
    "feeCurrency": "USD",
    "feeNote": "申請費 USD 25，最後兩天 USD 50",
    "selfFunded": true,
    "costAmount": 6000,
    "costCurrency": "USD",
    "costNote": "學費 USD 6,000；錄取不看財務狀況，可申請獎學金減免",
    "gives": [],
    "offers": "每年夏天約 9 週的密集駐村（2027 年為 6/5–8/7），有駐校藝術家與評圖；國際上很有分量的新銳藝術家計畫",
    "eligibility": "新銳視覺藝術家，不限國籍；名稱雖是繪畫雕塑，作品也可以交影片",
    "twEligible": "yes",
    "twNote": "國藝會補助過台灣藝術家的攝影雕塑計畫前往",
    "requirements": [
      "依上屆：作品 10 張，或 6 分鐘以內影片",
      "短片自述",
      "線上申請"
    ],
    "prestige": 3,
    "added": "2026-12-22",
    "checked": "2026-12-22",
    "url": "https://skowheganart.org/school/",
    "durationDays": [
      63,
      63
    ]
  },
  {
    "id": "kmfa-inbetween",
    "via": "ntpc-forward",
    "title": "高美館 縫隙計畫 KMFA：IN-BETWEEN 園區空間藝術徵件",
    "org": "高雄市立美術館",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "高雄 高美館園區",
    "deadline": "2027-04-30",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "公告沒提到報名費",
    "gives": [
      "show"
    ],
    "offers": "入選作品在高美館園區展出；上一屆選 7 組，2026/7/31 到 2027/4/6 展出，多為回應園區環境的裝置與光影作品。名額與製作費公告沒寫",
    "eligibility": "具中華民國國籍、18 到 40 歲的個人，或大專院校學生，或由上述成員組成的公司",
    "twEligible": "yes",
    "twNote": "有 40 歲上限；要能在戶外園區呈現，純平面攝影是否合適先問館方",
    "requirements": [
      "線上報名表單"
    ],
    "reqNote": "簡章還沒在高美館官網找到，作品與計畫書格式待簡章公布；場勘說明會 2027/2/19 上午 10:00 於高美館行政區入口，聯絡 07-5550331 分機 348",
    "prestige": 2,
    "added": "2026-12-22",
    "checked": "2026-12-22",
    "url": "https://www.culture.ntpc.gov.tw/xceventsnews/cont?xsmsid=0G295700334178642420&qcat=0G295700339806157906&sid=0Q351573863990807814",
    "nat": "check",
    "natNote": "個人限台灣籍，學生組國籍待確認"
  },
  {
    "id": "hanpaoteh-open-call",
    "title": "南藝大 漢寶德紀念館 Open Call 新銳徵件",
    "org": "國立臺南藝術大學 漢寶德紀念館",
    "type": "venue",
    "for": [
      "photo",
      "curator"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "臺南 官田（漢寶德紀念館 2 樓）",
    "deadline": "2027-03-20",
    "status": "estimated",
    "estNote": "2024 年起每年一屆；依 2025 屆 2024/12/1–2025/3/20 收件推估。12/28 官網下載區只有「2026 Open Call 新銳徵件計畫」連結，沒有日期，2027 屆還沒看到公告",
    "opensEst": "2026-12",
    "fee": "free",
    "feeNote": "入選不收場租；公告沒提到報名費",
    "gives": [
      "show"
    ],
    "offers": "依 2025 屆：免費使用紀念館 2 樓展覽空間，並提供布卸展技術諮詢；不直接給製作費，但會開場地證明，可以拿去申請其他補助",
    "eligibility": "依 2025 屆：藝術創作者、策展人，個人（中華民國國籍、滿 18 歲）或立案團體；主題與媒材不限，不收已公開展出過的展覽",
    "twEligible": "yes",
    "requirements": [
      "依 2025 屆：申請表、展覽計畫書、宣傳授權同意書",
      "計畫書 20 頁以內：策展計畫、策展人或團隊簡歷、藝術家簡歷、作品圖像與清單、展場規劃",
      "每件平面作品全貌圖 1 張、局部圖 3 到 4 張，JPG 300dpi，每張 1 到 3MB",
      "影音作品 5 分鐘以內，附連結",
      "以 email 寄雲端連結"
    ],
    "prestige": 1,
    "added": "2026-12-22",
    "checked": "2026-12-28",
    "url": "https://hptmm.tnnua.edu.tw/p/412-1074-4033.php?Lang=zh-tw",
    "nat": "tw"
  },
  {
    "id": "moc-made-in-taiwan",
    "via": "ntpc-forward",
    "title": "Made In Taiwan 新人推薦特區（ART TAIPEI 2027）",
    "org": "文化部",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "臺北世貿一館 ART TAIPEI 臺北國際藝術博覽會",
    "deadline": "2027-02-26",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "free",
    "feeNote": "簡章未列報名費；作品售出時刷卡款先扣 3% 手續費，餘額與媒合畫廊五五分帳（含稅），藝術家所得另扣 10% 所得稅",
    "gives": [
      "money",
      "show"
    ],
    "offers": "選 8 位或組（另備取 2）；ART TAIPEI 約 20 平方公尺展位，含基本隔板與燈光；文化部補助 NT$10 萬（材料、運輸、裝框、保險、布卸展與博覽會期間交通住宿，不足自付）；畫廊媒合銷售、記者會與行銷；可進藝術銀行購藏審查；與畫廊簽個展合約者可再申請個展補助",
    "eligibility": "1987 年 1 月以後出生、具中華民國國籍；目前沒有畫廊經紀或展覽代理合約；未曾參加過本特區；不限媒材（含攝影、影像、數位、裝置）；團體每位成員都要符合",
    "twEligible": "yes",
    "requirements": [
      "文化部獎補助資訊網線上申請，送出後不能修改",
      "申請表、個資同意書與切結書（附件 1，需簽名）",
      "作品摘要、作品資料（含 300 字以內創作理念）、展覽獲獎典藏經歷（附件 2–4）",
      "主要作品 1 件與參考作品 5 件；系列作品附全景 1 張與局部 2 張",
      "圖檔 JPG 2–20MB、300 dpi、至少 3000×3000 px",
      "影片 wmv、avi 或 mp4，720p 以上，3 分鐘以內精華版加完整版，合計 600MB 以內",
      "複審：A4 展出規劃與約 3 分鐘、5 頁簡報，帶作品或模型面談"
    ],
    "prestige": 2,
    "periodFrom": "2027-10-28",
    "periodTo": "2027-11-01",
    "periodNote": "10/28 預展，10/29–11/1 展出；初審 3–4 月、複審 4–5 月，6 月藝術家與畫廊說明會",
    "results": "2027-05",
    "url": "https://www.culture.ntpc.gov.tw/xceventsnews/cont?xsmsid=0G295700334178642420&qcat=0G295700339806157906&sid=0Q350608598240163686",
    "reqNote": "網址為新北市文化局轉知頁（附簡章 PDF），正式申請在文化部獎補助資訊網",
    "anyMedium": true,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "nat": "tw",
    "amount": "補助 NT$10 萬"
  },
  {
    "id": "clab-creators",
    "via": "clab-opencall",
    "title": "C-LAB CREATORS 創作／研發支持計畫",
    "org": "臺灣當代文化實驗場 C-LAB（臺灣生活美學基金會）",
    "type": "grant",
    "for": [
      "photo",
      "curator"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台北 臺灣當代文化實驗場（空總）",
    "deadline": "2027-01-28",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "新聞稿未提報名費",
    "gives": [
      "money",
      "studio"
    ],
    "offers": "每案最高 NT$60 萬（工作費與計畫執行費），最長 8 個月 C-LAB 工作室進駐，顧問陪伴與年度觀察員，分享會、工作室訪視與期末聯合發表",
    "eligibility": "各類跨域實踐或藝術創作，形式含創作、製作、研究、調查、交流、技術與內容開發、展演；重視過程中的實驗與公共性。往年要具中華民國國籍、年滿 18 歲，可多人聯名",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "2027 年的辦法要到 C-LAB 徵件系統看，這裡讀不到。2025 屆要上傳身分證明等資料、每人限投一件、每月至少進駐兩週，今年以新辦法為準。可寫信問 creators@clab.org.tw",
    "prestige": 2,
    "periodNote": "徵件期間 2026/12/15–2027/1/28 17:00；進駐最長 8 個月",
    "url": "https://open-call.clab.org.tw/brd/creators-2027/",
    "anyMedium": true,
    "added": "2026-12-24",
    "checked": "2026-12-25",
    "nat": "check",
    "natNote": "往年限台灣籍，今年待確認",
    "amount": "最高 NT$60 萬"
  },
  {
    "id": "hasselblad-photobook",
    "via": "picter",
    "source": "picter",
    "title": "Hasselblad Foundation 國際攝影書獎助（Photo Book Grants）",
    "org": "Hasselblad Foundation（瑞典哈蘇基金會）",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "SE",
    "place": "瑞典哥德堡（Picter 線上投件）",
    "deadline": "2027-03-15",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "publish"
    ],
    "offers": "2027 年選兩名，各 SEK 100,000。依 2026 屆：書中需標註基金會為共同出資並放 logo，出版後交 5 本簽名書，需參加基金會相關活動",
    "eligibility": "開放國際申請，個人或團體皆可；補助尚未出版、已大致完成編輯與設計的攝影書計畫，不追溯補助已出版的書",
    "twEligible": "yes",
    "requirements": [
      "PDF 數位 dummy",
      "英文計畫說明（書可以是任何語言）",
      "依上屆：封面或實體 dummy 照片 JPG",
      "說明 dummy 是實體或以數位、AI 工具製作"
    ],
    "prestige": 2,
    "url": "https://www.hasselbladfoundation.org/en/stipend/photo-book-fellowships/",
    "added": "2026-12-24",
    "checked": "2026-12-27",
    "amount": "SEK 100,000",
    "deadlineNote": "2027/1/1 開始收件；官網沒寫幾點",
    "changed": "2026-12-27",
    "changeNote": "正式公告：1/1 到 3/15 收件（原本推估 4/1）"
  },
  {
    "id": "phmuseum-grant",
    "via": "phmuseum",
    "title": "PhMuseum Photography Grant",
    "org": "PhMuseum（義大利波隆那）",
    "type": "grant",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "IT",
    "place": "線上投件；得主於 PhEST（義大利 Monopoli）、PhMuseum Lab（波隆那）與羅茲 Fotofestiwal 展出",
    "deadline": "2027-02-18",
    "status": "open",
    "fee": "paid",
    "feeAmount": 30,
    "feeCurrency": "EUR",
    "feeNote": "報名費 €30；2027/1/12 開放投件",
    "gives": [
      "money",
      "stay",
      "travel",
      "show"
    ],
    "offers": "獎金共 €10,000（首獎 €5,000、二獎 €2,000、三獎 €1,000）、New Generation Prize €2,000；三檔個展（PhEST 2027 夏季、PhMuseum Lab 2028/2、羅茲 Fotofestiwal 2027/6），製作與差旅住宿由主辦負擔；9 名入圍者線上作品集指導；最多 40 件入圍作品在羅茲、Kranj Foto Fest 與 Photobook Mania 放映",
    "eligibility": "以主題、敘事或概念為核心的攝影計畫，可投一案以上",
    "twEligible": "yes",
    "twNote": "官方頁沒有國籍與年齡限制",
    "requirements": [
      "每案 5 到 20 張照片",
      "可投一案以上"
    ],
    "reqNote": "文字長度與檔案格式官方頁未寫",
    "prestige": 2,
    "results": "2027-04",
    "periodNote": "3 月評審，4 月公布入圍",
    "url": "https://phmuseum.com/awards/phmuseum-2027-photography-grant",
    "added": "2026-12-24",
    "checked": "2026-12-25",
    "amount": "首獎 €5,000"
  },
  {
    "id": "jiawo-art-project",
    "via": "tasa",
    "title": "加沃藝術計畫（新竹）",
    "org": "加沃文行",
    "type": "venue",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "新竹市北區西門街 258 號 加沃文行",
    "deadline": "2027-12-21",
    "status": "estimated",
    "estNote": "2027 屆於 2026/12/21 截止、12/30 公布，依此推估下一屆",
    "fee": "free",
    "feeNote": "作品往返運費、包裝與特殊製作費自付",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依 2027 屆：選 6 位聯展，創作材料費最高 NT$2 萬（含稅與健保），在公共藝文場館展出且展 5 件以上個人作品者另加最高 NT$1 萬；免費展場與基本硬體、行政與推廣，展期辦工作坊與講座，可協助銷售",
    "eligibility": "依 2027 屆：年滿 20 歲、目前無畫廊專屬經紀合約的個人；不限媒材與形式",
    "twEligible": "yes",
    "requirements": [
      "依上屆：申請表（打字）",
      "依上屆：近三年參考作品最多 5 件（平面 100×100 cm、立體 60×60×60 cm、數位 5 分鐘以內，檔案 100MB 以內）",
      "依上屆：輔助資料最多 3 件（作品集、圖錄、出版品）",
      "依上屆：雲端連結 email 投件，主旨「2027加沃藝術計畫申請表_姓名」"
    ],
    "prestige": 1,
    "periodNote": "2027 屆展期暫定 2027/4/7–6/5",
    "url": "https://tasa-tw.org/open-call-zh/tasa-228906.html",
    "reqNote": "網址為 TASA 轉貼頁，主辦方簡章為 Google 文件",
    "anyMedium": true,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "nat": "check",
    "amount": "材料費 NT$2 萬"
  },
  {
    "id": "phodar-biennial",
    "via": "phodar",
    "title": "Phodar 國際攝影節雙年展 第 14 屆徵件（主題 Traces Remain）",
    "org": "Phodar Foundation",
    "type": "award",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "BG",
    "place": "保加利亞 索菲亞",
    "deadline": "2027-01-01",
    "status": "open",
    "deadlineNote": "官網沒寫幾點與時區，並說可能不另通知就延長",
    "fee": "unknown",
    "feeNote": "規則頁沒提報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "大獎 €2,000、人道攝影獎 €600、新人獎 €600；得獎作品在索菲亞的 Phodar 攝影節展出，收進當屆攝影書與線上得獎展",
    "eligibility": "滿 18 歲，專業或業餘，不限國籍；2025/1/1 以後拍攝，更早開始的長期計畫除外；每人限一組系列，投大獎組或新人組其中一組",
    "twEligible": "yes",
    "requirements": [
      "8 到 20 張的完整系列",
      "JPG，長邊 3000 像素以上、300 DPI，依展示順序編號",
      "系列名稱、姓名、email、國家"
    ],
    "prestige": 1,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://phodar.net/en/regulations",
    "amount": "大獎 €2,000"
  },
  {
    "id": "hk-photobook-market",
    "via": "hk-photobook",
    "title": "香港攝影書市集 2027 招募參展攤位",
    "org": "香港攝影書節 Hong Kong Photobook Festival（光影作坊）",
    "type": "photobook",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "HK",
    "place": "香港 尖沙咀 HEATH（重慶大廈地庫）",
    "deadline": "2027-02-05",
    "dueTime": "23:59",
    "tz": "Asia/Hong_Kong",
    "status": "open",
    "fee": "unknown",
    "feeNote": "報名表沒提報名費；錄取後付桌位費 HKD 400（共用半桌）到 HKD 1,200（全桌加展示牆），除特殊原因不退",
    "gives": [],
    "offers": "2027/5/14–16 三天的攝影書市集攤位，桌面 120 × 60 公分；海外參展者有合作飯店優惠碼",
    "eligibility": "攝影書創作者、攝影師、藝術家、團體、出版社；香港與海外都可報名，由主辦依作品風格與編輯品質挑選",
    "twEligible": "yes",
    "twNote": "要有人全程顧攤，機票住宿自理",
    "requirements": [
      "簡介 100 字以內，與最新作品或出版品介紹",
      "書目：書名、說明、作者、ISBN",
      "Logo（600 × 600 像素以內）",
      "宣傳圖最多 10 張，每張 5MB 以內",
      "中文或英文填寫"
    ],
    "prestige": 1,
    "periodFrom": "2027-05-14",
    "periodTo": "2027-05-16",
    "results": "2027-02-20",
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://hkphotobookfest.org/?p=2858"
  },
  {
    "id": "indian-photo-festival",
    "via": "indian-photo-festival",
    "title": "Indian Photo Festival 徵件（展覽、攝影書）",
    "org": "Indian Photo Festival",
    "type": "opencall",
    "for": [
      "photo",
      "curator"
    ],
    "region": "sa",
    "country": "IN",
    "place": "海得拉巴",
    "deadline": "2027-08-31",
    "status": "estimated",
    "estNote": "第 12 屆 2026/8/31 截止、2026/11/26–2027/1/3 展出，官網目前寫已停止收件；依此推估下一屆",
    "fee": "free",
    "gives": [
      "show"
    ],
    "offers": "依第 12 屆：入選展覽由主辦負擔輸出與布展費用；入選攝影書在攝影書展區展出",
    "eligibility": "攝影師、藝術家、策展人、團體、典藏單位，不限國籍；不限主題",
    "twEligible": "yes",
    "requirements": [
      "依第 12 屆：完整系列 15 到 30 張，JPG 72 dpi、長邊 1600 像素、每張 2MB 以內",
      "作品自述與簡介各 500 words 以內（PDF 或 Word）",
      "攝影書組：整本 PDF 或完整電子版面，已出版、自費出版、dummy、zine 都可以",
      "線上表單，附雲端資料夾連結"
    ],
    "prestige": 2,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://www.indianphotofest.com/opencall",
    "photocur": true
  },
  {
    "id": "next-art-tainan",
    "via": "ntua-finearts",
    "title": "臺南新藝獎 Next Art Tainan",
    "org": "臺南市政府文化局",
    "type": "award",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "臺南 市區畫廊",
    "deadline": "2027-09-04",
    "dueTime": "17:30",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "每年一屆；2027 屆 2026/7/20–9/4 收件，2026 屆 2025/7/14–9/5，依此推估 2028 屆",
    "opensEst": "2027-07",
    "fee": "unknown",
    "feeNote": "簡章摘要沒提報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依 2027 屆：選 10 名，每名展覽活動費 NT$7 萬，由策展人媒合在臺南的畫廊展出；約 3 名另安排參加藝術博覽會。運輸與布卸展自行負責，不另補助",
    "eligibility": "依 2027 屆：1986/1/1 以後出生，沒有簽畫廊專屬經紀約，中華民國國籍或持居留證；個人或團體",
    "twEligible": "yes",
    "requirements": [
      "線上報名",
      "依 2023 屆簡章：主要作品 1 件、參考作品 2 件，附創作理念 200 字以內",
      "無畫廊專屬經紀合約切結書"
    ],
    "prestige": 2,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://next-art.tainan.gov.tw/index.php?inter=about&id=3",
    "nat": "tw-res",
    "amount": "NT$7 萬"
  },
  {
    "id": "li-chun-shan-award",
    "via": "ntua-finearts",
    "title": "李仲生基金會視覺藝術獎",
    "org": "李仲生現代繪畫文教基金會、成大藝術中心",
    "type": "award",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "臺南 成大藝坊",
    "deadline": "2027-10-31",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "兩年一屆；第 18 屆 2023/10/1–31、第 19 屆 2025/10/1–31 收件，依此推估第 20 屆",
    "opensEst": "2027-10",
    "fee": "unknown",
    "feeNote": "辦法沒提報名費",
    "gives": [
      "money",
      "show"
    ],
    "offers": "依第 19 屆：2 名各 NT$30 萬與獎座，隔年 3 到 4 月在成大藝坊雙人聯展",
    "eligibility": "依第 19 屆：海內外華人，媒材不拘",
    "twEligible": "yes",
    "requirements": [
      "依第 19 屆：平面作品 10 張，每件 1 張 JPG、1MB 以內",
      "非平面作品每件附 3 個角度的照片",
      "線上或郵寄擇一投件"
    ],
    "prestige": 2,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://artcenter.ncku.edu.tw/p/405-1005-286107,c21390.php?Lang=zh-tw",
    "nat": "some",
    "natNote": "限海內外華人",
    "amount": "獎金 NT$30 萬"
  },
  {
    "id": "artbank-acquisition",
    "via": "artbank",
    "title": "藝術銀行 年度作品購置徵件",
    "org": "藝術銀行（臺灣美術基金會）",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "臺中（線上投件）",
    "deadline": "2027-05-11",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "estimated",
    "estNote": "每年一次但月份不固定：2026 年 4/17–5/11，2025 年 6/16–7/27；依 2026 年推估",
    "opensEst": "2027-04",
    "fee": "unknown",
    "feeNote": "徵件資訊沒提報名費；複審送原作的包裝、運輸與保險自付",
    "gives": [
      "money"
    ],
    "offers": "入選作品由藝術銀行買下，之後用於租賃與展覽；價格由審議會核定",
    "eligibility": "中華民國國籍的藝術創作者，可由代理人申請；視覺藝術作品，媒材與題材不拘，要適合保存、運輸和在公共空間展示",
    "twEligible": "yes",
    "requirements": [
      "線上報名，上傳作品資料與圖檔",
      "初審通過後送原作複審，平面作品要先裝裱"
    ],
    "prestige": 2,
    "added": "2026-12-24",
    "checked": "2026-12-24",
    "url": "https://artbank.tfaf.org.tw/acquisition",
    "nat": "tw"
  },
  {
    "id": "maja-arte-residency",
    "via": "otm",
    "title": "Maja Arte Contemporanea 攝影駐村 2027（女性藝術家）",
    "org": "Maja Arte Contemporanea（羅馬藝廊）",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "IT",
    "place": "義大利 Todi 近郊的私人莊園",
    "deadline": "2026-12-31",
    "dueTime": "23:59",
    "tz": "Europe/Rome",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到申請費",
    "gives": [
      "money",
      "stay"
    ],
    "offers": "2027 年 5 月整個月，獨立公寓一間，只收一位；開始時給 €1,000 補貼。旅費、餐食與租車沒有補助",
    "eligibility": "1988 年 1 月 1 日以後出生、以攝影為主要創作的女性藝術家；能用義、英或法文溝通。官網沒寫國籍限制",
    "twEligible": "check",
    "twNote": "非歐盟國籍要自己辦簽證；官網要求在義大利有效的駕照，並全程自備車，先確認台灣駕照怎麼換",
    "requirements": [
      "簡歷 PDF，附照片",
      "作品集 PDF，10 件作品",
      "動機與計畫說明 PDF",
      "每個 PDF 10MB 以內，義文或英文，用 Google 表單上傳（要有 Google 帳號），不收 email 與雲端連結"
    ],
    "prestige": 1,
    "periodFrom": "2027-05",
    "periodTo": "2027-05",
    "results": "2027-02",
    "added": "2026-12-25",
    "checked": "2026-12-25",
    "url": "https://www.majartecontemporanea.com/en/artists-residency-2027/",
    "durationDays": [
      31,
      31
    ],
    "amount": "補貼 €1,000"
  },
  {
    "status": "open",
    "added": "2026-12-26",
    "checked": "2026-12-26",
    "prestige": 2,
    "id": "rps-grant",
    "title": "RPS Grant 2027 東京／京都攝影展覽補助",
    "org": "Reminders Photography Stronghold",
    "type": "venue",
    "region": "ea",
    "country": "JP",
    "place": "東京或京都",
    "deadline": "2027-03-31",
    "deadlineNote": "官網寫 3/31 前送達，沒寫幾點；第二輪 9/30 截止",
    "fee": "unknown",
    "feeNote": "官網沒提到申請費",
    "gives": [
      "show",
      "stay"
    ],
    "offers": "東京藝廊或京都 PAPEROLES 免費使用最多 10 天，含兩個週末；藝術家一人最多住 5 晚；網站宣傳。每輪最多選 2 案。輸出、裱框、運送、保險、交通自付",
    "eligibility": "攝影師、策展人、藝廊、獨立出版者與攝影相關機構；官網沒寫國籍限制",
    "twEligible": "yes",
    "requirements": [
      "Google 表單申請，表單不能用時 email 到 grant@reminders-project.org",
      "攝影展覽、攝影書發表或實驗展示的提案"
    ],
    "reqNote": "表單要填哪些欄位，官網頁面沒列",
    "via": "rps-japan",
    "url": "https://reminders-project.org/en/grants/",
    "for": [
      "photo",
      "curator"
    ],
    "twNote": "官網沒寫國籍限制",
    "photocur": true
  },
  {
    "status": "open",
    "added": "2026-12-26",
    "checked": "2026-12-26",
    "prestige": 2,
    "id": "picto-lab",
    "title": "PICTO LAB 2027 影像實驗駐村（需機構推薦）",
    "org": "PICTO Foundation",
    "type": "residency",
    "region": "eu",
    "country": "FR",
    "place": "巴黎地區 Clichy",
    "deadline": "2027-01-31",
    "deadlineNote": "官網沒寫幾點，建議提早一天",
    "fee": "free",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "offers": "5 至 7 月住宿與工作室，€4,000 駐村金及 €10,000 製作預算（含實驗室服務），11 月在 approche 展出。無代理畫廊時由展會代售並抽成 40%。",
    "eligibility": "年滿 18 歲，至少兩年藝術或攝影實踐，作品須獨立創作。限一案，過往獲選者不能申請。",
    "twEligible": "org",
    "twNote": "要有藝術中心、機構或藝廊推薦，並承諾駐村後一年內展出、出席藝術博覽會",
    "requirements": [
      "填妥申請表及簽署聲明，依 PDF 第 4 條以英文或法文 email 寄送",
      "簡歷 PDF、肖像照",
      "作品集 PDF 最多 20 頁",
      "創作計畫及技術說明 PDF 最多 4 頁",
      "提名機構承諾書",
      "入圍後參加線上技術簡報"
    ],
    "periodFrom": "2027-05",
    "periodTo": "2027-07",
    "results": "2027-04",
    "via": "picto-foundation",
    "url": "https://www.pictofoundation.fr/en/call-for-applications-2027-picto-lab-experimenting-images/",
    "briefUrl": "https://www.pictofoundation.fr/wp-content/uploads/2026/12/CALL-FOR-APPLICATIONS-2027.pdf",
    "for": [
      "photo"
    ],
    "durationDays": [
      90,
      90
    ],
    "facilities": [
      "影像實驗室"
    ],
    "amount": "€4,000 加製作費"
  },
  {
    "id": "clab-fvl",
    "title": "C-LAB 未來視覺實驗室 2027 穹頂影像徵件",
    "org": "臺灣當代文化實驗場 C-LAB",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "tw",
    "country": "TW",
    "place": "台北 C-LAB 穹頂劇場",
    "deadline": "2027-01-04",
    "dueTime": "17:00",
    "tz": "Asia/Taipei",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章沒提到",
    "gives": [
      "money",
      "show"
    ],
    "amount": "新作 NT$9 萬",
    "offers": "每件新製作品 NT$90,000、既有作品 NT$40,000（含稅，不另給其他費用；非居住者與外國法人扣 20% 稅），2027 年 9–10 月在穹頂劇場放映",
    "eligibility": "不限年齡與國籍，個人（可聯名）或立案團體、工作室、公司；穹頂格式影片 10 分鐘以上，不含現場演出；每人最多投兩件，新作或既有作品擇一；不收政府、政黨、學校主辦的計畫",
    "twEligible": "yes",
    "nat": "any",
    "requirements": [
      "基本資料、簡歷、團隊名單，過去作品至少 3 件（沉浸式作品優先）",
      "作品概要：片名、類型、語言、字幕、片長、概念與呈現計畫",
      "3 到 5 分鐘示範影片與模擬圖",
      "技術與設備需求"
    ],
    "prestige": 2,
    "results": "2027-01-25",
    "periodFrom": "2027-09",
    "periodTo": "2027-10",
    "anyMedium": true,
    "url": "https://open-call.clab.org.tw/brd/fvl-2027/",
    "briefUrl": "https://open-call.clab.org.tw/template/fvl-2027/assets/docs/guideline-zh.pdf",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "cini-dair",
    "title": "Fondazione Giorgio Cini 數位藝術家駐村 D.A.I.R. 2027",
    "org": "Fondazione Giorgio Cini",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "IT",
    "place": "威尼斯 聖喬治馬焦雷島",
    "deadline": "2027-01-10",
    "deadlineNote": "官網頁首寫 2026，內文寫 2027；沒寫幾點",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到申請費",
    "gives": [
      "stay"
    ],
    "offers": "兩個名額，2027/2/15 到 12/10 之間住一個月，負擔島上住宿；官網沒提到津貼與旅費",
    "eligibility": "有經驗的數位藝術家與創作者，不限藝術語言、媒材、年齡與國籍",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應繳資料見官網的徵件 PDF",
    "prestige": 2,
    "periodFrom": "2027-02-15",
    "periodTo": "2027-12-10",
    "periodNote": "其中一個月",
    "flexible": true,
    "durationDays": [
      30,
      30
    ],
    "anyMedium": true,
    "url": "https://www.cini.it/en/cini_news/call-for-scholarships-d-a-i-r-digital-artist-in-residence/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "dunree",
    "title": "Artlink Fort Dunree 國際駐村 2027",
    "org": "Artlink",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "IE",
    "place": "多尼戈爾 Fort Dunree",
    "deadline": "2027-01-12",
    "deadlineNote": "官網寫 1 月 12 日午夜 12 點，建議提早一天送",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到申請費",
    "gives": [
      "money"
    ],
    "amount": "€7,500",
    "offers": "全球名額，總額 €7,500，含藝術家費、機票、交通、住宿、生活與材料，住宿和旅行自己安排；2027 年 5–9 月之間駐村四週",
    "eligibility": "住在世界任何地方的專業視覺藝術家，攝影可以；每週在現場工作至少 20 小時、開放工作室一天，並辦講座或工作坊等公眾活動",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "申請表與說明在官網的 PDF",
    "prestige": 2,
    "results": "2027-02",
    "periodFrom": "2027-05",
    "periodTo": "2027-09",
    "periodNote": "其中四週",
    "flexible": true,
    "durationDays": [
      28,
      28
    ],
    "anyMedium": true,
    "url": "https://www.artlink.ie/opportunities/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "mecila",
    "title": "Mecila 藝術家駐村 2027（社會共處與不平等）",
    "org": "Mecila 研究中心",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "global",
    "country": "BR",
    "place": "聖保羅",
    "deadline": "2027-01-15",
    "deadlineNote": "官網沒寫幾點",
    "status": "open",
    "fee": "unknown",
    "feeNote": "簡章沒提到申請費",
    "gives": [
      "money",
      "travel"
    ],
    "offers": "2027 年 4–8 月之間在聖保羅四週，提供生活津貼與製作預算（實報實銷，簡章沒列金額），住在外地的負擔往返交通；9 月初年會辦一場公開活動",
    "eligibility": "不限國籍與居住地，不需學位；團體可申請但共用一份津貼；工作語言英文、葡萄牙文或西班牙文",
    "twEligible": "yes",
    "requirements": [
      "一份 PDF（10 MB 以內）email 到 mecila@cebrap.org.br",
      "動機信 500 字以內",
      "計畫大綱 1,500 字以內、摘要 150 字以內、關鍵字最多 5 個",
      "工作計畫（合作者與預算）",
      "簡歷",
      "作品集最多 20 頁，至少 2 件作品"
    ],
    "prestige": 2,
    "results": "2027-03",
    "periodFrom": "2027-04",
    "periodTo": "2027-08",
    "periodNote": "其中四週",
    "flexible": true,
    "durationDays": [
      28,
      28
    ],
    "anyMedium": true,
    "url": "https://mecila.net/wp-content/uploads/2026/12/CfA-Artists-Residency-2027.pdf",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "amsterdam-doc",
    "title": "阿姆斯特丹市檔案館 紀實攝影委託 2027",
    "org": "Stadsarchief Amsterdam",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "region": "eu",
    "country": "NL",
    "place": "阿姆斯特丹",
    "deadline": "2027-01-31",
    "dueTime": "09:00",
    "tz": "Europe/Amsterdam",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到報名費",
    "gives": [
      "money"
    ],
    "amount": "€10,000",
    "offers": "選 3 位攝影師，每位 €10,000（酬勞加製作材料費）；交 20 張實體作品給館方典藏，並放上線上影像庫。委託不含展覽",
    "eligibility": "住在荷蘭而且和阿姆斯特丹有深厚連結；3 位中至少 1 位是近五年攝影科系畢業，或自學執業 5 到 10 年；不收已開始或完成的計畫",
    "twEligible": "nl",
    "twNote": "台灣籍可以，但要住在荷蘭並和阿姆斯特丹有連結",
    "requirements": [
      "一份 PDF email 到 verwerving.saa@amsterdam.nl，主旨 Documentaire foto-opdracht 2027",
      "提案最多 2 頁，開頭附 150 字以內摘要（荷文或英文）",
      "近期作品集最多 20 頁",
      "簡歷最多 2 頁"
    ],
    "prestige": 2,
    "results": "2027-03",
    "periodFrom": "2027-03",
    "periodTo": "2027-11",
    "url": "https://www.amsterdam.nl/stadsarchief/open-call-documentaire-foto-opdracht-2027",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "l-air-himeji",
    "title": "L-AIR 姬路 皮革駐村 2027 第 3 季",
    "org": "L-AIR",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "兵庫縣 姬路市",
    "deadline": "2027-03-01",
    "dueTime": "23:59",
    "tz": "Asia/Tokyo",
    "deadlineNote": "第 4 季（10/1–12/19）收到 5/31",
    "status": "open",
    "fee": "unknown",
    "feeNote": "官網沒提到申請費",
    "gives": [
      "stay",
      "studio",
      "travel"
    ],
    "offers": "每季最多 2 位，駐村 2 到 3 個月；提供單人房、開放式工作室與皮革材料，生活費與保險自理。海外藝術家的補助官網前後不一致：一處寫每月上限 ¥15 萬，另一處寫第 3、4 季改為交通費上限 ¥5 萬，投件前先問主辦",
    "eligibility": "個人或二人組的現職藝術家、設計師，不限年齡國籍，不需皮革經驗；要用皮革創作，能用日文或英文溝通；不能攜伴；用提供的皮革完成的作品要捐給 L-AIR",
    "twEligible": "yes",
    "requirements": [
      "計畫名稱、概要與主題、希望的季別",
      "簡歷（含國籍或居住地）",
      "官網的計畫表",
      "作品集"
    ],
    "prestige": 1,
    "periodFrom": "2027-07-01",
    "periodTo": "2027-09-26",
    "durationDays": [
      60,
      88
    ],
    "anyMedium": true,
    "url": "https://l-air.or.jp/journal/2026/08/914/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "institut-photo-lille",
    "estNote": "年度補助；依第 8 屆 12/1 15:00（巴黎時間）截止推估，每屆主題不同",
    "title": "Institut pour la photographie 攝影研究與創作補助",
    "org": "Institut pour la photographie（里爾）",
    "type": "grant",
    "for": [
      "photo",
      "curator"
    ],
    "photocur": true,
    "region": "eu",
    "country": "FR",
    "place": "里爾",
    "deadline": "2027-12-01",
    "status": "estimated",
    "fee": "unknown",
    "feeNote": "官網沒提到",
    "gives": [
      "money"
    ],
    "amount": "€15,000",
    "offers": "依第 8 屆：選 4 案，每案 €15,000，執行期一年，可以和其他補助併用；只能用在計畫上，不能當生活費",
    "eligibility": "依第 8 屆：大學或獨立研究者、策展人、藝評、攝影師、藝術家，個人或團體；要能用英文或法文溝通，計畫須回應當屆主題。官網沒寫國籍限制",
    "twEligible": "check",
    "twNote": "官網沒寫國籍限制，投件前先寫信確認。可以在法國以外做田野，但主辦偏好用到當地資源",
    "requirements": [
      "依第 8 屆：回應當屆主題的計畫",
      "藝術、研究或出版領域專業人士的推薦信",
      "作品集圖像，用計畫會用到的",
      "預定時程；不用列明細預算"
    ],
    "prestige": 2,
    "url": "https://institut-photo.com/en/soutien-recherche-creation/2020",
    "briefUrl": "https://institut-photo.com/sites/default/files/2026-07/Institut_8_theme_FR_v1.pdf",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "image-centre-fellowship",
    "estNote": "年度研究金；依 2027 年度 2026/10/18 截止推估。前一年是 3 月截止，下屆日期可能再變",
    "title": "The Image Centre 攝影研究金（多倫多）",
    "org": "The Image Centre, Toronto Metropolitan University",
    "type": "grant",
    "for": [
      "photo",
      "curator"
    ],
    "photocur": true,
    "region": "global",
    "country": "CA",
    "place": "多倫多",
    "deadline": "2027-10-18",
    "status": "estimated",
    "fee": "unknown",
    "feeNote": "官網沒提到",
    "gives": [
      "money"
    ],
    "amount": "CA$4,000 起",
    "offers": "依 2027 年度：到館研究攝影典藏。Howard Tanenbaum（藝術研究，獨立藝術家可投）與 Elaine Ling（碩士）CA$4,000、1 到 4 週；Penny Rubinoff（碩士）CA$5,000、2 到 6 週；Nadir Mohamed（博士）CA$10,000、1 到 3 個月",
    "eligibility": "依 2027 年度：做攝影史或影像研究的研究者與藝術家，各項學歷要求不同。Howard Tanenbaum 不限學歷，有相關經驗的獨立藝術家可投。博士組寫明國際申請者可投，其他組沒寫國籍限制",
    "twEligible": "check",
    "twNote": "只有博士組寫明國際申請者可投，其他組先寫信確認",
    "requirements": [
      "依 2027 年度：計畫書約 1,000 英文字",
      "簡歷",
      "寫作範例 20 頁以內；Howard Tanenbaum 可改交 10 張以內作品集或 10 分鐘以內影片",
      "推薦信一封，由推薦人直接 email",
      "email 寄件，檔名與主旨依官網規定"
    ],
    "prestige": 2,
    "url": "https://theimagecentre.ca/fellowship",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "muryow-curation",
    "estNote": "年度公募；依 2027 年度 2026/10/30 必達推估",
    "title": "ギャラリー無量 策展公募",
    "org": "ギャラリー無量",
    "type": "venue",
    "for": [
      "curator"
    ],
    "region": "ea",
    "country": "JP",
    "place": "日本",
    "deadline": "2027-10-30",
    "status": "estimated",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "amount": "展覽費 ¥40 萬",
    "offers": "依 2027 年度：選 1 案，展覽經費 ¥400,000（含稅），免費使用展場，評審給建議，協助布展、宣傳並安排看顧人員，藝術家可駐留約 7 天",
    "eligibility": "依 2027 年度：國籍、年齡、資格、經驗、個人或團體都不限，展出作品類型不限；開會與討論全程用日文",
    "twEligible": "yes",
    "requirements": [
      "依 2027 年度：報名表（官網下載）",
      "企畫書 A4 四頁以內：展覽主旨、預定參展者與作品、參展者資料、相關活動",
      "預算書（官網下載）",
      "用可追蹤的方式寄送，每人限一案"
    ],
    "delivery": "arrival",
    "prestige": 1,
    "url": "https://www.gallery-muryow.com/curation2027",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "solitude-web-23",
    "title": "孤獨城堡學院 × C-LAB 線上駐村 No. 23「WHAT IF …? Manuals for Uncertain Times」",
    "org": "Akademie Schloss Solitude × 臺灣當代文化實驗場 C-LAB",
    "type": "residency",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "eu",
    "country": "DE",
    "place": "線上",
    "deadline": "2027-01-15",
    "dueTime": "14:00",
    "tz": "Europe/Berlin",
    "status": "open",
    "fee": "free",
    "gives": [
      "money",
      "show"
    ],
    "amount": "€2,400",
    "offers": "選 8 組，每組 €2,400，線上駐村八週（2027/2/25 到 4/25），成果在線上發表；由 C-LAB 黃羿瑄策畫，主題是不確定時代的「手冊」",
    "eligibility": "各領域藝術家都可投，不限年齡，個人或團體，每人限一件；作品要能放在網路環境裡呈現。官網沒寫國籍限制",
    "twEligible": "yes",
    "requirements": [
      "計畫標題與橫式主圖一張（JPEG 或 PNG，400 KB 以內）",
      "英文概念說明 1,000 到 1,500 字元",
      "呈現形式說明 500 字元以內",
      "簡介 400 字元、過往作品 300 字元、獎項與補助 300 字元以內",
      "PDF 作品集或計畫說明，10 頁、10 MB 以內",
      "全部用英文，在官網申請系統送件"
    ],
    "prestige": 2,
    "results": "2027-02",
    "periodFrom": "2027-02-25",
    "periodTo": "2027-04-25",
    "deadlineNote": "主辦 12/23 到 1/10 休假，這段時間寫信問不到人。",
    "url": "https://www.akademie-solitude.de/en/call-for-web-residencies-no-23-what-if/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "salt-road-seto",
    "via": "an-asia",
    "title": "Salt Road Studio 瀨戶內藝術駐村 2027",
    "org": "Salt Road Studio",
    "type": "residency",
    "for": [
      "photo"
    ],
    "region": "ea",
    "country": "JP",
    "place": "兵庫 赤穗 坂越（瀨戶內海沿岸）",
    "deadline": "2027-04-30",
    "dueTime": "23:59",
    "tz": "America/New_York",
    "status": "open",
    "fee": "paid",
    "feeAmount": 25,
    "feeCurrency": "USD",
    "feeNote": "報名費 US$25，不退費；錄取者不收計畫費",
    "gives": [
      "money",
      "stay",
      "travel",
      "studio"
    ],
    "offers": "2027/6/6–6/27 三週（日期可能調整）；來回機票、共用住宿、工作室（基本設備，需要時可加設備）、生活費 US$1,000",
    "eligibility": "全球 18 歲以上藝術家，新銳或資深皆可；所有藝術領域都收，簡章沒有特別提到攝影；不需要會日文，有翻譯協助",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "繳交資料列在官網申請頁與 FAQ，這次沒讀到，投件前到官網確認",
    "prestige": 1,
    "results": "2027-05-07",
    "periodFrom": "2027-06-06",
    "periodTo": "2027-06-27",
    "durationDays": [
      21,
      21
    ],
    "amount": "生活費 US$1,000",
    "url": "https://saltroadstudio.com/apply-for-residency-2027/",
    "added": "2026-12-28",
    "checked": "2026-12-28"
  },
  {
    "id": "biscuit-grid-next",
    "via": "culture360",
    "title": "grid next 2027 新銳藝術家聯展徵件（biscuit gallery × THEO）",
    "org": "biscuit gallery（東京）× THEO（首爾）",
    "type": "opencall",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "ea",
    "country": "JP",
    "place": "東京 新宿 biscuit gallery",
    "deadline": "2027-01-31",
    "status": "open",
    "fee": "free",
    "feeNote": "官網寫明沒有報名費、展出費、掛畫費；海外藝術家自付運費、關稅與保險",
    "gives": [
      "show",
      "travel",
      "stay"
    ],
    "offers": "約 10 位入選 grid next 2027 聯展（2027/4/24–5/9 暫定，新宿 biscuit gallery）；得獎者另有 biscuit gallery 展出機會、可能於首爾 THEO 展出；最長兩週 biscuit gallery 輕井澤駐村，來回交通與住宿由主辦負擔；作品售出與藝廊五五分帳（未稅價）",
    "eligibility": "以平面或立體作品為主的藝術家，專業或有志從事皆可，學生也可以；40 歲以下；國籍不限；作品須能在室內展出。簡章沒有特別提到攝影，列舉的是繪畫、雕塑、錄像",
    "twEligible": "yes",
    "requirements": [
      "線上表單送件",
      "代表作、近作或作品集的參考圖（不必是最後展出的作品）",
      "藝術家自述",
      "簡歷"
    ],
    "prestige": 1,
    "results": "2027-03",
    "periodFrom": "2027-04-24",
    "periodTo": "2027-05-09",
    "url": "https://biscuitgallery.com/gridnext-2027/?lang=en",
    "added": "2026-12-28",
    "checked": "2026-12-28"
  },
  {
    "id": "tticc-air",
    "title": "臺東原住民族文創聚落 TTICC 藝術家駐村 2027（滾動收件）",
    "org": "臺東縣政府原住民族行政處",
    "type": "residency",
    "for": [
      "photo"
    ],
    "anyMedium": true,
    "region": "tw",
    "country": "TW",
    "place": "臺東市 TTICC",
    "deadline": "2027-09-01",
    "tz": "Asia/Taipei",
    "status": "open",
    "deadlineNote": "滾動收件：預定駐村日前 2 個月提出，想 3/1 進駐就要在 1/1 前送。9/1 是由「11/30 前住滿 30 天」倒推的最晚日期，名額 8 組，額滿可能提早結束",
    "fee": "unknown",
    "feeNote": "簡章沒提到報名費；錄取後要繳保證金 NT$5,000，離駐點交後退還",
    "gives": [
      "money",
      "stay",
      "studio",
      "show"
    ],
    "amount": "補助上限 NT$4 萬",
    "offers": "預計選 8 名／組，3/1 到 11/30 之間進駐 30 到 90 天，可申請延長一次。補助以 NT$40,000 為上限，可用在材料、器材、活動、旅宿、設計印刷；套房宿舍一間（水電自付）、工作室一間，錄音室等空間可借用；離駐前辦成果展",
    "eligibility": "不限國籍，個人或團體；相關創作 2 年以上，或對原住民族文化藝術有興趣且有創作經驗。創作主題要和臺東的原住民族文化、工藝、音樂、人文、語言或土地有關",
    "twEligible": "yes",
    "twNote": "補助要先自己墊，離駐前憑單據核銷後一次撥付。至少留 1 件作品給縣府典藏；簡章寫著作財產權原則上歸機關，也可以另外議定，簽授權書前先談清楚",
    "requirements": [
      "申請表",
      "駐村回饋計畫書，要列費用項目和金額",
      "紙本一式 5 份，郵寄或親送臺東市鐵花路 82 號",
      "通過書面審查後，帶作品或照片到現場簡報",
      "駐村期間至少辦 1 場分享會、講座或工作坊"
    ],
    "prestige": 1,
    "url": "https://tticc.taitung.gov.tw/zh-tw/event/news/234",
    "briefUrl": "https://tticc.taitung.gov.tw/file/150/",
    "periodFrom": "2027-03-01",
    "periodTo": "2027-11-30",
    "periodNote": "進駐 30–90 天",
    "durationDays": [
      30,
      90
    ],
    "flexible": true,
    "nat": "any",
    "added": "2026-12-31",
    "checked": "2026-12-31"
  }
];
