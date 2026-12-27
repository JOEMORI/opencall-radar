/* Open Call Radar
 * Lightweight RSS/Atom + HTML source scanner for Chrome MV3.
 * Runs only against source URLs explicitly authorised by the user.
 * It never submits forms, logs in, bypasses anti-bot controls, or writes directly
 * to the verified opportunity database. Discoveries always enter the review inbox.
 */
(function (root) {
  "use strict";

  const CATEGORY_PATTERNS = {
    photobook: /livre de photographie|livro de fotografia|fotolivro|libro fotografico|fotoboek|livre photo|fotolibro|fotobuch|photo\s?books?|photobook|dummy\s?(?:book|award)|photo\s?zines?|zines?|artist[’']?s?\s?books?/i,
    curator: /commissaires? d['’]exposition|comisariado|curadur[ií]a|curadoria|kurator|curatoren|curator(?:s|ial|ing)?|curating|curatorial\s?(?:research|residency|project|program)/i,
    residency: /résidence|resid[eê]ncia|residenz|residen(?:cy|cies|t)|artist[\s-]+in[\s-]+residence|artist[\s-]+residency|\bAIR\s?(?:program|programme|residency)\b/i,
    photo: /fotograf|fotógraf|\bfoto(?=[-\s]?(?:opdracht|festival|wedstrijd|project|expo))|festival photo|photographie|photograph(?:y|er|ers|ic|ical)?|\bphotos?\b|lens[-\s]?based|documentary\s?photography|image[-\s]?based/i
  };
  const OPPORTUNITY_PATTERN = /open oproep|appel à participation|appel (?:à|a) (?:candidature|projet)|convocatoria|chamada aberta|ausschreibung|bando di concorso|call for proposals|artist commission|mentorship|portfolio review|photo essay|open[\s-]?calls?|call\s?(?:for|to)\s?(?:entries|artists|photographers|curators|submissions)|submit|submission|application|apply\s?now|opportunit(?:y|ies)|award|prize|contest|competition|grant|fellowship|residen|portfolio|exhibition|festival|photobook|photo\s?book|dummy\s?book|curator|photograph|lens[-\s]?based|artist[’']?s?\s?book/i;
  // 中文、日文、韓文：網站標題通常沒有英文關鍵字，要另外判斷
  const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;
  const CJK_CATEGORY = {
    photobook: /攝影書|攝影集|摄影书|藝術家書|藝術書展|写真集|フォトブック|アートブック|小誌|사진집|사진책|포토\s?(?:더미)?북|아트북/i,
    curator: /策展|策劃人|キュレーター|キュレーション|큐레이터|큐레이팅/i,
    residency: /駐留|驻留|驻地|驻场|驻馆|进驻|駐村|驻村|進駐|駐館|駐地|駐市|藝術村|藝術家駐場|レジデンス|滞在制作|滞在アーティスト|레지던시|입주\s?(?:작가|예술가|예술인)/i,
    photo: /攝影|摄影|影像|写真|寫真|사진/i
  };
  // 必須有「徵件」這類字才算機會，避免把展覽介紹、新聞當線索
  const CJK_OPPORTUNITY = /徵購|作品購入|委託創作|委託拍攝|接受申請|作品買上|征购|征集|征稿|征件|公开招募|开放申请|公開招募|オープンコール|오픈\s?콜|応募受付|徵件|徵選|徵求|徵集|徵展|徵稿|甄選|遴選|招募|公開徵|收件|申請展|受理申請|開始申請|開放申請|駐村計畫|進駐計畫|補助申請|獎助|公募|募集|応募|應募|締切|공모|모집|지원\s?신청/i;
  // 結果公告、標案、活動報名、志工等不是機會
  const CJK_NOT_CALL = /(?:得獎|獲獎|入選|錄取|獲選|核定|審查|評選|徵選|徵件|甄選|補助).{0,8}(?:名單|結果|揭曉|公布)|结果公告|获奖名单|入选名单|公布结果|结果公布|結果公告|決標|招標|標案|採購|志工|工讀|職缺|徵才|人員甄選|約聘|實習生|当選|選考結果|入選者|スタッフ|アルバイト|심사\s?결과|선정\s?결과/i;
  const CJK_OTHER = /繪畫|油畫|水彩|水墨|書法|雕塑|陶藝|陶瓷|陶芸|工藝|版畫|插畫|漫畫|舞蹈|戲劇|劇場|戲曲|音樂|文學|小說|徵文|作文|詩歌|設計競賽|建築|時尚|公共藝術|絵画|彫刻|小説|俳句|演劇|舞踊|회화|조각|무용|연극|문학/;
  const CJK_ARTS = /視覺藝術|藝術計畫|當代藝術|當代創作|跨域|藝術家|藝術創作|展覽|展演|個展|聯展|美術館|現代美術|現代アート|アーティスト|芸術祭|시각예술|미술|작가/;
  const GENERIC_TITLES = new Set(["更多", "更多資訊", "了解更多", "看更多", "閱讀更多", "閱讀全文", "詳情", "詳細內容", "詳細資訊", "查看詳情", "我要報名", "立即報名", "線上報名", "報名", "報名表", "下載", "簡章下載", "徵件簡章", "徵件", "駐村", "公募", "募集", "最新消息", "詳しく見る", "詳細はこちら", "続きを読む", "応募する", "더보기", "read more", "learn more", "more", "apply", "apply now", "click here", "view", "details", "website", "open", "submit"]);

  function decodeEntities(value) {
    return String(value || "")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&apos;|&#39;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&#(\d+);/g, (_, n) => Number(n)<=1114111?String.fromCodePoint(Number(n)):"")
      .replace(/&#x([0-9a-f]+);/gi, (_, n) => parseInt(n,16)<=1114111?String.fromCodePoint(parseInt(n, 16)):"");
  }

  function stripTags(value) {
    return decodeEntities(String(value || "")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " "))
      .replace(/\s+/g, " ").trim();
  }

  function attribute(attrs, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = String(attrs || "").match(new RegExp("\\b" + escaped + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
    return match ? decodeEntities(match[1] ?? match[2] ?? match[3] ?? "") : "";
  }

  function safeUrl(raw, base) {
    if(!String(raw||"").trim())return "";
    try {
      const url = new URL(decodeEntities(raw).trim(), base);
      if (url.username||url.password||!["http:", "https:"].includes(url.protocol)) return "";
      if (/\.(?:jpg|jpeg|png|gif|webp|svg|zip|mp4|mov|mp3|css|js|woff2?)(?:$|\?)/i.test(url.pathname)) return "";
      url.hash = "";
      for (const key of [...url.searchParams.keys()]) {
        if (/^(utm_.+|fbclid|gclid|mc_cid|mc_eid)$/i.test(key)) url.searchParams.delete(key);
      }
      url.hostname = url.hostname.toLowerCase();
      if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, "");
      return url.href;
    } catch { return ""; }
  }

  const canonicalCache=new Map();
  function canonicalUrl(raw) {
    if(canonicalCache.has(raw))return canonicalCache.get(raw);
    if(!/^https?:\/\//i.test(String(raw||"").trim()))return "";
    const value = safeUrl(raw, "https://invalid.local/");
    if (!value) return "";
    try {
      const u = new URL(value);
      u.searchParams.sort();
      u.hostname = u.hostname.toLowerCase();
      if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, "");
      if(canonicalCache.size>3000)canonicalCache.clear();
      canonicalCache.set(raw,u.href);
      return u.href;
    } catch { return value; }
  }

  // title 優先：中日韓網站的列表常把好幾則擠在同一個區塊，只看上下文會互相污染
  // 轉貼來源（學校系所、文化局）公告很雜：學生比賽、徵才、論文、縣市美展都不要
  const REPOST_SKIP = /論文|研討會|徵稿|期刊|學刊|會刊|教師|師資|學生|兒少|兒童|校園|花燈|吉祥物|簡報|百號|書畫|美展|全國美術|畫家|人物寫實|年畫|攝影比賽|史物|研究生|系展|系服|樂團|時裝|母語|客語|技職|博覽會|文化資產學院|技藝|手工藝/;
  const REPOST_CALL = /(?:駐館|駐村|進駐|展覽|空間|策展|國際交流).{0,12}(?:計畫|申請)|(?:藝新獎|新藝獎|美學獎|藝術獎|視覺藝術獎|美術獎|新人推薦)/;
  const thisYear = () => new Date().getFullYear();
  // 標題寫的年份全都是過去的，就是舊公告
  function titleIsOld(title) {
    const t = String(title || "");
    const ys = [...t.matchAll(/(?<!\d)(20[1-3]\d)(?!\d)/g)].map(m => +m[1]);
    for (const m of t.matchAll(/(?<!\d)(1[01]\d|12\d)\s*(?:年|學年)/g)) ys.push(+m[1] + 1911);
    return ys.length > 0 && Math.max(...ys) < thisYear();
  }
  const NEWS_SKIP = /創業|志工|月薪|學藝員|譯者|微電影|頒獎|得獎作品|見習|웹툰|문학관|기자단|기자\s?모집|인턴|취업|창업|サポーター|ボランティア|scholarship|agricole/i;
  const REPOST_DAYS = 120;
  const tooOld = value => {
    const t = Date.parse(String(value || "").replace(/^(\d{4})[\/.](\d{1,2})[\/.](\d{1,2})$/, "$1-$2-$3"));
    return Number.isFinite(t) && Date.now() - t > REPOST_DAYS * 864e5;
  };

  // 已經結束的公告和得獎名單
  const CLOSED = /모집\s?마감|募集締切済|convocatoria cerrada|inscrições encerradas|candidatures closes|bewerbungsfrist abgelaufen|(?:submissions?|applications?|open call|entries|call) (?:are |is )?(?:now )?(?:closed|ended)|no longer accepting|not (?:currently )?accepting|winners? announced|résultats du concours|已截止|徵件結束|募集終了|受付終了|入選名單|徵件結果|結果公告|모집종료/i;
  function classifyCjk(title, context, source) {
    const t = String(title || ""), all = `${t} ${context || ""}`;
    if (!CJK.test(all) || CJK_NOT_CALL.test(t) || titleIsOld(t)) return null;
    if (source?.repost) {
      if (REPOST_SKIP.test(t) || CJK_OTHER.test(t)) return null;
      if (!CJK_OPPORTUNITY.test(t) && !REPOST_CALL.test(t)) return null;
      const k = Object.entries(CJK_CATEGORY).filter(([, re]) => re.test(t)).map(([x]) => x);
      return k.length ? { category: k[0], matched: k, scoped: false } : { category: "photo", matched: ["不限媒材"], scoped: true };
    }
    if (!/open[ -]?call|call for (entries|submissions)|application deadline/i.test(t) && !CJK_OPPORTUNITY.test(CJK.test(t) ? t : all) && !(CJK_OPPORTUNITY.test(all) && all.length < 260)) return null;
    const allowed = new Set(source?.tags || ["photo", "curator", "photobook", "residency"]);
    const hit = text => Object.entries(CJK_CATEGORY).filter(([, re]) => re.test(text)).map(([k]) => k);
    const other = CJK_OTHER.test(t);
    let found = hit(t);
    if (!found.length && !other) found = hit(all);
    // 台灣與日韓的駐村常掛在攝影或策展來源底下，駐村一律放行
    if(!found.length && /open[ -]?call|call for (entries|submissions)/i.test(t)) { const k=classify(t,source); if(k||!CJK_ARTS.test(t)) return k; }
    const usable = found.filter(k => allowed.has(k) || k === "residency");
    if (usable.length && !(other && usable[0] === "residency" && !/視覺|攝影|影像|策展|写真|사진/.test(t))) return { category: usable[0], matched: usable, scoped: false };
    if (other || found.length) return null;
    if (CJK_ARTS.test(all)) return { category: allowed.has("photo") ? "photo" : [...allowed][0], matched: ["不限媒材"], scoped: true };
    return null;
  }

  // 同時提到攝影和策展的，歸到攝影策展
  const PHOTO_WORD = /攝影|摄影|写真|寫真|影像|사진|photograph|fotograf|photographie|\bphotos?\b|lens[-\s]?based|image[-\s]?based/i;
  const CURATOR_WORD = /策展|キュレー[ショトー]|큐레이[터팅]|curat(?:or|ing|orial)|commissaire d.exposition/i;
  const photoCuration = (hit, title) => hit && PHOTO_WORD.test(title) && CURATOR_WORD.test(title) ? { ...hit, category: "photocur" } : hit;

  // 找截止日：西元、民國、英文月份。只取「截止」附近的日期，找不到就回傳空字串
  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  // 保留多輪日期。只把明確的連接詞當作期間，分開結果、活動和收件。
  function datesIn(text) {
    const out = [];
    function add(i,raw,y,m,d) {
      y=+y; m=+m; d=+d; if (y<200) y+=1911;
      if(y<2000||y>2100||m<1||m>12||d<1||d>new Date(Date.UTC(y,m,0)).getUTCDate())return;
      out.push({i,end:i+raw.length,y,m,v:`${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`});
    }
    for (const m of text.matchAll(/(?<!\d)(20\d{2}|1[1-2]\d)\s*[年\/.\-년]\s*(\d{1,2})\s*[月\/.\-월]\s*(\d{1,2})(?!\d)[日일]?/g)) add(m.index,m[0],m[1],m[2],m[3]);
    for (const m of text.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d{2})\b/gi)) add(m.index,m[0],m[3],MONTHS[m[1].toLowerCase()],m[2]);
    for (const m of text.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?,?\s+(20\d{2})\b/gi)) add(m.index,m[0],m[3],MONTHS[m[2].toLowerCase()],m[1]);
    for (const m of text.matchAll(/(?<!\d)(\d{1,2})\.(\d{1,2})\.(20\d\d)(?!\d)/g))add(m.index,m[0],m[3],m[2],m[1]);
    const monthWords="janvier février mars avril mai juin juillet août septembre octobre novembre décembre enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre januar februar märz april mai juni juli august september oktober november dezember januari februari maart april mei juni juli augustus september oktober november december janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre".split(" ");
    for(const m of text.matchAll(/\b(\d{1,2})\s+(?:de\s+)?(\p{L}+)\s+(?:de\s+)?(20\d\d)\b/gu)){
      const index=monthWords.indexOf(m[2].toLowerCase());if(index>=0&&!out.some(a=>a.i===m.index))add(m.index,m[0],m[3],index%12+1,m[1]);
    }
    for (const a of out.slice()) {
      const tail=text.slice(a.end,a.end+32);
      const m=tail.match(/^\s*(?:到|至|[-–—~～]|to\b|through\b)\s*((?:(\d{1,2})[月\/.월])?(\d{1,2})(?!\d)[日일]?)(?![\/.]\d)/i);
      if(m) add(a.end+m[0].length-m[1].length,m[1],a.y+(m[2] && +m[2]<a.m?1:0),m[2]||a.m,m[3]);
    }
    return out.sort((a,b)=>a.i-b.i);
  }
  const dueWords= /uiterlijk|inzendtermijn|aanmelden tot|indienen tot|sluitingsdatum|scadenza|entro il|(?:申請|報名|收件|投件|徵件|繳件|受理|投稿)期限|date limite|fecha límite|bewerbungsfrist|data limite|截止(?:日期|日|時間|时间)?|截稿|收件至|報名至|投件至|申請至|必着|締(?:め)?切(?:り)?|마감|deadline[s]?|clos(?:e[sd]?|ing date)(?: on)?|due(?: date)?|(?:apply|submit|received|arrive) (?:by|before|until)|extended (?:to|until)|延期至|延長至|延至|顺延至/ig;
  const notDue=/公[布佈]|結果|结果|入[選选]名[單单]|發表|开幕|開幕|評審|评审|展期|展覽期間|駐村期間|活動日期|活动日期|開始收件|開放報名|公布日|発表|발표|notification|announce(?:ment|d)?|results?|shortlist|exhibition|opening date|residency (?:period|dates|begins)|applications? open/i;
  const separator=/^\s*(?:至|到|[-–—~～]|to|through|until|and|or|[+/、・，,&]|及|與|和|或)\s*$/i;
  const periodLink=/^\s*(?:至|到|[-–—~～]|to|through|until)\s*$/i;
  // 「（一）」「(Mon)」這種星期標示會打斷判斷，先拿掉
  const WEEKDAY=/\((?:(?:星期|週|周|礼拜|禮拜)?[一二三四五六日天月火水木金土월화수목금토일](?:曜日?|요일)?|(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?)\)/gi;
  const ACT="徵件|徵選|徵稿|徵求|徵集|徵展|甄選|征集|征稿|收件|報名|投件|投稿|申請|受理|募集|公募|応募|繳交|繳件|送件|送達|寄達|寄送|寄至|寄到|上傳|提交";
  const NOT_CALL_TIME=/展期|展出|展覽期間|展示期間|参観|參觀|開展|活動期間|活動時間|駐村期間|進駐期間|駐留期間|課程|工作坊|公[布佈]|結果|入選名單|exhibition|on view|residency (?:period|dates)/i;
  const UNTIL_BEFORE=new RegExp("(?:即日起|日起|(?:"+ACT+")(?:時間|期間|日期)?)\\s*[:：]?\\s*(?:開放)?\\s*(?:至|到|迄|截至)\\s*(?:民國)?\\s*$");
  const UNTIL_AFTER=/^\s*(?:(?:上午|下午|中午|晚上|晚間|午夜)?\s*(?:\d{1,2}(?::\d{2}|\s*[時点點]\s*(?:\d{1,2}\s*分|整|半)?)|[一二三四五六七八九十]{1,3}時)?)\s*(?:\([^)]{0,12}\))?\s*(?:止|為止|前(?![往來進後端])|以前|之前|迄|まで|까지)/;
  const OPEN_UNTIL=/(?:open call|calls?|applications?|submissions?|entries|entry|applying|accept(?:ed|ing)?|open)\b[^.;。\n]{0,60}\b(?:until|till|through|to|by)\s*$/i;
  const CALL_ACT=new RegExp(ACT);
  function findDeadlines(text) {
    const s=String(text||"").slice(0,160000).normalize("NFKC").replace(/(\d)\s+([年月日])/g,"$1$2").replace(/([年月])\s+(\d)/g,"$1$2").replace(WEEKDAY," ");
    const dates=datesIn(s), hits=[];
    const deadlineTail=/^(?:前|までに|以前|止|[（(][一二三四五六日月火水木金土][）)]|\d{1,2}:\d{2}|\s){0,5}\s*(?:截止|截稿|必着|締め?切|마감|まで|까지)/;
    for(let j=0;j<dates.length;j++) {
      const d=dates[j],prev=dates[j-1],next=dates[j+1];
      const before=s.slice(Math.max(0,prev?.end||0,d.i-62),d.i);
      const after=s.slice(d.end,Math.min(next?.i??s.length,d.end+35));
      const words=[...before.matchAll(dueWords)], last=words.at(-1);
      const opening=/(?:收件|報名|申請|応募|募集|受付|投件|徵件|征集|접수|지원|applications?|submissions?|entry|entries)(?:時間|期间|期間|時程|日期| period| window| accepted)?/i;
      const fromPrevious=prev&&separator.test(before)&&hits.at(-1)?.index===j-1;
      const isRangeEnd=prev&&periodLink.test(before);
      const explicit=last && !notDue.test(before.slice(last.index+last[0].length))
        && !(/^\s*(?:截止|締切|마감)/.test(before)&&prev&&before.match(/截止|締切|마감/g)?.length===1);
      const startRange=prev?s.slice(Math.max(dates[j-2]?.end||0,prev.i-50),prev.i):"";
      const rangeCall=isRangeEnd&&opening.test(startRange)&&!notDue.test(startRange);
      const trailing=deadlineTail.test(after)&&!notDue.test(before.split(/[。；;\n]/).at(-1));
      if(/原(?:定|訂|本)?\s*$/.test(before)) continue;
      const left=before.split(/[。；;\n]/).at(-1), right=after.split(/[。；;\n]/)[0];
      const until=!NOT_CALL_TIME.test(left.split(/[，,、]/).slice(-2).join("，")) && (UNTIL_BEFORE.test(left) || OPEN_UNTIL.test(left)
        || (UNTIL_AFTER.test(after) && CALL_ACT.test((prev&&periodLink.test(before)?startRange:left)+right)));
      if(!(explicit||trailing||fromPrevious||rangeCall||until)) continue;
      if(!trailing && !(explicit&&next) && /^\s*(?:[（(][一二三四五六日][）)])?\s*(?:公[布佈]|公布結果|發表結果|結果発表|발표|開幕|起展)/.test(after)) continue;
      if(isRangeEnd && hits.at(-1)?.index===j-1)hits.pop();
      if(/延(?:期|長|长)?至|extended (?:to|until)/i.test(before)&&prev&&hits.at(-1)?.index===j-1) hits.pop();
      hits.push({index:j,value:d.v});
    }
    return [...new Set(hits.map(d=>d.value))].sort();
  }
  function findDeadline(text) {
    const ds=findDeadlines(text);
    return ds.find(d=>d>=todayIso())||ds.at(-1)||"";
  }
  function roundsFor(text,deadlines){
    const dates=datesIn(String(text||"").slice(0,160000).normalize("NFKC"));
    return deadlines.map(date=>{
      const d=dates.find(x=>x.v===date);
      const context=d?String(text).slice(Math.max(0,d.i-25),d.end+35):"";
      const zone=context.match(/\b(?:CET|CEST|JST|KST|GMT|UTC|EST|EDT|PST|PDT)\b(?:\s*[+-]\d{1,2})?|台灣時間|日本時間|當地時間/i)?.[0]||"";
      return {date,context,zone,kind:/必着|送達|寄達|received by/i.test(context)?"arrival":/郵戳|消印|postmark/i.test(context)?"postmark":"deadline"};
    });
  }
  function timing(text) {
    const deadlines=findDeadlines(text);
    return {deadlines,deadline:deadlines.find(d=>d>=todayIso())||deadlines.at(-1)||""};
  }
  const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  // 標題相似度：中日韓沒有空格，用兩字一組比對
  const tokenCache=new Map();
  function titleTokens(value) {
    if(tokenCache.has(value))return tokenCache.get(value);
    const t = String(value || "").toLowerCase().normalize("NFKC").replace(/臺/g, "台").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const out = new Set();
    for (const w of t.split(/\s+/)) {
      for (const part of w.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+|[^\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g) || []) {
        if (!CJK.test(part)) { if (part.length > 1 && !/^(?:20\d{2}|1[12]\d)$/.test(part)) out.add(part); continue; }
        if (part.length === 1) continue;
        for (let i = 0; i < part.length - 1; i++) out.add(part.slice(i, i + 2));
      }
    }
    if(tokenCache.size>=2500)tokenCache.clear();
    tokenCache.set(value,out);
    return out;
  }
  function titleSimilarity(a, b) {
    const aa = titleTokens(a), bb = titleTokens(b);
    if (!aa.size || !bb.size) return 0;
    let n = 0; for (const x of aa) if (bb.has(x)) n++;
    return n / (aa.size + bb.size - n);
  }
  const sameTitle = (a, b) => titleSimilarity(a, b) >= (CJK.test(a) && CJK.test(b) ? 0.72 : 0.94);
  // 回傳 null（沒看過）、{ known: true }（已收錄）或 { update: 項目 }（推估項目可能已公告本屆）
  const edition=t=>(String(t||"").match(/(?<!\d)20\d{2}(?!\d)/g)||[]).join("-");
  const comparison=t=>String(t||"").toLowerCase().normalize("NFKC").replace(/臺/g,"台").replace(/[^\p{L}\p{N}]/gu,"");
  function sameEdition(a,b) {
    const x=edition(a.title),y=edition(b.title);
    return !x||!y||x===y;
  }
  function identicalTitle(a,b) {
    return !!a.title&&!!b.title&&(comparison(a.title)===comparison(b.title)||sameTitle(a.title,b.title));
  }
  const hasChanged=(a,b)=>!!(a.deadline&&b.deadline&&a.deadline!==b.deadline)||
      (!sameEdition(a,b))||!!(a.deadlines?.length&&b.deadlines?.length&&a.deadlines.join()!==b.deadlines.join())||
      !!(a.monitored&&b.monitored&&a.revision&&b.revision&&a.revision!==b.revision);
  // 正式項目保留穩定 id，同網址可能同時有多個梯次，只有同屆且未變更才可略過。
  function matchKnown(candidate, known, inbox = []) {
    const url = canonicalUrl(candidate.url);
    const sameUrl=x=>!!(url&&x.url&&canonicalUrl(x.url)===url);
    if(inbox.some(x=>x.status==="excluded"&&sameUrl(x)&&(!candidate.title||!x.title||identicalTitle(candidate,x))))return {known:true};
    const hasTitle=!!candidate.title&&candidate.title.length>=4&&!/^(未命名線索|Facebook|Instagram|Threads)$/i.test(candidate.title);
    const same=x=>hasTitle&&identicalTitle(candidate,x);
    const old=inbox.filter(x=>{
      if(url&&x.url&&!sameUrl(x))return false;
      if(!url&&x.url)return false;
      return same(x)||(!hasTitle&&sameUrl(x))||(candidate.monitored&&x.monitored&&sameUrl(x));
    });
    if(!candidate.changed&&old.some(x=>!hasChanged(candidate,x)&&(!candidate.deadline||x.deadline)))return {known:true};
    const links=known.filter(sameUrl);
    const byName=known.filter(same);
    const possible=byName.filter(sameUrl);
    const pool=possible.length?possible:byName.length?byName:links;
    if(!pool.length)return old.length?{revised:true}:null;
    if(!hasTitle&&!candidate.deadline&&!candidate.revision)return {known:true};
    const hit=pool.find(x=>x.deadline&&x.deadline===candidate.deadline)||pool[0];
    const samePlan=same(hit)||candidate.monitored;
    if(!samePlan&&links.length) {
      if(links.length===1&&hit.status==="estimated")return {update:hit};
      return {revised:true};
    }
    if(candidate.changed)return {update:hit};
    if(candidate.deadlines?.length>1 && candidate.deadlines.every(d=>pool.some(x=>x.status==="open"&&x.deadline===d))&&!old.length)return {known:true};
    if(hit.status==="estimated"||hasChanged(candidate,hit)||old.length||candidate.deadlines?.length>1||
        /延期|延長|延长|extended deadline|deadline extended|締切延長/i.test(candidate.title||""))return {update:hit};
    return {known:true};
  }
  function candidateKey(item) {
    return [canonicalUrl(item.url),comparison(item.title),item.deadline||"",edition(item.title)].join("|");
  }
  function revisionOf(text,html=""){
    const fields=[...text.matchAll(/(?:entry fees?|fees?|報名費|申請費|費用|參加費|出品料|応募料|free entry|no fee|免報名費|資格|eligibility|延長|extended deadline|deadline extended)\s*[:：]?\s*[^。|;\n]{0,42}/ig)].slice(0,6).map(m=>m[0]);
    const pdf=[...html.matchAll(/href\s*=\s*["']([^"']+\.pdf)(?:\?[^"']*)?["']/ig)].slice(0,4).map(m=>m[1]);
    return JSON.stringify([fields,pdf]);
  }
  // 摘要只用於偵測公開頁面欄位變動，不儲存網頁全文。
  function fingerprint(text){
    let value=17;
    for(const ch of text)value=(Math.imul(value,31)+ch.codePointAt(0))>>>0;
    return value.toString(36);
  }
  function watchKey(t){return fingerprint(canonicalUrl(t.url)+"|"+comparison(t.title).replace(/20\d{2}/g,""));}
  function recordKey(t){return fingerprint(canonicalUrl(t.url)+"|"+(t.monitored?"@":comparison(t.title).replace(/20\d\d/g,"")));}
  function snapshot(t){return fingerprint(t.revision||revisionOf(t.snippet||""));}
  function mergeLeads(result,selected,known,inbox,how="automatic-scan",stats={}){
    const received=[], channels=new Map(), changed=new Set();
    for(const r of result.results||[]) for(const t of r.items||[]){
      const k=candidateKey(t);
      const old=stats[r.sourceId]?.snapshots?.[watchKey(t)];
      const earlier=stats[r.sourceId]?.records?.[recordKey(t)];
      if(earlier && t.deadline && earlier.date!==t.deadline)changed.add(k);
      if(t.monitored&&old&&old!==snapshot(t))changed.add(k);
      if(!channels.has(k))channels.set(k,new Set());channels.get(k).add(r.sourceId);
    }
    for(const c of result.candidates) {
      if(!canonicalUrl(c.url))continue;
      if(c.signal){
        if([...received,...inbox].some(x=>x.signal&&x.revision===c.revision))continue;
        const id=(result.results.find(r=>r.items?.includes(c))||{}).sourceId||"";
        received.push({id:`scan-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,title:c.title,url:c.url,category:c.category,sourceId:id,sourceIds:[id],
          note:c.snippet,status:"pending",deadline:"",deadlines:[],rounds:[],revision:c.revision,signal:true,createdAt:new Date().toISOString(),discoveredBy:how,matched:[],pageUrl:c.url});
        continue;
      }
      const hit=matchKnown({...c,changed:changed.has(candidateKey(c))},known,[...received,...inbox]);
      if(hit?.known)continue;
      const ids=[...(channels.get(candidateKey(c))||[])];
      const source=selected.find(s=>ids.includes(s.id))||selected[0];
      received.push({
        id:`scan-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,title:c.title,url:c.url,category:c.category,
        sourceId:source?.id||"",sourceIds:ids,note:(c.snippet||"").slice(0,600),status:"pending",
        deadline:c.deadline||"",deadlines:c.deadlines||[],rounds:roundsFor(c.snippet,c.deadlines||[]),updateOf:hit?.update?.id||"",revised:!!hit?.revised,
        revision:c.revision||"",monitored:!!c.monitored,createdAt:new Date().toISOString(),discoveredBy:how,
        confidence:c.scoped?"source-scope":"keyword-match",matched:c.matched||[],pageUrl:c.pageUrl||""
      });
    }
    return received;
  }
  function statsFor(r,leads,prev={}) {
    const fresh=leads.filter(x=>x.sourceId===r.sourceId||x.sourceIds?.includes(r.sourceId)).length;
    const records={...prev.records},changes=[...(prev.changes||[])];
    const items=r.items||[];
    const newKeys=new Set();
    for(const t of items.slice(0,40)){
      const key=recordKey(t);if(newKeys.has(key))continue;
      newKeys.add(key);
      const old=records[key],next={title:t.title.slice(0,140),date:t.deadline||"",rev:snapshot(t),detail:(t.revision||"").slice(0,145)};
      if(old&&(old.date!==next.date||old.title!==next.title||old.rev!==next.rev)){
        changes.unshift({at:r.checkedAt,url:t.url,from:old,to:next});
      }
      delete records[key];records[key]=next;
    }
    const failures=r.status==="ok"?0:Math.min(10,1+(Number(prev.failures)||0));
    const meta=r.unchanged?prev:r;
    return {signals:r.signals||prev.signals,failures,records:Object.fromEntries(Object.entries(records).slice(-40)),changes:changes.slice(0,8),
      etag:meta.etag||"",modified:meta.modified||"",cacheURL:meta.cacheURL||"",unchanged:!!r.unchanged,
      lastSuccess:r.status==="ok"&&!r.error?r.checkedAt:prev.lastSuccess||"",
      status:r.status==="ok"&&r.error?"partial":r.status==="ok"&&!r.found?"no-results":r.status,checkedAt:r.checkedAt,durationMs:r.durationMs,
      httpStatus:r.httpStatus,fetched:r.fetched,found:r.found,new:fresh,error:r.error||"",
      snapshots:Object.fromEntries([...Object.entries(prev.snapshots||{}),...(r.items||[]).filter(t=>t.monitored).slice(0,20).map(t=>[watchKey(t),snapshot(t)])].slice(-40)),
      history:[...(prev.history||[]),{at:r.checkedAt,n:fresh,found:r.found,status:r.status}].slice(-12)};
  }
  function classify(text, source) {
    const s = String(text || "");
    const found = Object.entries(CATEGORY_PATTERNS).filter(([, re]) => re.test(s)).map(([k]) => k);
    const clearlyOtherPractice = /\b(?:painting|sculpture|ceramics|pottery|textile|fashion|illustration|graphic design|industrial design|dance|theatre|theater|music|sound art|performance art|public art)\b/i.test(s);
    // A dedicated directory may provide a default only when the item's context
    // does not explicitly identify an unrelated practice.
    if (!found.length && clearlyOtherPractice) return null;
    if (!found.length && source?.defaultCategory && (source.tags || []).includes(source.defaultCategory)) {
      return { category: source.defaultCategory, matched: ["source scope"], scoped: true };
    }
    if (!found.length) return null;
    const allowed = new Set(source?.tags || ["photo", "curator", "photobook", "residency"]);
    const match = found.find(k => allowed.has(k));
    return match ? { category: match, matched: found.filter(k => allowed.has(k)), scoped: false } : null;
  }

  function extractTitle(context, anchorText, fallback) {
    const heads = [...String(context || "").matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)];
    const heading = heads.length ? stripTags(heads[heads.length - 1][1]) : "";
    const linked = anchorText && !GENERIC_TITLES.has(anchorText.toLowerCase()) ? anchorText : "";
    const candidate = heading || linked || fallback || "";
    if (GENERIC_TITLES.has(candidate.toLowerCase())) return "";
    return candidate.slice(0, 180).trim();
  }

  function anchorContainer(html, start, end) {
    const text = String(html || "");
    for (const tag of ["article", "li", "tr", "section"]) {
      const openRe = new RegExp("<" + tag + "\\b[^>]*>", "gi");
      let m, last = null;
      const prefix = text.slice(0, start);
      while ((m = openRe.exec(prefix))) last = m;
      if (!last) continue;
      const closeRe = new RegExp("</" + tag + "\\s*>", "gi");
      closeRe.lastIndex = end;
      const close = closeRe.exec(text);
      if (close && close.index - last.index < 5000) return text.slice(last.index, closeRe.lastIndex);
    }
    return text.slice(Math.max(0, start - 260), Math.min(text.length, end + 260));
  }

  function parseAnchors(html, baseUrl, source, pageTitle) {
    const out = [];
    const text = String(html || "");
    const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = re.exec(text))) {
      const href = safeUrl(attribute(match[1], "href"), baseUrl);
      if (!href) continue;
      let u;
      try { u = new URL(href); } catch { continue; }
      const anchorText = stripTags(match[2]);
      const contextHtml = anchorContainer(text, match.index, re.lastIndex);
      const contextText = stripTags(contextHtml);
      const title = extractTitle(contextHtml, anchorText, pageTitle);
      if(/^(?:selected (?:artists|projects)|announcing (?:the )?.*(?:winner|selection|recipients?)|.*(?:winner announced|results announced))\b/i.test(title))continue;
      if (!title || title.length < (CJK.test(title) ? 5 : 8)) continue;
      const haystack = `${title} ${anchorText} ${contextText} ${new URL(href).pathname}`;
      let kind;
      if (CJK.test(title)) kind = photoCuration(classifyCjk(title, contextText.length < 500 ? contextText : "", source), title);
      else {
        if (!OPPORTUNITY_PATTERN.test(haystack)) continue;
        kind = photoCuration(classify(haystack, source), title);
      }
      if (!kind || CLOSED.test(title)) continue;
      if (source?.repost && contextText.length < 500 && tooOld(datesIn(contextText)[0]?.v)) continue;
      const {deadline,deadlines} = timing(contextText.includes(title) ? contextText : `${title} ${contextText}`);
      if (deadline && deadline < todayIso()) continue;
      const snippet = contextText.slice(0, 420);
      out.push({ title, url: href, revision:revisionOf(contextText,contextHtml), deadline, deadlines, category: kind.category, matched: kind.matched, scoped: kind.scoped, snippet, pageUrl: baseUrl });
    }
    return out;
  }

  // Read structured opportunity metadata when a site publishes JSON-LD.
  // This helps with cards that are rendered by JavaScript and have few useful anchors.
  function parseJsonLd(html, baseUrl, source) {
    const out = [];
    const scripts = String(html || "").matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi);
    for (const match of scripts) {
      if (!/application\/ld\+json/i.test(attribute(match[1], "type"))) continue;
      let data;
      try { data = JSON.parse(match[2].replace(/^\s*<!--|-->\s*$/g, "").trim()); } catch { continue; }
      const stack = [data];
      let visited = 0;
      while (stack.length && visited++ < 600) {
        const node = stack.pop();
        if (!node || typeof node !== "object") continue;
        if (Array.isArray(node)) { for (const child of node) stack.push(child); continue; }
        const title = String(node.headline || node.name || node.title || "").trim();
        const description = String(node.description || node.abstract || node.articleBody || "").trim();
        const rawUrl = typeof node.url === "string" ? node.url : (node.url?.['@id'] || node.mainEntityOfPage?.['@id'] || node['@id'] || "");
        const url = safeUrl(rawUrl||baseUrl, baseUrl);
        const haystack = `${title} ${description} ${node['@type'] || ""} ${url}`;
        const cjk = CJK.test(title);
        if (title.length >= (cjk ? 5 : 8) && url && (cjk || OPPORTUNITY_PATTERN.test(haystack))) {
          const kind = photoCuration(cjk ? classifyCjk(title, description.slice(0, 400), source) : classify(haystack, source), `${title} ${description.slice(0, 400)}`);
          const t=timing(`${title} ${description}`);
          if (kind&&(!t.deadline||t.deadline>=todayIso())) out.push({
            ...t,title: title.slice(0, 180), url, category: kind.category,
            matched: kind.matched, scoped: kind.scoped,
            snippet: description.slice(0, 420), pageUrl: baseUrl
          });
        }
        for (const [key, value] of Object.entries(node)) {
          if (key === '@context') continue;
          if (value && typeof value === 'object') stack.push(value);
        }
      }
    }
    return dedupe(out);
  }

  function extractXmlTag(xml, tag) {
    const re = new RegExp("<(?:[\\w.-]+:)?" + tag + "\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?" + tag + "\\s*>", "i");
    const m = String(xml || "").match(re);
    return m ? stripTags(m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi,"$1")) : "";
  }

  // Google 快訊的連結包在 google.com/url?url= 裡，拆出真正的網址
  function unwrapUrl(value) {
    try {
      const u = new URL(value);
      if (/(^|\.)google\.[a-z.]+$/.test(u.hostname) && u.pathname === "/url") return u.searchParams.get("url") || u.searchParams.get("q") || value;
    } catch (_) {}
    return value;
  }

  function parseFeed(xml, feedUrl, source) {
    const out = [];
    const blocks = [...String(xml || "").matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)];
    for (const block of blocks) {
      const body = block[2];
      let title = stripTags(extractXmlTag(body, "title").replace(/<\/?(?:b|em|strong)>/gi, ""));
      if (source?.news) title = title.replace(/\s+[-–—|]\s+[^-–—|]{1,40}$/, ""); // 去掉報社名稱
      let link = "";
      const links=[...body.matchAll(/<(?:[\w.-]+:)?link\b([^>]*)\/?\s*>/gi)];
      const linkTag=links.find(m=>(attribute(m[1],"rel")||"alternate")==="alternate")||links[0];
      if (linkTag) link = attribute(linkTag[1], "href") || "";
      if (!link) link = extractXmlTag(body, "link") || extractXmlTag(body, "guid");
      const url = safeUrl(unwrapUrl(decodeEntities(link)), feedUrl);
      const description = stripTags(extractXmlTag(body, "description") || extractXmlTag(body, "summary") || extractXmlTag(body, "content"));
      const date = extractXmlTag(body, "pubDate") || extractXmlTag(body, "updated") || extractXmlTag(body, "published");
      const haystack = `${title} ${description} ${url}`;
      if (!title || !url || CLOSED.test(title)) continue;
      if (source?.news) {
        const at = Date.parse(date);
        if (Number.isFinite(at) && at < Date.now() - 46 * 86400000) continue;
        if (!CJK_OPPORTUNITY.test(title) && !/助成|open[ -]call|call for|calls? open|residenc|fellowship|\bgrants?\b|commission|deadline|appels? à (?:candidature|projet|participation)|open oproep|convocatoria|ausschreibung|bando/i.test(title)) continue;
        // 新聞裡的創業、志工、漫畫、文學駐村不是要找的
        if (NEWS_SKIP.test(title) || titleIsOld(title)) continue;
      }
      const cjk = CJK.test(title);
      if (!cjk && !OPPORTUNITY_PATTERN.test(haystack) && !(source?.id==="opencall-list" && /photo|grant|opportunit|residen|weekly|digest/i.test(haystack))) continue;
      const kind = photoCuration(cjk ? classifyCjk(title, description.slice(0, 400), source) : classify(haystack, source), `${title} ${description.slice(0, 400)}`);
      if (!kind) continue;
      if (source?.repost && tooOld(date)) continue;
      const {deadline,deadlines} = timing(`${title} ${description}`);
      if (deadline && deadline < todayIso()) continue;
      out.push({ title: title.slice(0, 180), url, deadline, deadlines, category: kind.category, matched: kind.matched, scoped: kind.scoped, snippet: description.slice(0, 420), published: date, pageUrl: feedUrl });
    }
    return out;
  }

  function findFeeds(html, baseUrl) {
    const out = [];
    const re = /<link\b([^>]+)>/gi;
    let m;
    while ((m = re.exec(String(html || "")))) {
      const attrs = m[1];
      const rel = attribute(attrs, "rel").toLowerCase().split(/\s+/);
      const type = attribute(attrs, "type").toLowerCase();
      const href = attribute(attrs, "href");
      if (rel.includes("alternate") && (/rss|atom|xml/.test(type) || /\.xml(?:$|\?)/i.test(href))) {
        const u = safeUrl(href, baseUrl);
        try { if (u && new URL(u).origin === new URL(baseUrl).origin) out.push(u); } catch (_) {}
      }
    }
    return [...new Set(out)].slice(0, 3);
  }

  function relevantInternalPages(html, baseUrl) {
    let origin;
    try { origin = new URL(baseUrl).origin; } catch { return []; }
    const found = [];
    const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = re.exec(String(html || "")))) {
      const href = safeUrl(attribute(m[1], "href"), baseUrl);
      if (!href || /\.pdf(?:$|\?)/i.test(href)) continue;
      try { if (new URL(href).origin !== origin) continue; } catch { continue; }
      const text = `${stripTags(m[2])} ${href}`;
      if (!/(徵件|征集|驻留|駐留|オープンコール|오픈콜|徵選|徵求|公開徵|駐村|進駐計畫|公募|募集|レジデンス|공모|레지던시|最新消息|最新公告|open[\s-]?calls?|opportunit|residen|award|photobook|photo.?book|curator|submission|exhibition|latest.?news|news\/|calls\/)/i.test(text)) continue;
      found.push(href);
    }
    return [...new Set(found)].filter(x => canonicalUrl(x) !== canonicalUrl(baseUrl)).slice(0, 2);
  }

  function sitemapLocations(xml) {
    const entries = [];
    const blocks = [...String(xml || "").matchAll(/<(url|sitemap)\b[^>]*>([\s\S]*?)<\/\1>/gi)];
    for (const block of blocks) {
      const loc = extractXmlTag(block[2], "loc");
      const lastmod = extractXmlTag(block[2], "lastmod");
      if (loc) entries.push({ url: loc, lastmod, kind: block[1].toLowerCase() });
    }
    // Some compact sitemap files place loc elements directly under urlset.
    if (!entries.length) {
      const locs = [...String(xml || "").matchAll(/<loc\b[^>]*>([\s\S]*?)<\/loc>/gi)];
      for (const m of locs) entries.push({ url: stripTags(m[1]), lastmod: "", kind: "url" });
    }
    return entries;
  }

  async function discoverSitemaps(baseUrl, timeoutMs) {
    let origin;
    try { origin = new URL(baseUrl).origin; } catch { return []; }
    const found = [];
    try {
      const robots = await fetchPage(`${origin}/robots.txt`, timeoutMs);
      for (const m of robots.body.matchAll(/^\s*Sitemap:\s*(\S+)/gim)) {
        const u = safeUrl(m[1], origin);
        if (u && new URL(u).origin === origin) found.push(u);
      }
    } catch (_) { /* robots.txt is optional */ }
    if (!found.length) found.push(`${origin}/sitemap.xml`);
    return [...new Set(found)].slice(0, 2);
  }

  async function fetchPage(url, timeoutMs, validators={}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        method: "GET", credentials: "omit", cache: "no-store", redirect: "follow",
        headers: { ...validators, "Accept": "text/html,application/xhtml+xml,application/rss+xml,application/atom+xml,application/json,application/xml,text/xml;q=0.9,*/*;q=0.5" },
        signal: controller.signal
      });
      if(response.status===304&&Object.keys(validators).length)return {status:304,url};
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if(Number(response.headers.get("content-length"))>4000000)throw Error("網頁過大");
      if(/application\/pdf/i.test(response.headers.get("content-type")||""))throw Error("請使用 PDF 簡章匯入");
      const body = await response.text();
      if (body.length > 3_000_000) throw new Error("頁面超過 3 MB，略過以避免占用資源");
      return { body,etag:response.headers.get("etag"),modified:response.headers.get("last-modified"), url: response.url || url, contentType: response.headers.get("content-type") || "", status: response.status };
    } finally { clearTimeout(timer); }
  }

  // 公開目錄只產生線索。不要將不明結構或驗證頁當成「無徵件」。
  function parseAPI(body,base,source) {
    const doc=typeof body==="string"?JSON.parse(body):body;
    const rows=[doc,doc?.data,doc?.data?.items,doc?.opportunities,doc?.items,doc?.results].find(Array.isArray);
    if(!rows)throw Error("API 回傳格式已變更，請到來源頁確認");
    const hits=[];
    for(const r of rows.slice(0,250)){
      if(!r||typeof r!=="object")continue;
      const title=stripTags(r.title||r.name).slice(0,180);
      const raw=r.url||r.link||r.official_url||r.apply_url||r.source_url;
      const url=raw?safeUrl(raw,base):"";
      if(!title||!url||/^(closed|expired|draft)$/i.test(r.status))continue;
      const snippet=stripTags([r.type,r.location,r.fee,r.summary||r.description,r.disciplines,r.medium,r.tags].filter(Boolean).join(" ")).slice(0,800);
      const text=title+" "+snippet;
      const kind=photoCuration(classify(text,source)||(CJK.test(title)?classifyCjk(title+" 徵件",snippet,source):null),title);
      if(!kind||/\b(?:painting only|dance only|ceramics only|music only)\b/i.test(text))continue;
      const rawDue=String(r.deadline||r.due||r.deadline_date||r.closes_at||"");
      const when=timing((rawDue?"Deadline: "+rawDue+"\n":"")+snippet);
      const d=datesIn(rawDue)[0]?.v;
      if(d){when.deadline=d;when.deadlines=[d];}
      if(when.deadline&&when.deadline<todayIso())continue;
      hits.push({title,url,...kind,...when,snippet,pageUrl:base});
    }
    return dedupe(hits);
  }
  function parseMonitored(html,url,source) {
    const content=stripTags(String(html).replace(/<(nav|footer|style|script)\b[^>]*>[\s\S]*?<\/\1>/gi," "));
    const h=stripTags(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1])||source.name;
    if(!content||!/(appel à candidatures|convocatoria|open call|apply|deadline|application|grant|徵件|募集|申請|公開徵選|공모)/i.test(content))return [];
    const t=timing(content);
    const phrase=content.match(/.{0,25}(?:applications? (?:are )?(?:now )?open|open call|徵件|開始收件|deadline|next call).{0,170}/i)?.[0]||content.slice(0,200);
    const markers=[...content.matchAll(/(?:apply (?:now|before)|submission (?:closed|open)|fee|deadline|extends?|徵件|延長|費用|截止|報名費|申請資格|eligibility).{0,75}/ig)].slice(0,10).map(v=>v[0]);
    const briefs=[...html.matchAll(/href\s*=\s*["']([^"']+\.pdf(?:\?[^"']*)?)["']/ig)].slice(0,4).map(m=>safeUrl(m[1],url));
    const revision=JSON.stringify([h,t.deadlines,markers,briefs]).slice(0,1400);
    if(t.deadline&&t.deadline<todayIso()&&!/extended|延期|new call/i.test(phrase))return [];
    if(!t.deadline&&!/apply now|(?:applications?|submissions?) (?:are )?(?:now )?open|開放申請|現正徵件|受付中/i.test(content))return [];
    const cat=classify(h,source)?.category||source.defaultCategory||source.tags?.[0]||"photo";
    return [{title:h.slice(0,180),url,...t,category:cat,pageUrl:url,snippet:phrase,revision,monitored:true}];
  }

  async function scanOne(source, options) {
    const started = Date.now();
    const items = [];
    const fetched = [];
    let partial="",signals;
    try {
      const prev=options.stats?.[source.id]||{};
      const headers={};
      // RSS 的條目都在同一份資源，子頁或多頁 API 不沿用首頁的驗證結果。
      if(source.scanMethod==="rss"&&options.scheduled&&prev.cacheURL===source.url&&prev.failures===0){
        if(prev.etag)headers["If-None-Match"]=prev.etag;
        if(prev.modified)headers["If-Modified-Since"]=prev.modified;
      }
      const first = await fetchPage(source.url, options.timeoutMs,headers);
      if(first.status===304)return {sourceId:source.id,status:"ok",checkedAt:new Date().toISOString(),httpStatus:304,
        found:prev.found||0,items:[],durationMs:Date.now()-started,fetched:[source.url],unchanged:true};
      if(/<title[^>]*>\s*(?:Just a moment|Access Denied|Attention Required|Security Check|Checking your browser)/i.test(first.body))throw Error("HTTP 403 網站要求驗證");
      fetched.push(first.url);
      const isFeed = /rss|atom|xml/i.test(first.contentType) || /^\s*<(?:\?xml|rss\b|feed\b)/i.test(first.body);
      if(source.scanMethod==="api"||/application\/(?:.+\+)?json/i.test(first.contentType)) {
        items.push(...parseAPI(first.body,first.url,source));
        const doc=JSON.parse(first.body);
        const n=Array.isArray(doc.data)?doc.data.length:0;
        if(n>0 && source.scanMethod==="api" && Number(doc.meta?.total)>n){
          for(let page=2;page<=Math.min(3,Math.ceil(doc.meta.total/n));page++){
            const next=new URL(first.url);next.searchParams.set("page",String(page));
            try {
              const part=await fetchPage(next.href,options.timeoutMs);
              const batch=parseAPI(part.body,part.url,source);
              fetched.push(part.url);
              if(batch.length&&batch.every(t=>items.some(old=>candidateKey(old)===candidateKey(t))))break;
              items.push(...batch);
            } catch {partial="部分 API 分頁未讀取";break;}
          }
        }
      }
      else if (isFeed || source.scanMethod==="rss") {
        if(!/<(?:rss|feed|rdf:RDF)\b/i.test(first.body))throw Error("沒有讀到 RSS / Atom，請開啟原頁確認");
        items.push(...parseFeed(first.body, first.url, source));
      }
      else {
        // 官網首次出現的簡章 PDF 或截止日。第一次只記下來，之後有新的才算
        if(!source.repost&&["org","fund","book"].includes(source.kind)){
          const pdf=[...new Set([...first.body.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+\.pdf)(?:\?[^"']*)?["'][^>]*>([\s\S]*?)<\/a>/ig)]
            .filter(m=>/call|appl|guideline|brief|regulation|簡章|徵件|徵選|辦法|要項|募集|公募|공모/i.test(safeDecode(m[1])+" "+stripTags(m[2]))).map(m=>safeUrl(m[1],first.url)).filter(Boolean))].slice(0,30);
          const dates=findDeadlines(stripTags(first.body.replace(/<(nav|footer|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi," ")).slice(0,180000)).filter(d=>d>=todayIso()).slice(0,20);
          signals={pdf:pdf.map(fingerprint),dates};
          if(prev.signals){
            const np=pdf.filter(u=>!prev.signals.pdf?.includes(fingerprint(u))),nd=dates.filter(d=>!prev.signals.dates?.includes(d));
            if(np.length||nd.length)items.push({title:`${source.name}：${[np.length?"有新的簡章":"",nd.length?"出現新的截止日":""].filter(Boolean).join("、")}`,url:np[0]||first.url,
              category:(source.tags||[]).find(t=>["residency","photobook","curator","photo"].includes(t))||"photo",signal:true,scoped:true,deadline:"",deadlines:[],
              snippet:[nd.length?`頁面上的日期 ${nd.join("、")}`:"",np.length?`PDF ${np.slice(0,2).join(" ")}`:""].filter(Boolean).join("；").slice(0,450),revision:fingerprint(source.id+np.join()+nd.join())});
          }
        }
        if (source.monitorPage)items.push(...parseMonitored(first.body,first.url,source));
        if(source.watchUrl&&new URL(source.watchUrl).origin===new URL(source.url).origin){
          try{
            const page=await fetchPage(source.watchUrl,options.timeoutMs);
            fetched.push(page.url);items.push(...parseMonitored(page.body,page.url,source));
          }catch{partial="專案頁讀取失敗，僅檢查主列表";}
        }
        items.push(...parseAnchors(first.body, first.url, source, source.name));
        items.push(...parseJsonLd(first.body, first.url, source));
        const feedUrls = findFeeds(first.body, first.url);
        for (const feedUrl of feedUrls.slice(0, 1)) {
          try {
            const feed = await fetchPage(feedUrl, options.timeoutMs);
            fetched.push(feed.url);
            items.push(...parseFeed(feed.body, feed.url, source));
            break;
          } catch (_) { /* Feed is optional; the main page may still be useful. */ }
        }
        if (dedupe(items).length < 3 && options.childLimit > 0) {
          const children = relevantInternalPages(first.body, first.url).slice(0, options.childLimit);
          for (const childUrl of children) {
            try {
              const child = await fetchPage(childUrl, options.timeoutMs);
              fetched.push(child.url);
              if (/rss|atom|xml/i.test(child.contentType) || /^\s*<(?:\?xml|rss\b|feed\b)/i.test(child.body)) items.push(...parseFeed(child.body, child.url, source));
              else {
                items.push(...parseAnchors(child.body, child.url, source, source.name));
                items.push(...parseJsonLd(child.body, child.url, source));
              }
            } catch (_) { /* One inaccessible child page must not invalidate its source. */ }
          }
        }
        // Some organisations publish opportunities only in nested pages linked
        // from their sitemap. Follow a small, same-origin sample when the main
        // page and feed do not expose enough useful candidates.
        if (dedupe(items).length < 3 && options.sitemapPageLimit > 0) {
          const sitemapUrls = await discoverSitemaps(first.url, options.timeoutMs);
          const pageCandidates = [];
          for (const sitemapUrl of sitemapUrls) {
            try {
              const sitemap = await fetchPage(sitemapUrl, options.timeoutMs);
              fetched.push(sitemap.url);
              let entries = sitemapLocations(sitemap.body);
              if (entries.some(x => x.kind === "sitemap")) {
                const nested = entries.filter(x => {
                  const u = safeUrl(x.url, sitemap.url);
                  try { return x.kind === "sitemap" && new URL(u).origin === new URL(first.url).origin && /(?:call|opportunit|residen|award|photo|book|curat|news|blog|event)/i.test(u); }
                  catch { return false; }
                });
                for (const entry of nested.slice(0, 2)) {
                  try {
                    const nestedMap = await fetchPage(safeUrl(entry.url, sitemap.url), options.timeoutMs);
                    fetched.push(nestedMap.url);
                    entries = entries.concat(sitemapLocations(nestedMap.body));
                  } catch (_) { /* Nested sitemap is optional. */ }
                }
              }
              for (const entry of entries) {
                if (entry.kind !== "url") continue;
                const u = safeUrl(entry.url, sitemap.url);
                if (!u || new URL(u).origin !== new URL(first.url).origin) continue;
                if (!/(?:call|opportunit|residen|award|photo.?book|book|curat|news|blog|event|contest|competition|exhibit)/i.test(u)) continue;
                pageCandidates.push({ url: u, lastmod: entry.lastmod });
              }
            } catch (_) { /* Sitemap is optional; retain results from the homepage. */ }
          }
          const uniquePages = [...new Map(pageCandidates.map(x => [canonicalUrl(x.url), x])).values()]
            .sort((a, b) => String(b.lastmod).localeCompare(String(a.lastmod)))
            .slice(0, options.sitemapPageLimit);
          for (const entry of uniquePages) {
            try {
              const page = await fetchPage(entry.url, options.timeoutMs);
              fetched.push(page.url);
              if (/rss|atom|xml/i.test(page.contentType) || /^\s*<(?:\?xml|rss\b|feed\b)/i.test(page.body)) items.push(...parseFeed(page.body, page.url, source));
              else {
                items.push(...parseAnchors(page.body, page.url, source, source.name));
                items.push(...parseJsonLd(page.body, page.url, source));
              }
            } catch (_) { /* One inaccessible sitemap page must not invalidate the source. */ }
          }
        }
      }
      return {
        sourceId: source.id, status: "ok", signals, checkedAt: new Date().toISOString(),
        durationMs: Date.now() - started, httpStatus: first.status, fetched,etag:first.etag,modified:first.modified,cacheURL:source.custom?"":source.url,
        found: dedupe(items).length, error: partial, items: dedupe(items)
      };
    } catch (error) {
      const msg = String(error?.message || error || "讀取失敗");
      return {
        sourceId: source.id, status: /HTTP 401|HTTP 403|HTTP 429|Failed to fetch|NetworkError/i.test(msg) ? "blocked" : "error",
        checkedAt: new Date().toISOString(), durationMs: Date.now() - started,
        httpStatus: null, fetched, found: 0, error: msg, items: []
      };
    }
  }

  const safeDecode = s => { try { return decodeURIComponent(s); } catch { return s; } };
  function dedupe(items) {
    const seen = new Set();
    const out = [];
    for (const item of items) {
      const url = canonicalUrl(item.url);
      const titleKey = `${item.category}|${String(item.title || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()}`;
      const key = url ? candidateKey(item) : titleKey;
      if (!key || seen.has(key)) continue;
      seen.add(key); out.push(item);
    }
    return out;
  }

  async function scanSources(sources, options = {}) {
    const opts = {stats:options.stats,scheduled:!!options.scheduled,
      concurrency: Math.max(1, Math.min(8, Number(options.concurrency) || 4)),
      timeoutMs: Math.max(3000, Math.min(20000, Number(options.timeoutMs) || 9000)),
      childLimit: Math.max(0, Math.min(2, Number(options.childLimit ?? 1))),
      sitemapPageLimit: Math.max(0, Math.min(3, Number(options.sitemapPageLimit ?? 2)))
    };
    const queue = [...(sources || [])].filter(s => s && s.url && s.url.startsWith("https://") && s.scanMethod !== "manual" && s.readable !== false);
    const results = new Array(queue.length);
    const hosts=new Map();
    let cursor = 0;
    let finished = 0;
    async function worker() {
      while (true) {
        const index = cursor++;
        if (index >= queue.length) return;
        const origin=new URL(queue[index].url).origin;
        const previous=hosts.get(origin);
        // Google 新聞連續抓太快會被擋（429），同網域隔一秒多再抓下一組
        const gap=previous&&/\/\/news\.google\.com$/.test(origin)?1200:0;
        const next=Promise.resolve(previous).then(()=>gap&&new Promise(r=>setTimeout(r,gap))).then(()=>scanOne(queue[index],opts));
        hosts.set(origin,next);
        results[index]=await next;
        finished++;
        if (typeof options.onProgress === "function") {
          try { options.onProgress({ completed: finished, total: queue.length, source: queue[index], result: results[index] }); } catch (_) {}
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(opts.concurrency, queue.length) }, () => worker()));
    return { results, candidates: dedupe(results.flatMap(r => r?.items || [])), scanned: queue.length };
  }

    // 使用者自己選的文字：猜名稱、類別、截止日，猜不到就留空
  // 「OPEN CALL」「徵件」這種只有通稱的一行，不能當名稱
  const GENERIC_TITLE=/^[\s【\[「『*#●]*(?:open[\s-]?calls?|calls? for (?:entries|entry|submissions?|artists?|applications?|proposals?|photographers?|curators?|works?)|apply now|submit now|now open|newsletter|公開徵[件選求稿]|徵[件選稿求](?:公告|簡章|辦法|資訊|開始)?|開放徵件|オープンコール|公募|募集(?:要項)?|応募要項|오픈\s?콜|공모)\s*(?:中|20\d\d)?[\s!！:：。.~～】\]」』*]*$/i;
  const isGenericTitle=t=>GENERIC_TITLE.test(String(t||"").normalize("NFKC").trim());
  function describeClip(text, pageTitle) {
    const s = String(text || "").replace(/\s+/g, " ").trim();
    const parts = s.split(/[。！!？?\n｜|]|\s{2,}/).map(x => x.trim()).filter(x => x.length >= 5 && !isGenericTitle(x));
    const best = parts.find(x => /[《「『【]/.test(x) && (CJK_OPPORTUNITY.test(x) || OPPORTUNITY_PATTERN.test(x)))
      || parts.find(x => CJK_OPPORTUNITY.test(x) || OPPORTUNITY_PATTERN.test(x)) || parts[0] || "";
    const page = String(pageTitle || "").replace(/^\(\d+\)\s*/, "").replace(/\s*[|｜-]\s*(?:Facebook|Instagram|Threads).*$/i, "").trim();
    const title = (best || (/^(?:facebook|instagram|threads)?$/i.test(page) ? "" : page) || "未命名線索").slice(0, 90);
    const cat = Object.entries(CJK_CATEGORY).find(([, re]) => re.test(s || page))?.[0]
      || Object.entries(CATEGORY_PATTERNS).find(([, re]) => (Array.isArray(re) ? re : [re]).some(r => r.test?.(s || page)))?.[0] || "photo";
    return { title, category: cat, ...timing(s) };
  }
  // 臉書、IG 的外部連結包了一層轉址，拆出原網址並去掉追蹤碼
  function cleanClipUrl(raw) {
    if(!/^https?:\/\//i.test(String(raw||"").trim()))return "";
    const value = safeUrl(raw, "https://invalid.local/");
    if (!value) return "";
    try {
      let u = new URL(value);
      if (/^(?:l|lm)\.(?:facebook|instagram|threads)\.(?:com|net)$/.test(u.hostname) && u.searchParams.get("u")) u = new URL(u.searchParams.get("u"));
      if (!/^https?:$/.test(u.protocol)) return "";
      for (const k of [...u.searchParams.keys()]) if (/^(?:fbclid|gclid|igsh|igshid|mibextid|utm_.+|__cft__.*|__tn__)$/.test(k)) u.searchParams.delete(k);
      return u.href;
    } catch { return ""; }
  }

  root.OpenCallScanner = { isGenericTitle, roundsFor, findDeadlines, timing, mergeLeads, statsFor, parseAPI, parseMonitored, stripTags,  describeClip, cleanClipUrl, matchKnown, titleSimilarity, findDeadline, classifyCjk, scanSources, canonicalUrl, classify, parseFeed, parseAnchors, parseJsonLd, sitemapLocations, dedupe };
})(self);
