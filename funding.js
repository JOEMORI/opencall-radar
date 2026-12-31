// 徵件雷達補助計畫資料 0.13.0
// 只保留可直接對應攝影創作、攝影書出版或策展工作的補助。
self.FUNDING = [
  {
    "id": "ncaf-exchange",
    "title": "國藝會 國際文化交流補助（出國）",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2026-12-16",
        "deadline": "2027-01-15",
        "starts": "2027-03-01"
      },
      {
        "opens": "2027-02-20",
        "deadline": "2027-03-15",
        "starts": "2027-05-01"
      },
      {
        "opens": "2027-04-16",
        "deadline": "2027-05-17",
        "starts": "2027-07-01"
      },
      {
        "opens": "2027-06-16",
        "deadline": "2027-07-15",
        "starts": "2027-09-01"
      },
      {
        "opens": "2027-08-17",
        "deadline": "2027-09-16",
        "starts": "2027-11-01"
      },
      {
        "opens": "2027-10-16",
        "deadline": "2027-11-15",
        "starts": "2028-01-01"
      }
    ],
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "roundNote": "116 年（2027）六期已公告：單數月中旬截止（第 5 期為 9/16），補助下個單數月 1 日以後出發的計畫；截止日遇假日順延",
    "uses": [
      "travel",
      "residency",
      "exhibit"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "依計畫審定；2026 第四期核定 60 案共 NT$522 萬，平均每案約 NT$8.7 萬",
    "offers": "補助出國參加國際重要展覽、藝術節、研討會、競賽與機構人才徵選（含駐村）",
    "eligibility": "從事文化藝術工作、具中華民國國籍或持永久居留證的個人；計畫要在該期截止後的下一個單數月 1 日以後才出發；不收校際交流、為取得學位的計畫",
    "twEligible": "yes",
    "requirements": [
      "國藝會藝文補助資訊系統線上送件",
      "國外單位的邀請函或錄取證明",
      "作品圖檔，影音用 YouTube 或 Vimeo 連結",
      "計畫內容與預算"
    ],
    "pairs": {
      "types": [
        "residency",
        "opencall",
        "award",
        "workshop"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "abroad"
    },
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?categoryId=culturalExchange",
    "changed": "2026-11-30",
    "changeNote": "已正式公告",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-regular",
    "title": "國藝會 常態補助（視覺藝術類）",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2027-01-01",
        "deadline": "2027-02-01",
        "starts": "2027-05-01"
      },
      {
        "opens": "2027-06-01",
        "deadline": "2027-06-30",
        "starts": "2027-10-01"
      }
    ],
    "roundNote": "一年兩期，116 年（2027）期程已公布；截止日遇假日順延",
    "uses": [
      "create",
      "exhibit",
      "research",
      "publish",
      "curate",
      "study"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "依計畫審定；同一人每期每類原則上最多補助 2 件",
    "offers": "補助創作、展覽、策展、調查研究、研習進修、出版（攝影書可申請出版項目）",
    "eligibility": "從事文化藝術工作、具中華民國國籍或持永久居留證的個人；為取得學位而進行的計畫（例如畢業製作）不受理，學校主辦的計畫也不收",
    "twEligible": "yes",
    "requirements": [
      "國藝會藝文補助資訊系統線上送件",
      "計畫書：時間、地點、合作對象寫清楚",
      "詳細預算",
      "附件：作品圖檔、影音連結、出版品、合作單位同意函"
    ],
    "pairs": {
      "types": [
        "photobook",
        "venue"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "any"
    },
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=55",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-overseas",
    "title": "國藝會 海外藝遊專案",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "estimated",
    "opens": "2027-09-15",
    "deadline": "2027-09-30",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "estNote": "第 13 屆（2026）9/15–9/30 收件，獲選者在隔年 1 到 12 月執行；第二階段有面談",
    "uses": [
      "travel",
      "residency",
      "research",
      "study",
      "living"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "補助機票、簽證、旅平險、住宿與生活費；頁面未列上限",
    "offers": "自己規劃至少 30 天的海外藝術行程：田野調查、觀摩研究或進修",
    "eligibility": "未滿 40 歲的藝術工作者（2026 屆收 1986/9/30 以後出生），音樂、舞蹈、戲劇、視覺藝術、文學、視聽媒體等領域",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見「海外藝遊補助辦法」與申請說明，線上送件",
    "pairs": {
      "types": [
        "residency",
        "workshop"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "abroad"
    },
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=64",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-curatorial",
    "title": "國藝會 視覺藝術策展專案",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "estimated",
    "opens": "2027-10-01",
    "deadline": "2027-10-15",
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "estNote": "2025、2026 年度都是 10/1–10/15 收件（2026 年度於 8/18 公告）；2027 年度尚未公告",
    "uses": [
      "curate",
      "research",
      "residency",
      "exhibit"
    ],
    "for": [
      "curator"
    ],
    "amount": "駐地研究暨展覽計畫每案最高 NT$40 萬；展覽計畫最多 3 案、最高 NT$400 萬",
    "amountMax": 4000000,
    "amountCurrency": "TWD",
    "offers": "兩軌：先到國內外城市或機構駐地研究，再組團隊提展覽；或直接提國內外展覽計畫",
    "eligibility": "國內專業策展人與展覽團隊",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見「視覺藝術策展專案補助辦法」，線上送件",
    "pairs": {
      "types": [
        "residency",
        "grant",
        "workshop"
      ],
      "for": [
        "curator"
      ],
      "where": "any"
    },
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=61",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-curator-museum",
    "title": "國藝會 策展人培力＠美術館",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "estimated",
    "deadline": "2027-10-15",
    "estNote": "隔年辦理（補助名單年度為 2021、2023、2025），2025 年度 10/1–10/15 與視覺藝術策展專案同時收件；2026 年未辦，推估 2027 年度同期",
    "uses": [
      "curate",
      "exhibit"
    ],
    "for": [
      "curator"
    ],
    "amount": "2025 年度 4 位策展人，每案 NT$80 萬",
    "offers": "策展人與合作美術館一起發展展覽",
    "eligibility": "具中華民國國籍的策展工作者（依 2025 年辦法）",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見「策展人培力＠美術館專案補助辦法」",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=67",
    "opens": "2027-10-01",
    "nat": "tw"
  },
  {
    "id": "ncaf-art-writing",
    "title": "國藝會 現象書寫－視覺藝評專案",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "estimated",
    "opens": "2027-05-01",
    "deadline": "2027-05-15",
    "estNote": "2024 到 2026 年都是 5/1–5/15 收件",
    "uses": [
      "research",
      "publish"
    ],
    "for": [
      "curator"
    ],
    "amount": "可補助稿費、研究費、翻譯費、編輯企劃費、旅運費、宣傳費、座談與講師費",
    "offers": "支持個人或團體的視覺藝評書寫，含與專業編輯合作的書寫企劃、藝評社群交流與評論研究",
    "eligibility": "個人與團體皆可申請",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見當年度「現象書寫－視覺藝評補助辦法」",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=36",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "mondriaan-start",
    "title": "Mondriaan Fonds Artist Start",
    "org": "Mondriaan Fonds",
    "country": "NL",
    "region": "eu",
    "status": "rolling",
    "lead": "要在計畫開始前送件，已開始的不補助",
    "processing": "約 3 個月",
    "uses": [
      "create",
      "research",
      "living"
    ],
    "for": [
      "photo"
    ],
    "amount": "12 個月 €24,900",
    "amountMax": 24900,
    "amountCurrency": "EUR",
    "offers": "給剛起步藝術家一年的創作與發展經費",
    "eligibility": "專業視覺藝術家 1 到 4 年（從藝術學院畢業日算起，碩士在學期間不算）；實務扎根於荷蘭藝術圈；當年應稅所得 €55,000 以下；每人一生一次",
    "twEligible": "nl",
    "twNote": "非荷蘭籍需附一年內的戶籍登記（BRP）證明",
    "noStudents": true,
    "requirements": [
      "藝術學院畢業證書影本（有的話）",
      "作品與文化經營說明，3 頁以內",
      "簡歷 3 頁以內",
      "未來一年工作計畫，3 頁以內",
      "最近的報稅或核定資料",
      "近 4 年重要作品圖檔，20 頁以內（影音 15 分鐘、500 MB 以內）",
      "作品清單 2 頁以內，不能放連結",
      "銀行資料"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/artist-start/"
  },
  {
    "id": "mondriaan-voucher-intl",
    "title": "Mondriaan Fonds Voucher International",
    "org": "Mondriaan Fonds",
    "country": "NL",
    "region": "eu",
    "status": "rolling",
    "lead": "活動前 4 個月到 5 週之間送件",
    "processing": "約 5 週，依收件順序、額滿為止",
    "uses": [
      "travel"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "最高 €2,500（旅費與住宿；食宿每天上限 €150）",
    "amountMax": 2500,
    "amountCurrency": "EUR",
    "offers": "受邀到國外的公開活動（講座、論壇、發表）時的旅費與住宿",
    "eligibility": "以荷蘭為基地的視覺藝術家（專業資歷 1 年以上）、策展人與評論者（2 年以上）；每 12 個月最多核給 2 次；不補助參展、駐村或工作期，也不補助學術機構與以銷售為主的畫廊、場館、藝術節活動",
    "twEligible": "nl",
    "twNote": "非荷蘭籍需附一年內的戶籍登記（BRP）證明",
    "noStudents": true,
    "requirements": [
      "國外機構的邀請函：寫明酬勞、日期、預估觀眾數",
      "邀請機構近 1 到 4 年的活動資料，4 頁以內",
      "活動內容簡述（填在表單）",
      "簡歷 3 頁以內",
      "簡要預算，單項超過 €1,000 要附報價"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/voucher-international/"
  },
  {
    "id": "mondriaan-curator",
    "title": "Mondriaan Fonds Curator Researcher",
    "org": "Mondriaan Fonds",
    "country": "NL",
    "region": "eu",
    "status": "rolling",
    "lead": "要在研究開始前送件，已開始的不補助",
    "processing": "約 3 個月",
    "uses": [
      "research",
      "curate",
      "living"
    ],
    "for": [
      "curator"
    ],
    "amount": "每月 €2,480，最多 6 個月",
    "amountMax": 14880,
    "amountCurrency": "EUR",
    "offers": "獨立策展人、評論者為展覽、活動或文章做前期研究的時間與經費",
    "eligibility": "專業資歷 2 年以上的獨立策展人、評論者；實務屬於荷蘭藝術圈；不補助替機構做的工作、製作或檔案研究",
    "twEligible": "nl",
    "twNote": "非荷蘭籍需附一年內的戶籍登記（BRP）證明",
    "noStudents": true,
    "requirements": [
      "工作與文化經營說明，3 頁以內",
      "簡歷 3 頁以內，著重近 2 到 4 年",
      "研究計畫 4 頁以內：目的、方法、預期成果、觀眾",
      "文件 PDF 25 頁以內：1 到 6 篇文章與最多 10 張圖",
      "文件清單 2 頁以內，不能放連結"
    ],
    "prestige": 3,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/curator-researcher/"
  },
  {
    "id": "stroom-invest",
    "title": "Stroom Den Haag PRO Invest",
    "org": "Stroom Den Haag",
    "country": "NL",
    "region": "eu",
    "status": "open",
    "uses": [
      "create",
      "exhibit",
      "living"
    ],
    "for": [
      "photo"
    ],
    "amount": "每案最高 €4,000（未稅），需證明有資金缺口",
    "amountMax": 4000,
    "amountCurrency": "EUR",
    "offers": "給住在海牙的新進藝術家，用在發展創作與能見度",
    "eligibility": "住在海牙或即將搬來；專業創作 1 年以上；藝術學院（學士或碩士）畢業 5 年內，或專業創作未滿 5 年；登錄 Stroom 藝術家資料庫；每人限一次",
    "twEligible": "nl",
    "twNote": "需住在海牙",
    "noStudents": true,
    "requirements": [
      "申請表（荷文介面，內容可用英文）",
      "計畫摘要 80 字以內，各段 500 字以內：創作、發展、對海牙藝文的貢獻、動機、成果呈現",
      "Stroom 指定的預算 Excel",
      "10 到 20 張作品圖，每張說明 30 字以內；影片 9 分鐘以內",
      "同意書"
    ],
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://stroom.nl/en/stroom-for-artists/financial-support/pro-invest-en",
    "rounds": [
      {
        "deadline": "2027-01-03"
      },
      {
        "deadline": "2027-02-28"
      },
      {
        "deadline": "2027-04-11"
      },
      {
        "deadline": "2027-05-30"
      },
      {
        "deadline": "2027-09-05"
      },
      {
        "deadline": "2027-10-24"
      }
    ],
    "roundNote": "2027 年 PRO 六個收件日已公布；官網沒寫每輪開放哪些子項目（2026 年 Invest 並非每輪都收），送件前請在申請入口確認該輪有沒有 Invest；計畫最早在該輪截止後 8 週開始",
    "changed": "2026-11-30",
    "changeNote": "已正式公告"
  },
  {
    "id": "stroom-pro",
    "title": "Stroom Den Haag PRO 研究與藝術計畫補助",
    "org": "Stroom Den Haag",
    "country": "NL",
    "region": "eu",
    "status": "open",
    "uses": [
      "research",
      "residency",
      "create",
      "publish"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "研究（Onderzoek）最高 €5,000；藝術計畫（Kunstprojecten，含出版）最高 €10,000，超過 €5,000 要有三成以上其他經費",
    "amountMax": 10000,
    "amountCurrency": "EUR",
    "offers": "研究補助可用於駐村期間；藝術計畫可用於展覽與出版（攝影書要附 dummy 或草圖、印量與發行計畫）",
    "eligibility": "研究：登錄 Stroom 藝術家資料庫的藝術家，或對海牙藝文有益的策展人、評論者；藝術計畫：海牙的藝術家，或對海牙藝文有益的計畫；每年最多兩件 PRO 申請",
    "twEligible": "nl",
    "twNote": "以海牙為基地",
    "noStudents": true,
    "requirements": [
      "申請表與計畫書、Stroom 指定預算表、作品文件、簡歷",
      "研究：明確的研究問題、時程、成果分享方式；駐村要說明該駐村計畫與為何適合",
      "出版：dummy 或草圖、印量與發行資訊"
    ],
    "pairs": {
      "types": [
        "residency",
        "photobook"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "any"
    },
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-14",
    "url": "https://www.stroom.nl/en/stroom-for-artists/financial-support/pro-research",
    "rounds": [
      {
        "deadline": "2027-01-03"
      },
      {
        "deadline": "2027-02-28"
      },
      {
        "deadline": "2027-04-11"
      },
      {
        "deadline": "2027-05-30"
      },
      {
        "deadline": "2027-09-05"
      },
      {
        "deadline": "2027-10-24"
      }
    ],
    "roundNote": "2027 年 PRO 六個收件日已公布；官網沒寫每輪開放哪些子項目（研究與藝術計畫往年不是每輪都收），送件前請在申請入口確認；每人每年最多兩件 PRO 申請，計畫最早在該輪截止後 8 週開始（出版例外）",
    "changed": "2026-11-30",
    "changeNote": "已正式公告"
  },
  {
    "id": "culture-moves-europe",
    "title": "Culture Moves Europe 個人移動補助",
    "org": "歐盟 Creative Europe（Goethe-Institut 執行）",
    "country": "EU",
    "region": "eu",
    "status": "open",
    "rounds": [
      {
        "deadline": "2027-01-31"
      },
      {
        "deadline": "2027-02-28"
      },
      {
        "deadline": "2027-03-31"
      },
      {
        "deadline": "2027-04-30"
      }
    ],
    "roundNote": "2026–2027 每月收件，截止後約 8 週內通知",
    "uses": [
      "travel",
      "residency",
      "research",
      "living"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "每天 €85 生活費＋旅費 €400（5,000 公里內）或 €800；另有綠色交通、簽證、育兒等加給",
    "offers": "到另一個 Creative Europe 國家 7 到 60 天，與當地夥伴（個人或機構）一起學習、創作、探索或交流",
    "eligibility": "18 歲以上，合法居住在 Creative Europe 國家（看居留不看國籍）；可個人或最多 5 人小組申請；目的地要是居住國以外的參與國；2025/10 到 2028/7 每人限一次",
    "twEligible": "eu",
    "twNote": "看合法居留，不看國籍",
    "requirements": [
      "身分證件與合法居留證明",
      "簡短簡歷",
      "作品集",
      "國外夥伴的邀請函",
      "英文線上申請表，選兩個目的（學習、創作、探索、交流）"
    ],
    "pairs": {
      "types": [
        "residency",
        "workshop"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "eu-other"
    },
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-28",
    "url": "https://culture.ec.europa.eu/culture-moves-europe/call-for-individual-mobility"
  },
  {
    "id": "taipei-culture-grant",
    "title": "臺北市文化局 藝文補助（常態，視覺藝術類）",
    "org": "臺北市政府文化局",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2027-04-01",
        "deadline": "2027-04-30",
        "starts": "2027-07-01"
      },
      {
        "opens": "2027-10-01",
        "deadline": "2027-11-01",
        "starts": "2028-01-01",
        "est": true
      }
    ],
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "roundNote": "一年兩期。116 年（2027）第 2 期 4/1–4/30 已公告，補助 7/1 以後開始、當年底前執行完畢的計畫；117 年第 1 期依申請須知原則 10/1–10/31 收件，2027/10/31 是週日，推估順延到 11/1",
    "uses": [
      "create",
      "exhibit",
      "publish",
      "research",
      "study"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "由評審決議，原則上不超過計畫總預算 70%；116 年度藝文補助總預算 NT$8,000 萬",
    "offers": "專業藝文類的視覺藝術類可申請創作、展覽、出版、調查研究、研習進修等項目；創作限個人申請，個人申請展覽要是策展人或參展人",
    "eligibility": "設籍臺北市的成年國民；沒設籍臺北的個人和持永久居留證的外籍人士也能申請，但計畫要以臺北為主題或在臺北舉辦；為取得學位的計畫、政府或學校主辦的計畫不受理；已獲文化局其他補助的計畫不能再申請；同一申請者每期每類最多補助 2 件",
    "twEligible": "yes",
    "twNote": "沒設籍臺北的人，計畫要在臺北辦或以臺北為主題",
    "requirements": [
      "台北服務通線上申請（截止日 23:59 前取得案件編號），或紙本郵寄、專人送達",
      "116 年度申請書表，實施計畫表（計畫書）15 頁以內",
      "其他附件 5 頁以內，網路連結填在表格 13",
      "公職人員利益衝突迴避相關表格"
    ],
    "prestige": 1,
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "url": "https://culture.gov.taipei/News_Content.aspx?n=63F36AA6E434AD08&sms=78D644F2755ACCAA&s=6BF4E73D999B2AE3",
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "taipei-culture-exchange",
    "title": "臺北市文化局 兩岸／國際文化交流（出國）補助",
    "org": "臺北市政府文化局",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2027-02-01",
        "deadline": "2027-03-10",
        "starts": "2027-04-01"
      },
      {
        "opens": "2027-05-01",
        "deadline": "2027-06-10",
        "starts": "2027-07-01"
      },
      {
        "opens": "2027-08-01",
        "deadline": "2027-09-10",
        "starts": "2027-10-01"
      }
    ],
    "dueTime": "23:59",
    "tz": "Asia/Taipei",
    "roundNote": "116 年（2027）四期已公告，各期補助的計畫都要在 2027 年底前執行完畢；趕不上各期的，可附證明在計畫前 2 個月、最晚 9/30 前專案申請",
    "uses": [
      "travel",
      "exhibit",
      "create",
      "research",
      "study"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "由評審決議，原則上不超過計畫總預算 70%，以出國人員相關支出為主；116 年度四期總預算 NT$750 萬",
    "offers": "受國外單位邀請，到國外辦理創作、展覽、研討會、調查研究、研習進修等計畫的出國經費",
    "eligibility": "設籍臺北市的成年國民或臺北立案團體，而且是國外交流單位邀請的對象；計畫要在國外辦理；為取得學位的計畫不受理；同一申請者每期最多補助 2 件",
    "twEligible": "check",
    "twNote": "限設籍臺北市，戶籍不在臺北的人不能申請",
    "requirements": [
      "台北服務通線上申請（截止日 23:59 前），或紙本郵寄、專人送達",
      "116 年度申請書表，表格 15 實施計畫表 15 頁以內",
      "其他附件 5 頁以內"
    ],
    "pairs": {
      "types": [
        "residency",
        "opencall",
        "award",
        "workshop"
      ],
      "for": [
        "photo",
        "curator"
      ],
      "where": "abroad"
    },
    "prestige": 1,
    "added": "2026-11-30",
    "checked": "2026-12-07",
    "url": "https://culture.gov.taipei/News_Content.aspx?n=63F36AA6E434AD08&sms=78D644F2755ACCAA&s=EA688C831E7C6837",
    "nat": "tw"
  },
  {
    "id": "ncaf-av",
    "title": "國藝會 常態補助（視聽媒體藝術類）",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2027-06-01",
        "deadline": "2027-06-30",
        "starts": "2027-10-01"
      }
    ],
    "roundNote": "一年一期，116 年（2027）6/1–6/30 收件，計畫 10/1 起執行",
    "uses": [
      "create",
      "exhibit",
      "research",
      "study"
    ],
    "for": [
      "photo"
    ],
    "amount": "依計畫審定；同一人每期每類原則上最多補助 2 件",
    "offers": "受理製作、映演、調研與前期開發、研習進修；動態影像、錄像作品可看這類",
    "eligibility": "從事文化藝術工作、具中華民國國籍或持永久居留證的個人；為取得學位的計畫、學校主辦的計畫不受理。審查看原創觀點或形式、時代意義或保存價值、具體的發表計畫",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見「視聽媒體藝術類作業說明」，國藝會藝文補助資訊系統線上送件",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=70",
    "anyMedium": true,
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-multi",
    "title": "國藝會 常態補助（多元藝術類）",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "open",
    "rounds": [
      {
        "opens": "2027-06-01",
        "deadline": "2027-06-30",
        "starts": "2027-10-01"
      }
    ],
    "roundNote": "一年一期，116 年（2027）6/1–6/30 收件，計畫 10/1 起執行",
    "uses": [
      "create",
      "exhibit"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "依計畫審定；同一人每期每類原則上最多補助 2 件",
    "offers": "受理 Pilot Project（先導計畫）與 Launch Program（呈現計畫），給跨界、實驗、突破既有框架的計畫",
    "eligibility": "從事文化藝術工作、具中華民國國籍或持永久居留證的個人；為取得學位的計畫、學校主辦的計畫不受理",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見「多元藝術類申請基準」，線上送件",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=59",
    "anyMedium": true,
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "ncaf-crossdomain",
    "title": "國藝會 跨域創新藝術專案",
    "org": "國家文化藝術基金會",
    "country": "TW",
    "region": "tw",
    "status": "estimated",
    "opens": "2027-04-15",
    "deadline": "2027-05-05",
    "estNote": "2024 到 2026 年都是 4/15–5/5 左右收件",
    "uses": [
      "create",
      "exhibit",
      "travel"
    ],
    "for": [
      "photo",
      "curator"
    ],
    "amount": "見補助辦法",
    "offers": "鼓勵跨藝術類型或與非藝術領域的合作共創，延續國際交流與跨國資源串聯",
    "eligibility": "見當年度補助辦法",
    "twEligible": "yes",
    "requirements": [],
    "reqNote": "應備資料見當年度補助辦法",
    "prestige": 2,
    "added": "2026-11-05",
    "checked": "2026-12-07",
    "url": "https://www.ncafroc.org.tw/founding_detail.html?sid=51",
    "anyMedium": true,
    "nat": "tw-res",
    "natNote": "外籍要有永久居留證"
  },
  {
    "id": "pulitzer-global",
    "title": "Pulitzer Center 國際報導補助",
    "org": "Pulitzer Center",
    "country": "US",
    "region": "global",
    "status": "rolling",
    "lead": "隨時可申請",
    "uses": [
      "travel",
      "research"
    ],
    "for": [
      "photo"
    ],
    "amount": "多為 US$5,000–10,000",
    "amountMax": 10000,
    "amountCurrency": "USD",
    "offers": "補助報導差旅等採訪成本，依預算核定；媒體應另付稿費。先付一半，交出主要內容後付另一半。不補助書籍、長片、器材購買與一般突發新聞",
    "eligibility": "全球各國籍的文字、攝影、影音記者，受雇或獨立皆可；要有媒體刊登的意向信或承諾",
    "twEligible": "yes",
    "requirements": [
      "線上申請",
      "詳細的發表計畫與媒體意向信",
      "合理的分項預算"
    ],
    "prestige": 3,
    "url": "https://pulitzercenter.org/grants-fellowships/opportunities-journalists/global-reporting-grants",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "mondriaan-project",
    "title": "Mondriaan Fonds Artist Project",
    "org": "Mondriaan Fonds",
    "country": "NL",
    "region": "eu",
    "status": "rolling",
    "lead": "全年可申請，12/31 中午到 1/7 中午暫停",
    "processing": "約 3 個月",
    "uses": [
      "create",
      "research",
      "residency"
    ],
    "for": [
      "photo"
    ],
    "amount": "每月 €2,785，最長 6 個月",
    "amountMax": 16710,
    "amountCurrency": "EUR",
    "offers": "定額每月 €2,785，最長 6 個月；或彈性金額，最長 12 個月，自己要負擔申請總額的 10% 以上",
    "eligibility": "專業執業 1 年以上、實務在荷蘭或荷蘭王國加勒比地區的視覺藝術家；拿過 Artist Start 未滿一年不能申請定額方案；在學期間不能申請",
    "twEligible": "nl",
    "twNote": "非荷蘭籍需附一年內的戶籍登記（BRP）證明",
    "noStudents": true,
    "requirements": [
      "作品與經營說明最多 3 頁",
      "簡歷最多 3 頁",
      "計畫最多 4 頁",
      "近 4 年作品圖檔最多 20 頁",
      "彈性方案另附分項預算與財務計畫"
    ],
    "prestige": 3,
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/artist-project/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  },
  {
    "id": "mondriaan-basic",
    "title": "Mondriaan Fonds Artist Basic",
    "org": "Mondriaan Fonds",
    "country": "NL",
    "region": "eu",
    "status": "rolling",
    "lead": "全年可申請，12/31 中午到 1/7 中午暫停",
    "processing": "約 3 個月",
    "uses": [
      "create",
      "research"
    ],
    "for": [
      "photo"
    ],
    "amount": "€50,000，分 2 到 4 年",
    "amountMax": 50000,
    "amountCurrency": "EUR",
    "offers": "總額 €50,000，分 2 到 4 年給付，支持長期創作；每 4 年最多一次",
    "eligibility": "專業執業 4 年以上、實務在荷蘭或荷蘭王國加勒比地區的視覺藝術家；前兩年每年應稅所得 €55,000 以下；在學期間不能申請",
    "twEligible": "nl",
    "twNote": "非荷蘭籍需附一年內的戶籍登記（BRP）證明",
    "noStudents": true,
    "requirements": [
      "近兩年報稅資料",
      "作品與經營說明最多 3 頁",
      "簡歷最多 3 頁",
      "未來 4 年工作計畫最多 2 頁",
      "近 4 年作品圖檔最多 20 頁"
    ],
    "prestige": 3,
    "url": "https://www.mondriaanfonds.nl/en/apply-for-a-grant/grants/artist-basic/",
    "added": "2026-12-27",
    "checked": "2026-12-27"
  }
];
