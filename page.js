// ───── 基本設定 ─────
const TYPE = { residency: "駐村", opencall: "徵件展覽", venue: "空間徵件", award: "獎項", grant: "補助・研究金", workshop: "工作坊・培訓", photobook: "攝影書", fund: "補助計畫" };
const GIVES = [["money", "經費"], ["stay", "住宿"], ["travel", "旅費"], ["studio", "工作室"], ["show", "展出"], ["publish", "出版"]];
const USES = { create: "創作", exhibit: "展覽", travel: "出國交流", residency: "駐村", research: "研究", publish: "出版", curate: "策展", study: "進修", living: "生活費" };
const SRC = [["all", "全部"], ["TW", "台灣"], ["NL", "荷蘭"], ["EU", "歐盟"]];
const FOR = { photo: "攝影", curator: "策展" };
const WEEK = "日一二三四五六";
const COUNTRY = {
  AE:["🇦🇪","阿聯酋"],ZA:["🇿🇦","南非"],NG:["🇳🇬","奈及利亞"],CL:["🇨🇱","智利"],UY:["🇺🇾","烏拉圭"],AU:["🇦🇺","澳洲"],NZ:["🇳🇿","紐西蘭"],CA:["🇨🇦","加拿大"],
  TW: ["🇹🇼", "台灣"], JP: ["🇯🇵", "日本"], KR: ["🇰🇷", "韓國"], CN: ["🇨🇳", "中國"],
  HK: ["🇭🇰", "香港"], MO: ["🇲🇴", "澳門"], MY: ["🇲🇾", "馬來西亞"], SG: ["🇸🇬", "新加坡"],
  KH: ["🇰🇭", "柬埔寨"], TH: ["🇹🇭", "泰國"], ID: ["🇮🇩", "印尼"], PH: ["🇵🇭", "菲律賓"],
  VN: ["🇻🇳", "越南"], IN: ["🇮🇳", "印度"], NP: ["🇳🇵", "尼泊爾"], BD: ["🇧🇩", "孟加拉"], LK: ["🇱🇰", "斯里蘭卡"],
  FR: ["🇫🇷", "法國"], DE: ["🇩🇪", "德國"], NL: ["🇳🇱", "荷蘭"], PL: ["🇵🇱", "波蘭"],
  GB: ["🇬🇧", "英國"], IT: ["🇮🇹", "義大利"], ES: ["🇪🇸", "西班牙"], BE: ["🇧🇪", "比利時"],
  PT: ["🇵🇹", "葡萄牙"], AT: ["🇦🇹", "奧地利"], CH: ["🇨🇭", "瑞士"], SI: ["🇸🇮", "斯洛維尼亞"],
  GR: ["🇬🇷", "希臘"], CY: ["🇨🇾", "賽普勒斯"], CZ: ["🇨🇿", "捷克"], DK: ["🇩🇰", "丹麥"], SE: ["🇸🇪", "瑞典"],
  NO: ["🇳🇴", "挪威"], FI: ["🇫🇮", "芬蘭"], IE: ["🇮🇪", "愛爾蘭"], BG: ["🇧🇬", "保加利亞"],
  US: ["🇺🇸", "美國"], EU: ["🇪🇺", "歐盟"], WW: ["🌐", "全球"]
};
const STATUS = [["consider", "考慮中"], ["prepare", "準備中"], ["submitted", "已投件"], ["done", "已有結果"]];
const RESULT = [["", "結果未定"], ["selected", "入選"], ["shortlist", "入圍・候補"], ["rejected", "未入選"], ["skipped", "最後沒投"]];
const RESIDENCE = [["tw", "台灣"], ["nl", "荷蘭"], ["eu", "歐洲其他國家"], ["other", "其他"]];
const CUR = { EUR: "€", USD: "$", JPY: "¥", TWD: "NT$", GBP: "£", HKD: "HK$" };
const TZNAME = {
  UTC: "世界標準時間",
  "Asia/Taipei": "台灣時間", "Asia/Tokyo": "日本時間", "Asia/Seoul": "韓國時間", "Asia/Hong_Kong": "香港時間",
  "Asia/Shanghai": "中國時間", "Asia/Kuala_Lumpur": "馬來西亞時間", "Asia/Singapore": "新加坡時間",
  "America/New_York": "美東時間", "Europe/London": "英國時間", "Europe/Paris": "巴黎時間",
  "Europe/Amsterdam": "荷蘭時間", "Europe/Berlin": "德國時間", "Europe/Madrid": "西班牙時間",
  "Europe/Warsaw": "波蘭時間", "Europe/Zurich": "瑞士時間", "Europe/Ljubljana": "斯洛維尼亞時間",
  "Europe/Dublin": "愛爾蘭時間", "Europe/Vienna": "奧地利時間", "Europe/Lisbon": "葡萄牙時間",
  "Europe/Athens": "希臘時間", "Europe/Rome": "義大利時間"
};
const ID_MIGRATE = {
  "ronan-guillou-2026": "ronan-guillou", "fotodoks-2027": "fotodoks", "skm-analog-2027": "skm-analog",
  "boutographies-2027": "boutographies", "klpa-2026": "klpa", "fotofestiwal-2027": "fotofestiwal",
  "arles-curatorial-2027": "arles-curatorial", "vital-impacts-2027": "vital-impacts",
  "arles-discovery-2027": "arles-discovery", "kgplus-2027": "kgplus", "a4-residency-2027": "a4-residency",
  "wpp-2027": "wpp", "langhua-2028": "langhua"
};

const data = self.OPPORTUNITIES || [];
const FX = self.FX || { TWD: 1 };
const countryOf = o => COUNTRY[o.country] || ["🏳️", o.country || ""];
const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
const wide = matchMedia("(min-width: 1100px)");

// ───── 狀態 ─────
const blankMaterials = () => ({ bioEn: "", bioZh: "", statementEn: "", statementZh: "", portfolio: "", cv: "" });
const BLANK_FILTERS = { type: "all", for: "all", region: "all", onlyStar: false, onlyFree: false, onlyDirect: false, hideSelf: false, onlyPicter: false, hideAny: false, onlyTop: false };
const state = {
  view: "list",
  filters: { ...BLANK_FILTERS },
  phase: "open",
  sort: "date",
  density: "compact",
  q: "",
  cal: null,
  selected: null,
  selFund: null,
  share: false,
  shareSel: new Set(),
  inbox: [],
  sourceStats: {},
  autoScanEnabled: false,
  scanning: false,
  feeds: [],
  notify: true,
  notifyNew: true,
  fundF: { src: "all", use: "all", mine: false },
  pic: { live: null, at: null, err: null, loading: false },
  me: { residence: "tw", student: false, photobook: false, moveMonth: "", birthYear: "", asiaFirst: true, tracked: {}, hidden: [], materials: blankMaterials() }
};
const P = () => state.me;
const VIEWS = ["list", "track", "week", "cal", "fund", "picter", "org", "review", "me"];
const MODES = [["all", "全部"], ["photo", "攝影"], ["curator", "策展"]];

const store = {
  async get(key) {
    try { if (self.chrome?.storage?.local) return (await chrome.storage.local.get([key]))[key]; } catch (e) {}
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; }
  },
  async set(key, v) {
    try { if (self.chrome?.storage?.local) return await chrome.storage.local.set({ [key]: v }); } catch (e) {}
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {}
  }
};
let saveTimer;
const saveNow = () => store.set("radar", {
  v: 3, ui: 2, view: state.view, phase: state.phase, filters: state.filters, sort: state.sort, density: state.density,
  notify: state.notify, notifyNew: state.notifyNew, fundF: state.fundF, me: state.me
});
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 150);
}

// ───── 工具 ─────
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtNum = n => n.toLocaleString("en-US");
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function fmtD(d) { return `${d.getMonth() + 1}/${d.getDate()}（${WEEK[d.getDay()]}）`; }
const fmtDate = s => fmtD(parseDate(s));
function fmtFull(s) { const d = parseDate(s); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; }
const isLive = o => o.status === "open" && o.deadline && !isOver(o);
// 已公告但過了截止日
const isPast = o => o.status === "open" && o.deadline && isOver(o);
const isLapsed = o => o.status === "estimated" && o.deadline && daysLeft(o.deadline) < 0;
const within = (s, n) => s && -daysLeft(s) >= 0 && -daysLeft(s) <= n;
// 新：資料裡有、你還沒在「最近新增」看過的（60 天內加入）；看過之後這次瀏覽仍保留標記
const sessionNew = new Set();
const isUnseen = o => !!o.added && within(o.added, 60) && !(P().seen || []).includes(o.id);
const isNew = o => isUnseen(o) || sessionNew.has(o.id);
const isChanged = o => within(o.changed, 7);
const isHidden = o => P().hidden.includes(o.id);
const fmtShort = s => { const d = parseDate(s); return `${d.getFullYear() !== startOfToday().getFullYear() ? d.getFullYear() + "/" : ""}${d.getMonth() + 1}/${d.getDate()}`; };
const fmtMD = s => { const d = parseDate(s); return `${d.getMonth() + 1}/${d.getDate()}`; };

// 補助：依今天算出下一期，轉成跟 open call 相同欄位，月曆、追蹤、通知都能共用
function fundNow(f) {
  const o = { ...f, type: "fund", fee: "free", isFund: true, place: f.place || (COUNTRY[f.country] || [, ""])[1] };
  return currentRound(o);
}
const funds = (self.FUNDING || []).map(fundNow);
const PICTER = self.PICTER || [];
const SOURCES = self.SOURCES || [];
const srcById = Object.fromEntries(SOURCES.map(x => [x.id, x]));
const viaOf = o => srcById[o.via] || (o.source === "picter" ? srcById.picter : null);
const srcShort = x => x.name.split(/[（ ]/)[0];
const picterOf = Object.fromEntries(PICTER.filter(x => x.radar).map(x => [x.radar, x]));
const picterUrl = id => `https://submit.picter.com/index?quickInfo=${id}`;
const byId = Object.fromEntries([...data, ...funds].map(o => [o.id, o]));

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2200);
}

// 時區換算
const hm = d => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
function dueText(o, plain = false) {
  const t = dueInstant(o);
  if (!t) return o.deadlineNote ? (plain ? o.deadlineNote : esc(o.deadlineNote)) : "";
  const orgLabel = TZNAME[o.tz] || o.tz;
  const same = tzOffset(t.getTime(), o.tz) === tzOffset(t.getTime(), localTz);
  const main = `${orgLabel} ${fmtFull(o.deadline).slice(5)} ${o.dueTime}`;
  const mineTxt = `你的時間 ${fmtD(t)} ${hm(t)}`;
  if (plain) return `${main}${same ? "" : `（${mineTxt}）`}${o.deadlineNote ? `，${o.deadlineNote}` : ""}`;
  return `${main}${same ? "" : ` <b class="mytime">${mineTxt}</b>`}${o.deadlineNote ? ` · ${esc(o.deadlineNote)}` : ""}`;
}

// 費用
function feeTWD(o) {
  if (o.fee !== "paid" || o.feeAmount == null || !FX[o.feeCurrency]) return null;
  return Math.round(o.feeAmount * FX[o.feeCurrency]);
}
function feeShort(o) {
  if (o.fee === "free") return `<span class="free">免費</span>`;
  const t = feeTWD(o);
  if (t != null) return `NT$${fmtNum(t)}`;
  if (o.fee === "paid") return `收費`;
  return /^(簡章|官網)沒提到/.test(o.feeNote || "") ? `<span class="muted" title="${esc(o.feeNote)}">沒提到</span>` : `<span class="muted">見官網</span>`;
}
function feeTag(o) {
  if (o.fee === "free") return `<span class="tag free">${esc(o.feeNote || "免報名費")}</span>`;
  if (o.fee === "unknown") return `<span class="tag">費用見官網</span>`;
  const twd = feeTWD(o);
  if (twd != null) {
    const orig = o.feeCurrency === "TWD" ? "" : `（${CUR[o.feeCurrency] || o.feeCurrency}${fmtNum(o.feeAmount)}）`;
    return `<span class="tag fee" title="${esc(o.feeNote || "")}">報名費 約 NT$${fmtNum(twd)}${orig}</span>`;
  }
  return `<span class="tag fee">報名費：${esc(o.feeNote || "見官網")}</span>`;
}
// 資格：依居住地與預計回台月份判斷
function elig(o) {
  const p = P();
  const inEU = p.residence === "nl" || p.residence === "eu";
  const after = afterMove(o, p);
  const before = p.moveMonth && p.residence !== "tw";
  switch (o.twEligible || "yes") {
    case "yes": return null;
    case "eu": return !inEU ? ["bad", "需居住歐洲・不符合"] : after ? ["bad", "需住歐洲・回台後才截止"] : ["fine", before ? "需住歐洲・回台前可申請" : "需居住歐洲・符合"];
    case "nl": return p.residence !== "nl" ? ["bad", "需以荷蘭為基地・不符合"] : after ? ["bad", "需住荷蘭・回台後才截止"] : ["fine", before ? "需住荷蘭・回台前可申請" : "需以荷蘭為基地・符合"];
    case "org": return ["warn", "需機構提名"];
    case "check": return ["ask", "資格待確認"];
  }
  return null;
}
// 活動期間與公布日
const ym = s => { const [y, m, d] = s.split("-"); return `${y}/${+m}${d ? `/${+d}` : ""}`; };
const endOf = s => { if (s.length > 7) return s; const [y, m] = s.split("-").map(Number); return iso(new Date(y, m, 0)); };
const rangeOf = o => o && o.periodFrom ? [o.periodFrom.length === 7 ? o.periodFrom + "-01" : o.periodFrom, endOf(o.periodTo || o.periodFrom)] : null;
const overlap = (a, b) => a && b && a[0] <= b[1] && b[0] <= a[1];
function periodText(o) {
  if (!o.periodFrom) return "";
  const to = o.periodTo && o.periodTo !== o.periodFrom ? `–${ym(o.periodTo)}` : "";
  return `活動 ${ym(o.periodFrom)}${to}${o.periodNote ? `（${o.periodNote}）` : ""}`;
}
const isStale = o => o.checked && -daysLeft(o.checked) > 30;
function timingNotes(o) {
  const out = [], me = P(), r = rangeOf(o);
  if (!r) return out;
  if (me.moveMonth && me.residence !== "tw") {
    const mv = me.moveMonth + "-01";
    if (!primary(o) && o.country !== "WW" && r[0] >= mv) out.push(["warn", "活動在你回台之後"]);
    if (o.region === "tw" && r[0] < mv) out.push(["warn", "活動在你回台之前"]);
  }
  for (const id of Object.keys(me.tracked)) {
    if (id === o.id) continue;
    const x = byId[id];
    if (x && overlap(r, rangeOf(x))) { out.push(["warn", `跟追蹤中的「${x.title.length > 14 ? x.title.slice(0, 14) + "…" : x.title}」${[x,o].some(item=>/擇一|可選|進駐 30–60 天|彈性/.test(item.periodNote||""))?"時段重疊，可以選別的梯次":"撞期"}`]); break; }
  }
  return out;
}

// 必知：從資格、需求、費用說明裡抓出容易漏掉的條件
// [抓什麼, 等級, 標籤, 同一句裡出現這些就不算]
const MK_RULES = [
  [/推薦信|推薦人|推薦函|書面推薦/, "warn", "要推薦信", /選填|或推薦信|推薦信，或|擇一|獎學金/],
  [/掛號|郵寄|寄送|寄到|寄達|寄\s*\d|再寄|寄實體|實體繳件|[寄送].{0,8}原[件作]|實體照片|光碟|印拓/, "warn", "要寄實體或送原件", /e-?mail|@|(線上|網路)或郵寄|或紙本|不收郵寄/i],
  [/面試|面談|線上簡報/, "info", "有面試或簡報", /不(需|用)面試/],
  [/得獎或入選|未曾得獎|(作品|連作).{0,10}(得獎|入選)過/, "info", "作品不能得過獎"],
  [/近[兩三二２３23]\s*年|\d{3}\s*年(（含）)?以後|20\d\d\s*年(\s*1\s*月\s*1\s*日)?以後|20\d\d\/\d{1,2}\/\d{1,2}.{0,8}拍攝/, "info", "作品年份有限制", /出生|年被/],
  [/(入選過|受過|獲選過).{0,16}(不能申請|不得)/, "info", "近年獲選過的人不能再申請"],
  [/抽成/, "warn", "售出會抽成", /不抽成|不收抽成/],
  [/首次發表|首次公開|未曾發表/, "info", "要首次發表", /或首次發表|拍攝者/],
  [/(?<!不收|免收|免)場租/, "warn", "場租另計", /沒(有)?(列|提|寫)/],
  [/租.{0,4}場地|場地.{0,4}租/, "warn", "要自己租場地"],
  [/取得學位|畢業展|畢業製作/, "info", "不收畢業或學位作品"],
  [/不收\s*AI|AI\s*生成.{0,6}(不收|不得|禁止)/, "info", "不收 AI 生成作品"],
  [/只能選一|只能擇一|擇一報名|不能重複投件/, "info", "只能選一個投"]
];
// 逐句比對，避免兩句不相干的話湊在一起誤判
const mkRules = o => {
  const parts = [o.eligibility, ...(o.requirements || []), o.feeNote, o.reqNote, o.twNote, o.estNote].filter(Boolean).flatMap(t => t.split(/[；。\n]/));
  return MK_RULES.filter(([re, , , not]) => parts.some(s => re.test(s) && !not?.test(s))).map(([, lv, label]) => [lv, label]);
};
function ageRule(o) {
  const t = o.eligibility || "";
  let m, lo = null, hi = null, label = "";
  if ((m = t.match(/(\d{2})\s*(?:到|–|-|至)\s*(\d{2})\s*歲/))) { lo = +m[1]; hi = +m[2]; label = `${lo}–${hi} 歲`; }
  else if ((m = t.match(/未滿\s*(\d{2})\s*歲/))) { hi = +m[1] - 1; label = `未滿 ${m[1]} 歲`; }
  else if ((m = t.match(/(\d{2})\s*歲以下/))) { hi = +m[1]; label = `${m[1]} 歲以下`; }
  else if ((m = t.match(/(\d{4})\s*(?:年|\/1\/1)[^，。；]{0,10}?以後出生/))) {
    const by = +P().birthYear, label = `${m[1]} 年以後出生`;
    return by ? by >= +m[1] ? ["fine", `${label}・你符合`] : ["bad", `${label}・你不符合`] : ["info", `年齡限制 ${label}`];
  }
  else return null;
  const by = +P().birthYear;
  if (!by) return ["info", `年齡限制 ${label}`];
  const y = o.deadline ? parseDate(o.deadline).getFullYear() : startOfToday().getFullYear();
  const age = y - by;
  if(age===lo || (hi!=null&&age===hi+1))return ["ask",`${label}・剛好在界線上，看主辦方用哪天算`];
  const ok = (lo == null || age >= lo) && (hi == null || age <= hi);
  return ok ? ["fine", `${label}・你符合`] : ["bad", `${label}・你不符合`];
}
function mustKnow(o) {
  const out = [];
  const e = o.isFund ? null : elig(o);
  if (e) out.push([e[0] === "fine" ? "fine" : e[0] === "bad" ? "bad" : "warn", e[1]]);
  if(o.delivery==="arrival"){
    out.push(["warn","截止日前要寄到，郵戳不算"]);
    const send=parseDate(calendarDay(o));send.setDate(send.getDate()-(Number(P().shipDays)||0));
    const print=new Date(send);print.setDate(print.getDate()-(Number(P().printDays)||0));
    if(+P().shipDays>0)out.push(["info",`最晚 ${fmtD(send)} 寄出${+P().printDays > 0 ? `，${fmtD(print)} 開始印` : ""}`]);
  }
  const student=self.studentCheck(o,P()); if(student&&!o.isFund)out.push(student);
  const ag = ageRule(o);
  if (ag) out.push(ag);
  out.push(...mkRules(o));
  if (o.fee === "paid") { const t = feeTWD(o); out.push(["warn", t != null ? `要付費約 NT$${fmtNum(t)}` : "要付報名費"]); }
  if (o.selfFunded) out.push(["warn", "自費駐村"]);
  if (!o.isFund) out.push(...timingNotes(o));
  if (isStale(o)) out.push(["info", "超過 30 天沒核對"]);
  return out;
}
const mkHtml = o => { const mk = mustKnow(o); return mk.length ? `<ul class="mk" aria-label="一定要知道">${mk.map(([lv, t]) => `<li class="mk-${lv}">${esc(t)}</li>`).join("")}</ul>` : ""; };

// 準備提醒
function leadDays(o) {
  const t = (o.requirements || []).join(" ");
  if (/預算|dummy/i.test(t) || mkRules(o).some(m => ["要推薦信", "要寄實體或送原件", "要自己租場地"].includes(m[1]))) return 21;
  if (/計畫|提案|論述|陳述|自述|說明|作品集|簡歷/.test(t)) return 14;
  return 7;
}
function prepInfo(o) {
  if (!o.deadline || o.status !== "open") return null;
  const left = isOver(o) ? -1 : daysTo(o);
  if (left < 0) return null;
  const lead = Math.max(leadDays(o),o.delivery==="arrival"&&+P().shipDays>0?(+P().shipDays||0)+(+P().printDays||0):0);
  const start = parseDate(calendarDay(o)); start.setDate(start.getDate() - lead);
  return { lead, start, due: left - lead <= 0 };
}
function prepTag(o) {
  const p = prepInfo(o);
  if (!p) return "";
  return `<span class="prep${p.due ? " due" : ""}">${p.due ? "該開始準備了" : `建議 ${fmtD(p.start)} 前開始準備`}</span>`;
}

// 適合度：共用 fit.js
const fit = o => fitScore(o, P(), state.filters.for);
const primary = o => ASIA.includes(o.region);
const isTop = o => !o.isFund && fit(o).level[0] === "hi" && !mustKnow(o).some(m => m[0] === "bad");
const topTag = o => isTop(o) ? `<span class="top-tag" title="${esc(fit(o).why.join("、"))}">優先</span>` : "";
const givesHtml = o => (o.gives || []).length
  ? GIVES.filter(([k]) => o.gives.includes(k)).map(([k, l]) => `<span class="gv gv-${k}">${l}</span>`).join("")
  : `<span class="gv none">${o.selfFunded ? "自費" : ""}</span>`;

// 素材字數
const len = s => [...(s || "")].length;
function limitChecks(o) {
  const m = P().materials, out = [];
  for (const r of o.requirements || []) {
    const mm = r.replace(/,/g, "").match(/(\d+)\s*字元/);
    if (!mm || /機構/.test(r)) continue;
    const limit = +mm[1];
    let kind = null;
    if (/簡介/.test(r)) kind = ["bioEn", "英文簡介"];
    else if (/說明|論述|陳述|提案|自述/.test(r)) kind = ["statementEn", "英文自述"];
    if (!kind || !m[kind[0]]) continue;
    const n = len(m[kind[0]]);
    out.push(`<li class="${n > limit ? "over" : "ok"}">你的${kind[1]} ${fmtNum(n)} 字元，${n > limit ? `超過上限 ${fmtNum(limit)}，要刪 ${fmtNum(n - limit)} 字元` : `符合上限 ${fmtNum(limit)}`}</li>`);
  }
  return out.length ? `<ul class="limits">${out.join("")}</ul>` : "";
}

function matches(o, { ignoreHidden = false, f = state.filters } = {}) {
  if (!ignoreHidden && isHidden(o)) return false;
  if (f.type !== "all" && o.type !== f.type) return false;
  if (f.for !== "all" && !o.for.includes(f.for)) return false;
  if (f.region === "asia" && !ASIA.includes(o.region)) return false;
  if (!["all", "asia"].includes(f.region) && o.region !== f.region) return false;
  if (f.onlyStar && o.prestige < 3) return false;
  if (f.onlyFree && o.fee !== "free") return false;
  if (f.onlyDirect && ((o.twEligible || "yes") !== "yes" || self.studentCheck(o,P()) || ageRule(o)?.[0]==="bad")) return false;
  if (f.hideSelf && o.selfFunded) return false;
  if (f.onlyPicter && o.source !== "picter") return false;
  if (f.hideAny && o.anyMedium) return false;
  if (f.onlyTop && !isTop(o)) return false;
  if (state.q) {
    const hay = [o.title, o.org, countryOf(o)[1], o.place, o.offers, o.eligibility, o.twNote, TYPE[o.type], ...(o.requirements || [])]
      .join(" ").toLowerCase();
    if (!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

function calLink(o) {
  const range=calendarRange(o);
  const p = new URLSearchParams({
    action: "TEMPLATE", text: `截止：${o.title}`, dates: `${range.start}/${range.end}`,
    details: [dueText(o, true), o.offers, o.url].filter(Boolean).join("\n")
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

// ───── 補助搭配 ─────
const blocked = f => fundElig(f, P()).some(e => e[0] === "bad");
function pairOk(f, o) {
  const p = f.pairs;
  if (!p || o.isFund || !p.types.includes(o.type)) return false;
  if (!o.for.some(x => p.for.includes(x))) return false;
  if (p.where === "abroad" && (o.country === "TW" || o.country === "WW")) return false;
  if (p.where === "eu-other") {
    const home = P().residence === "nl" ? "NL" : null;
    if (!CE.includes(o.country) || o.country === home) return false;
  }
  return !blocked(f);
}
const pairedFunds = o => funds.filter(f => !isHidden(f) && pairOk(f, o));
const pairedOpps = f => data.filter(o => (isLive(o) || (o.status === "estimated" && !isLapsed(o))) && !isHidden(o) && pairOk(f, o));
function nextLabel(f) {
  if (f.status === "rolling") return "隨時可申請";
  if (!f.deadline) return "日期未定";
  return f.status === "estimated" ? `約 ${fmtShort(f.deadline)}` : `${fmtShort(f.deadline)} 截止`;
}
function pairsLine(o) {
  if (o.isFund || !(isLive(o) || (o.status === "estimated" && !isLapsed(o)))) return "";
  const fs = pairedFunds(o);
  if (!fs.length) return "";
  return `<details class="more"><summary>可搭配的補助 ${fs.length} 項</summary><div class="pairs">${fs.map(f =>
    { const later = fundElig(f, P()).some(e => e[0] === "later");
      return `<button class="pf${later ? " later" : ""}" data-open="${f.id}" title="${esc(f.amount)}${later ? "（在學期間不能申請）" : ""}">${countryOf(f)[0]} ${esc(f.title)}<small>${later ? "畢業後・" : ""}${nextLabel(f)}</small></button>`; }).join("")}</div></details>`;
}

// ───── 共用小元件 ─────
function daysInfo(o) {
  if (!o.deadline) return { cls: "est", num: "?", unit: "", date: "日期待查" };
  const d = daysTo(o), over = isOver(o);
  if (isLapsed(o)) return { cls: "est", num: "未公告", unit: "", date: `推估 ${fmtShort(o.deadline)}，已過` };
  if (o.status === "estimated") return { cls: "est", num: `約${Math.max(d, 0)}`, unit: "天", date: `約 ${fmtFull(o.deadline)}` };
  const t = dueInstant(o);
  const date = t ? fmtD(t) : fmtDate(o.deadline);
  if (t && !over) {
    const hrs = Math.floor((t - Date.now()) / 3600000);
    if (hrs >= 0 && hrs < 48) return { cls: "urgent", num: hrs || "不到1", unit: "小時", date };
  }
  if (over && d >= 0) return { cls: "", num: "已截止", unit: "", date };
  if (d === 0) return { cls: "urgent", num: "今天", unit: "", date };
  const cls = d < 0 ? "" : d <= 7 ? "urgent" : d <= 30 ? "soon" : "";
  return { cls, num: d < 0 ? `過${-d}` : d, unit: "天", date };
}
function stub(o, di) {
  const [flag, name] = countryOf(o);
  return `<div class="stub r-${o.region}" title="${esc(o.place)}">
      <div class="dest"><span class="cf">${flag}</span><span class="cn">${esc(name)}</span></div>
      <div class="cd ${di.cls}"><b>${di.num}</b><small>${di.unit}</small></div>
      <div class="dd">${di.date}</div>
    </div>`;
}
function feeText(o) {
  const parts = [];
  if (o.fee === "free") parts.push(esc(o.feeNote || "免報名費"));
  else if (o.fee === "paid") {
    const t = feeTWD(o);
    parts.push(t != null ? `報名費約 NT$${fmtNum(t)}${o.feeCurrency === "TWD" ? "" : `（${CUR[o.feeCurrency] || o.feeCurrency}${fmtNum(o.feeAmount)}）`}` : "要付報名費");
    if (o.feeNote) parts.push(esc(o.feeNote));
  } else parts.push(esc(o.feeNote || "簡章沒寫，見官網"));
  if (o.selfFunded) {
    const twd = FX[o.costCurrency] ? Math.round(o.costAmount * FX[o.costCurrency]) : null;
    parts.push(`自費駐村${twd != null ? `，每月約 NT$${fmtNum(twd)} 起` : ""}${o.costNote ? `（${esc(o.costNote)}）` : ""}`);
  }
  return parts.join("；");
}
function badges(o) {
  return `${o.prestige >= 3 ? `<span class="badge-star">★</span>` : ""}${isNew(o) ? `<span class="badge-new">新</span>` : ""}${isChanged(o) ? `<span class="badge-chg" title="${esc(o.changeNote)}">${esc(o.changeNote)}</span>` : ""}`;
}
function shareBox(o) {
  return state.share ? `<label class="sbox" title="選取分享"><input type="checkbox" data-sharesel="${o.id}"${state.shareSel.has(o.id) ? " checked" : ""}></label>` : "";
}
function trackBtn(o, small = false) {
  const tr = P().tracked[o.id];
  if (small) return `<button class="tb${tr ? " on" : ""}" data-track="${o.id}" title="${tr ? "取消追蹤" : "追蹤"}">${tr ? "✓" : "＋"}</button>`;
  return `<button class="track-btn${tr ? " on" : ""}" data-track="${o.id}">${tr ? "✓ 追蹤中" : "＋ 追蹤"}</button>`;
}

// 清單列：什麼時候、哪一國、是什麼、會得到什麼、要多少錢
function row(o, opts = {}) {
  const di = daysInfo(o);
  const est = o.status === "estimated";
  const [flag, cname] = countryOf(o);
  const catches = mustKnow(o).filter(m => ["bad", "warn", "ask"].includes(m[0]) && !/^要付費|^要付報名費|^自費駐村|撞期$/.test(m[1])).map(m => m[1].replace("・", "，"));
  const when = est && o.deadline
    ? isLapsed(o) ? `<span class="r-when est"><b>未公告</b><small>推估 ${fmtMD(o.deadline)} 已過</small></span>` : `<span class="r-when est"><b>${+o.deadline.slice(5, 7)} 月</b><small>約 ${fmtMD(o.deadline)} 截止</small></span>`
    : `<span class="r-when ${di.cls}"><b>${di.num}<i>${di.unit}</i></b><small>${di.date}</small></span>`;
  return `
  <div class="ri ${primary(o) ? "prim" : "sec"}${est ? " est" : ""}${opts.past ? " past" : ""}" data-sel="${o.id}" tabindex="0">
    ${shareBox(o)}
    ${when}
    <span class="r-ctry r-${o.region}"><span class="cf">${flag}</span><span class="cn">${esc(cname)}</span></span>
    <span class="r-main">
      <span class="r-title">${esc(o.title)}</span>${badges(o)}
      <span class="r-sub">${topTag(o)}${est && state.view !== "list" ? `<span>還沒公告</span>` : est && !isLapsed(o) && state.sort === "date" && !o.opensEst ? `<span title="沒有往年開始收件的紀錄，用截止前兩個月估">開放月份是估的</span>` : ""}<span>${TYPE[o.type] || o.type}</span><span class="r-place">${esc(o.place)}</span>${catches.length ? `<span class="r-mk" title="${esc(catches.join("、"))}">${esc(catches.slice(0, 2).join("、"))}${catches.length > 2 ? ` 等 ${catches.length} 項` : ""}</span>` : ""}</span>
    </span>
    <span class="r-gives">${givesHtml(o)}</span>
    <span class="r-fee">${feeShort(o)}</span>
    ${trackBtn(o, true)}
  </div>`;
}

// 右欄與彈窗的詳細資料：由上到下是決定要不要投時會問的順序
function pane(o) {
  const di = daysInfo(o), [flag, cname] = countryOf(o), p = prepInfo(o), due = dueText(o), via = viaOf(o), f = fit(o);
  const mk = mustKnow(o).filter(m => m[1] !== "超過 30 天沒核對");
  const order = { bad: 0, warn: 1, ask: 1, info: 2, fine: 3 };
  mk.sort((a, b) => order[a[0]] - order[b[0]]);
  const reqs = (o.requirements || []).length
    ? `<ul class="pn-list">${o.requirements.map(r => `<li>${esc(r)}</li>`).join("")}</ul>`
    : `<p class="req-missing">${esc(o.reqNote || "見官網簡章")}</p>`;
  const fs = isPast(o) || isLapsed(o) ? [] : pairedFunds(o);
  const sec = (t, h, cls = "") => h ? `<section class="pn-sec ${cls}"><h4>${t}</h4><div>${h}</div></section>` : "";
  const result = P().tracked[o.id]?.result ? RESULT.find(r => r[0] === P().tracked[o.id].result)?.[1] : "";
  return `
  <article class="pn" data-pane="${o.id}">
    <header class="pn-top r-${o.region}">
      <span class="cf">${flag}</span>
      <span class="pn-ctry"><b>${esc(cname)}</b><small>${esc(o.place)}</small></span>
      <span class="pn-cd ${di.cls}"><b>${di.num}</b>${di.unit ? `<i>${di.unit}</i>` : ""}<small>${di.date}</small></span>
    </header>
    <div class="pn-body">
      <h3 class="pn-title"><a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.title)}</a></h3>
      <p class="pn-org">${esc(o.org)}</p>
      <div class="kinds">
        <span class="type">${TYPE[o.type] || o.type}</span>
        ${o.for.map(x => `<span class="tag for-${x}">${FOR[x]}</span>`).join("")}
        ${o.anyMedium ? `<span class="tag any" title="徵件不限媒材，攝影可以投，但不是攝影專門的徵件">不限媒材</span>` : ""}
        ${o.prestige >= 3 ? `<span class="badge-star">★ 國際知名</span>` : ""}
        ${isNew(o) ? `<span class="badge-new">新</span>` : ""}
        ${isChanged(o) ? `<span class="badge-chg">${esc(o.changeNote)}</span>` : ""}
        ${result ? `<span class="tag mine">紀錄：${result}</span>` : ""}
      </div>
      ${isTop(o) ? `<p class="pn-why"><span class="top-tag">優先</span>${esc(f.why.join("、"))}</p>` : ""}
      <div class="pn-act">
        <a class="btn" href="${esc(o.url)}" target="_blank" rel="noopener">官方頁面</a>
        ${trackBtn(o)}
        ${o.source === "picter" ? `<a class="btn ghost" href="${picterOf[o.id] ? picterUrl(picterOf[o.id].id) : "https://submit.picter.com/"}" target="_blank" rel="noopener">在 Picter 投件</a>` : ""}
        <details class="lmore"><summary aria-label="更多動作">更多</summary><div class="lpop">
          <button class="link" data-copyone="${o.id}">複製給別人</button>
          ${safeHttpUrl(o.briefUrl)?`<a class="link" href="${esc(o.briefUrl)}" target="_blank" rel="noopener">簡章</a>`:""}
          ${isLive(o) ? `<a class="link" href="${calLink(o)}" target="_blank" rel="noopener">加到 Google 日曆</a>` : ""}
          <button class="link" data-hide="${o.id}">${isHidden(o) ? "取消隱藏" : "不感興趣，隱藏"}</button>
        </div></details>
      </div>
      ${o.estNote ? `<p class="pn-est">${isLapsed(o) ? "推估的日期過了，還沒看到公告，可能延後或停辦，先看官網。" : "還沒公告。"}${esc(o.estNote)}</p>` : ""}
      ${sec("得到什麼", `${(o.gives || []).length ? `<div class="pn-gives">${givesHtml(o)}</div>` : ""}<p>${esc(o.offers)}</p>`)}
      ${sec("要注意", mk.length ? `<ul class="mk">${mk.map(([lv, t]) => `<li class="mk-${lv}">${esc(t)}</li>`).join("")}</ul>` : "")}
      ${sec("資格", `<p>${esc(o.eligibility)}</p>${o.twNote ? `<p class="twnote">${esc(o.twNote)}</p>` : ""}`)}
      ${sec("要交", reqs + limitChecks(o))}
      ${sec("費用", `<p>${feeText(o)}</p>`)}
      ${sec("時間", `<ul class="pn-time">
        ${o.deadline ? `<li><span>截止</span>${due || (o.status === "estimated" ? `約 ${fmtFull(o.deadline)}` : `${fmtDate(o.deadline)}，官網沒寫幾點`)}</li>` : ""}
        ${p ? `<li${p.due ? ` class="now"` : ""}><span>準備</span>${p.due ? "依要交的資料估計，現在就該開始" : `建議 ${fmtD(p.start)} 前開始`}</li>` : ""}
        ${o.results ? `<li><span>公布</span>${ym(o.results)}</li>` : ""}
        ${o.periodFrom ? `<li><span>活動</span>${esc(periodText(o).replace(/^活動 /, ""))}</li>` : ""}
      </ul>`)}
      ${sec("補助", fs.length ? `<p class="hint">錄取後可以拿去申請經費</p><ul class="pn-funds">${fs.map(x => {
        const later = fundElig(x, P()).some(e => e[0] === "later");
        return `<li${later ? ` class="later"` : ""}><button data-open="${x.id}">${countryOf(x)[0]} ${esc(x.title)}</button><small>${later ? "畢業後，" : ""}${nextLabel(x)}</small></li>`;
      }).join("")}</ul>` : "")}
      <p class="pn-foot">${[o.added ? `加入 ${fmtMD(o.added)}` : "", via ? `從${esc(srcShort(via))}找到` : "", o.checked ? (isStale(o) ? `<b class="chk old">上次核對 ${fmtMD(o.checked)}，投件前先看官網</b>` : `核對 ${fmtMD(o.checked)}`) : ""].filter(Boolean).map(x => `<span>${x}</span>`).join("")}</p>
    </div>
  </article>`;
}

// 詳細卡（車票：左邊票根是目的地與倒數，右邊是內容）
function card(o, opts = {}) {
  const tr = P().tracked[o.id];
  const di = daysInfo(o);
  const reqs = (o.requirements || []).length
    ? `<ul>${o.requirements.map(r => `<li>${esc(r)}</li>`).join("")}</ul>`
    : `<p class="req-missing">${esc(o.reqNote || "見官網簡章")}</p>`;
  const result = tr?.result ? RESULT.find(r => r[0] === tr.result)?.[1] : "";
  const due = dueText(o);
  const open = opts.open;
  const p = prepInfo(o);
  return `
  <article class="item ${primary(o) ? "prim" : "sec"}${o.prestige >= 3 ? " star" : ""}${opts.past ? " past" : ""}${o.status === "estimated" ? " estc" : ""}${state.selected === o.id && !open ? " sel" : ""}" data-card="${o.id}">
    ${stub(o, di)}
    <div class="body">
      <div class="head">
        ${open ? "" : shareBox(o)}
        <a class="title" href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.title)}</a>
        ${o.prestige >= 3 ? `<span class="badge-star">★ 國際知名</span>` : ""}
        ${isNew(o) ? `<span class="badge-new">新</span>` : ""}
        ${isChanged(o) ? `<span class="badge-chg">${esc(o.changeNote)}</span>` : ""}
        <span class="spacer"></span>
        ${trackBtn(o)}
      </div>
      <div class="meta"><span>${esc(o.org)}</span><span>${esc(o.place)}</span></div>
      <div class="kinds">
        <span class="type">${TYPE[o.type] || o.type}</span>
        ${o.for.map(x => `<span class="tag for-${x}">${FOR[x]}</span>`).join("")}
        ${o.anyMedium ? `<span class="tag any" title="徵件不限媒材，攝影可以投，但不是攝影專門的徵件">不限媒材</span>` : ""}
        ${topTag(o)}
        ${result ? `<span class="tag mine">紀錄：${result}</span>` : ""}
        ${o.added ? `<span class="chk" title="這筆加入資料的日期">加入 ${fmtMD(o.added)}</span>` : ""}
        ${viaOf(o) ? `<span class="chk" title="從哪個管道找到的；資料已回主辦方官網核對">經由 ${esc(srcShort(viaOf(o)))}</span>` : ""}
        ${o.checked ? (isStale(o) ? `<span class="chk old" title="超過 30 天沒到官網核對，申請前請再確認">待重新核對（上次 ${fmtMD(o.checked)}）</span>` : `<span class="chk" title="最後一次到官網核對這筆資料的日期">核對 ${fmtMD(o.checked)}</span>`) : ""}
      </div>
      ${due || p ? `<div class="due">${due ? `截止 ${due}` : ""}${p ? `<span class="prep${p.due ? " due" : ""}">${p.due ? "該開始準備了" : `${fmtD(p.start)} 前開始準備`}</span>` : ""}</div>` : ""}
      ${o.periodFrom || o.results ? `<div class="when-line">${o.periodFrom ? `<span>${esc(periodText(o))}</span>` : ""}${o.results ? `<span>公布 ${ym(o.results)}</span>` : ""}</div>` : ""}
      ${o.estNote ? `<div class="estnote">${esc(o.estNote)}</div>` : ""}
      <p class="offers">${esc(o.offers)}</p>
      ${mkHtml(o)}
      <details class="more"${(opts.expand ?? open) ? " open" : ""}>
        <summary>資格、要交的資料、費用</summary>
        <dl class="facts">
          <dt>資格</dt><dd>${esc(o.eligibility)}${o.twNote ? `<div class="twnote">${esc(o.twNote)}</div>` : ""}</dd>
          <dt>要交</dt><dd class="req">${reqs}${limitChecks(o)}</dd>
          <dt>費用</dt><dd>${feeText(o)}</dd>
          ${p ? `<dt>準備</dt><dd>依要交的資料估計提前 ${p.lead} 天開始（${fmtD(p.start)}）</dd>` : ""}
        </dl>
      </details>
      ${pairsLine(o)}
      <div class="links">
        <details class="lmore"><summary aria-label="更多動作">更多</summary><div class="lpop">
          <button class="link" data-copyone="${o.id}">複製給別人</button>
          ${safeHttpUrl(o.briefUrl)?`<a class="link" href="${esc(o.briefUrl)}" target="_blank" rel="noopener">簡章</a>`:""}
          ${isLive(o) ? `<a class="link" href="${calLink(o)}" target="_blank" rel="noopener">加到 Google 日曆</a>` : ""}
          <button class="link" data-hide="${o.id}">${isHidden(o) ? "取消隱藏" : "不感興趣，隱藏"}</button>
        </div></details>
        ${o.source === "picter" ? `<a class="link pic" href="${picterOf[o.id] ? picterUrl(picterOf[o.id].id) : "https://submit.picter.com/"}" target="_blank" rel="noopener">在 Picter 投件</a>` : ""}
        <a class="link go" href="${esc(o.url)}" target="_blank" rel="noopener">官方頁面</a>
      </div>
    </div>
  </article>`;
}

// ───── 補助 ─────
function fundWhen(f) {
  if (f.status === "rolling") return { cls: "roll", num: "隨時", unit: "", date: "可申請" };
  return daysInfo(f);
}
function amountTWD(f) {
  if (f.amountMax == null || !FX[f.amountCurrency]) return null;
  return Math.round(f.amountMax * FX[f.amountCurrency]);
}
function fundEligTags(f) {
  const tags = fundElig(f, P()).map(([c, l]) => `<span class="elig-tag e-${c}" title="${esc(f.twNote || "")}">${l}</span>`);
  if ((f.twEligible || "yes") === "yes") tags.unshift(`<span class="elig-tag e-ok">🇹🇼 台灣籍可申請</span>`);
  return tags.join("");
}
function fundWindow(f) {
  if (f.status === "rolling") return `隨時可申請${f.lead ? ` · ${esc(f.lead)}` : ""}${f.processing ? ` · 審查${esc(f.processing)}` : ""}`;
  if (!f.deadline) return "";
  const parts = [];
  if (f.opens && f.opens > iso(startOfToday())) parts.push(`${fmtDate(f.opens)} 開始收件`);
  parts.push(`截止 ${dueText(f) || fmtDate(f.deadline)}`);
  if (f.starts) parts.push(`計畫最早 ${fmtFull(f.starts)} 開始`);
  return parts.join(" · ");
}
function roundsHtml(f) {
  if (!f.rounds) return "";
  const today = iso(startOfToday());
  const up = f.rounds.filter(r => r.deadline >= today);
  if (up.length < 2) return "";
  return `<div class="rounds"><span class="rl">接下來各期截止</span>${up.map(r => `<span class="rd${r.est ? " est" : ""}">${fmtShort(r.deadline)}${r.est ? " 推估" : ""}</span>`).join("")}</div>`;
}
function fundPane(f) {
  const di = fundWhen(f), [flag, cname] = countryOf(f), twd = amountTWD(f), p = prepInfo(f);
  const pairs = f.pairs ? pairedOpps(f).sort((a, b) => isLive(b) - isLive(a) || (a.deadline || "9999").localeCompare(b.deadline || "9999")) : [];
  const sec = (t, h) => h ? `<section class="pn-sec"><h4>${t}</h4><div>${h}</div></section>` : "";
  const mk = mustKnow(f).filter(m => m[1] !== "超過 30 天沒核對");
  return `
  <article class="pn fund" data-pane="${f.id}">
    <header class="pn-top r-${f.region}">
      <span class="cf">${flag}</span>
      <span class="pn-ctry"><b>${esc(cname)}</b><small>${esc(f.org)}</small></span>
      <span class="pn-cd ${di.cls}"><b>${di.num}</b>${di.unit ? `<i>${di.unit}</i>` : ""}<small>${di.date}</small></span>
    </header>
    <div class="pn-body">
      <h3 class="pn-title"><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.title)}</a></h3>
      <div class="kinds">
        ${fundEligTags(f)}
        ${f.uses.map(u => `<span class="tag use">${USES[u] || u}</span>`).join("")}
        ${f.anyMedium ? `<span class="tag any">不限媒材</span>` : ""}
        ${f.prestige >= 3 ? `<span class="badge-star">★ 主要補助</span>` : ""}
        ${isNew(f) ? `<span class="badge-new">新</span>` : ""}
        ${isChanged(f) ? `<span class="badge-chg">${esc(f.changeNote)}</span>` : ""}
      </div>
      <div class="pn-act">
        <a class="btn" href="${esc(f.url)}" target="_blank" rel="noopener">官方頁面</a>
        ${trackBtn(f)}
        <details class="lmore"><summary aria-label="更多動作">更多</summary><div class="lpop">
          <button class="link" data-copyone="${f.id}">複製給別人</button>
          ${isLive(f) ? `<a class="link" href="${calLink(f)}" target="_blank" rel="noopener">加到 Google 日曆</a>` : ""}
          <button class="link" data-hide="${f.id}">${isHidden(f) ? "取消隱藏" : "不感興趣，隱藏"}</button>
        </div></details>
      </div>
      ${f.estNote && f.status === "estimated" ? `<p class="pn-est">還沒公告。${esc(f.estNote)}</p>` : ""}
      ${sec("金額", `<p><b>${esc(f.amount)}</b></p>${twd && f.amountCurrency !== "TWD" ? `<p>上限約 NT$${fmtNum(twd)}</p>` : ""}<p>${esc(f.offers)}</p>`)}
      ${sec("要注意", mk.length ? `<ul class="mk">${mk.map(([lv, t]) => `<li class="mk-${lv}">${esc(t)}</li>`).join("")}</ul>` : "")}
      ${sec("時間", `<p>${fundWindow(f)}</p>${f.roundNote ? `<p>${esc(f.roundNote)}</p>` : ""}${roundsHtml(f)}${p ? `<p>${p.due ? "依要交的資料估計，現在就該開始準備" : `建議 ${fmtD(p.start)} 前開始準備`}</p>` : ""}`)}
      ${sec("資格", `<p>${esc(f.eligibility)}</p>${f.twNote ? `<p class="twnote">${esc(f.twNote)}</p>` : ""}`)}
      ${sec("要交", (f.requirements || []).length ? `<ul class="pn-list">${f.requirements.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : `<p class="req-missing">${esc(f.reqNote || "見官網")}</p>`)}
      ${sec("可以搭配", pairs.length ? `<ul class="pn-funds">${pairs.slice(0, 8).map(o => `<li><button data-open="${o.id}">${countryOf(o)[0]} ${esc(o.title)}</button><small>${o.status === "estimated" ? "還沒公告" : `${fmtShort(o.deadline)} 截止`}</small></li>`).join("")}</ul>${pairs.length > 8 ? `<p class="hint">還有 ${pairs.length - 8} 筆</p>` : ""}` : "")}
      <p class="pn-foot">${f.checked ? `<span>核對 ${fmtMD(f.checked)}</span>` : ""}</p>
    </div>
  </article>`;
}
function fundRow(f) {
  const di = fundWhen(f);
  const [flag, cname] = countryOf(f);
  const el = fundElig(f, P()).filter(e => e[0] !== "fine").map(e => e[1]);
  return `
  <div class="ri fundrow${f.status === "estimated" ? " est" : ""}${state.view === "fund" && state.selFund === f.id ? " sel" : ""}" data-sel="${f.id}" tabindex="0">
    <span class="r-when ${di.cls}"><b>${di.num}<i>${di.unit}</i></b><small>${di.date}</small></span>
    <span class="r-ctry r-${f.region}"><span class="cf">${flag}</span><span class="cn">${esc(cname)}</span></span>
    <span class="r-main"><span class="r-title">${esc(f.title)}</span>${badges(f)}<span class="r-sub"><span>補助</span><span class="r-place">${esc(f.amount)}</span>${el.length ? `<span class="r-mk">${esc(el.join("、").replace("・", "，"))}</span>` : ""}</span></span>
    ${trackBtn(f, true)}
  </div>`;
}
const drawRow = o => o.isFund ? fundRow(o) : row(o);
const modeOk = o => { const m = state.filters.for; return m === "all" || o.for.includes(m); };
const canNow = f => !fundElig(f, P()).some(e => e[0] === "bad" || e[0] === "later");
function fundList() {
  const ff = state.fundF;
  return funds.filter(f => !isHidden(f) && modeOk(f))
    .filter(f => ff.src === "all" || f.country === ff.src)
    .filter(f => ff.use === "all" || f.uses.includes(ff.use))
    .filter(f => !ff.mine || canNow(f));
}
function renderFund() {
  const ff = state.fundF;
  const list = fundList();
  const open = list.filter(isLive).sort((a, b) => a.deadline.localeCompare(b.deadline));
  const roll = list.filter(f => f.status === "rolling");
  const past = list.filter(isPast);
  const est = list.filter(f => f.status === "estimated").sort((a, b) => !!isLapsed(a) - !!isLapsed(b) || (a.deadline || "9999").localeCompare(b.deadline || "9999"));
  const sec = (t, arr, hint) => arr.length
    ? `<h2 class="grp">${t}<span class="n">${arr.length}</span></h2>${hint ? `<p class="hint">${hint}</p>` : ""}<div class="rows">${arr.map(fundRow).join("")}</div>` : "";
  const ordered = [...open, ...roll, ...est, ...past];
  if (!ordered.some(f => f.id === state.selFund)) state.selFund = ordered[0]?.id || null;
  const body = sec("收件中", open) + sec("隨時可申請", roll) + sec("還沒公告", est, "日期依上一期推估。") +
    (past.length ? `<details class="expired"><summary>已截止（${past.length}）</summary><div class="rows">${past.map(fundRow).join("")}</div></details>` : "");
  document.getElementById("viewFund").innerHTML = `
    <div class="fundbar">
      <div class="seg" role="group" aria-label="出資來源">${SRC.map(([v, l]) => `<button data-fsrc="${v}" class="${ff.src === v ? "on" : ""}">${l}</button>`).join("")}</div>
      <select id="fundUse" aria-label="用途"><option value="all">全部用途</option>${Object.entries(USES).map(([v, l]) => `<option value="${v}"${ff.use === v ? " selected" : ""}>${l}</option>`).join("")}</select>
      <label class="toggle"><input type="checkbox" id="fundMine"${ff.mine ? " checked" : ""}> 只看我現在就能申請的</label>
    </div>
    ${body ? `<div class="split"><div class="lcol">${body}</div><aside class="rcol">${fundPane(byId[state.selFund])}</aside></div>` : `<div class="empty"><p>沒有符合條件的補助。</p><button class="btn ghost" type="button" data-clear="fund">清除補助篩選</button></div>`}`;
}

// ───── 這週要知道 ─────
const nl = o => `<button class="nl" data-open="${o.id}">${esc(o.title)}</button>`;
function weekNotes() {
  const out = [];
  const me = P();
  const prep = Object.entries(me.tracked).map(([id, t]) => [byId[id], t])
    .filter(([o, t]) => o && !["submitted", "done"].includes(t.status) && prepInfo(o)?.due);
  if (prep.length) out.push(["track", `<b>該開始準備</b>${prep.slice(0, 2).map(([o]) => nl(o)).join("、")}${prep.length > 2 ? ` 等 ${prep.length} 件` : ""}`]);
  const letters = data.filter(o => isLive(o) && !isHidden(o) && daysTo(o) <= 30 && mustKnow(o).some(m => m[1] === "要推薦信"))
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
  if (letters.length) out.push(["warn", `<b>要推薦信</b>${nl(letters[0])} ${fmtMD(letters[0].deadline)} 截止，現在就聯絡推薦人${letters.length > 1 ? `（另有 ${letters.length - 1} 件）` : ""}`]);
  const tf = funds.filter(f => isLive(f) && f.country === "TW" && !isHidden(f) && daysTo(f) <= 45).sort((a, b) => a.deadline.localeCompare(b.deadline));
  if (tf.length) out.push(["fund", `<b>補助收件中</b>${nl(tf[0])} ${fmtMD(tf[0].deadline)} 截止${tf.length > 1 ? `，接著還有 ${tf.length - 1} 項` : ""}`]);
  const miss = [me.residence !== "tw" && !me.moveMonth ? "預計回台月份" : "", !me.birthYear ? "出生年" : ""].filter(Boolean);
  if (miss.length) {
    const ages = data.filter(o => (isLive(o) || o.status === "estimated") && !isHidden(o) && ageRule(o)).length;
    out.push(["info", `<b>先填${miss.join("和")}</b>${!me.birthYear && ages ? `有 ${ages} 件限制年齡，` : ""}填了會直接標出哪些你不能投 <button class="nl" data-goview="me">去設定</button>`]);
  }
  if (["nl", "eu"].includes(me.residence)) {
    if (me.moveMonth) {
      const left = [...data, ...funds].filter(o => (o.twEligible === "eu" || (o.twEligible === "nl" && me.residence === "nl")) && !isHidden(o) && (isLive(o) || o.status === "rolling") && !afterMove(o, me))
        .sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));
      if (left.length) out.push(["info", `<b>回台前還能申請</b>${me.residence === "nl" ? "荷蘭與歐洲" : "歐洲"}居住限定 ${left.length} 項，最近的是 ${nl(left[0])}`]);
    }
  }
  const nw = [...data, ...funds].filter(o => isUnseen(o) && !isHidden(o));
  if (nw.length) {
    const asia = nw.filter(primary).length;
    out.unshift(["new", `<b>有 ${nw.length} 件新項目還沒看</b>${asia ? `其中台灣與亞洲 ${asia} 件，` : ""}<button class="nl" data-goview="week">打開「最近新增」</button>`]);
  }
  const stale = self.DATA_UPDATED ? -daysLeft(self.DATA_UPDATED) : 0;
  if (stale > 8) out.unshift(["warn", `<b>資料 ${stale} 天沒更新</b>最後更新是 ${fmtDate(self.DATA_UPDATED)}。每週排程可能沒跑，到 Claude 說「更新徵件雷達」就會補上`]);
  return out;
}
function notesHtml() {
  const notes = weekNotes();
  return notes.length ? `<section class="notes" aria-label="這週要知道"><ul>${notes.slice(0, 5).map(([lv, h]) => `<li class="nt-${lv}">${h}</li>`).join("")}</ul></section>` : "";
}

// ───── 清單 ─────
const ymNow = () => { const t = startOfToday(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}`; };
function listGroups() {
  const past = data.filter(isPast).filter(o => matches(o)).sort((a, b) => b.deadline.localeCompare(a.deadline));
  if (state.phase === "est") {
    const est = data.filter(o => o.status === "estimated" && matches(o));
    if (state.sort === "fit") return { groups: [["依優先度", est.sort((a, b) => !!isLapsed(a) - !!isLapsed(b) || fit(b).s - fit(a).s || (a.deadline || "9999").localeCompare(b.deadline || "9999"))]], past: [] };
    const cur = ymNow(), g = new Map();
    const lapsed = est.filter(isLapsed).sort((a, b) => primary(b) - primary(a) || b.deadline.localeCompare(a.deadline));
    for (const o of est.filter(o => !isLapsed(o))) { const w = watchMonth(o), m = !w ? "9999-99" : w.m <= cur ? cur : w.m; if (!g.has(m)) g.set(m, []); g.get(m).push(o); }
    return {
      groups: [...g.keys()].sort().map(m => [
        m === "9999-99" ? "日期不明" : m === cur ? "可能已經開始收件" : `${m.slice(0, 4)} 年 ${+m.slice(5)} 月開始收件`,
        g.get(m).sort((a, b) => primary(b) - primary(a) || (a.deadline || "9999").localeCompare(b.deadline || "9999")),
        m === cur ? "照往年月份該公告了，投件前先看官網。" : ""]).concat(lapsed.length ? [["推估日期已過，還沒看到公告", lapsed, "可能延後、停辦，或公告還沒被讀到。每週更新確認後會改成新日期。"]] : []), past: []
    };
  }
  const live = data.filter(isLive).filter(o => matches(o));
  if (state.sort === "fit") return { groups: [["依優先度", live.sort((a, b) => fit(b).s - fit(a).s || a.deadline.localeCompare(b.deadline))]], past };
  live.sort((a, b) => a.deadline.localeCompare(b.deadline) || primary(b) - primary(a) || b.prestige - a.prestige);
  return {
    groups: [
      ["7 天內截止", live.filter(o => daysTo(o) <= 7)],
      ["30 天內截止", live.filter(o => { const d = daysTo(o); return d > 7 && d <= 30; })],
      ["之後", live.filter(o => daysTo(o) > 30)]
    ], past
  };
}

function renderList() {
  const lg = listGroups(), past = lg.past;
  const isBad = o => mustKnow(o).some(m => m[0] === "bad");
  const badItems = [];
  const groups = lg.groups.map(([n, items, h]) => {
    const keep = [];
    for (const o of items) (isBad(o) ? badItems : keep).push(o);
    return [n, keep, h];
  }).filter(g => g[1].length);
  const full = state.density === "full";
  const sec = gs => gs.map(([name, items, hint]) =>
    `<h2 class="grp">${name}<span class="n">${items.length}</span></h2>${hint ? `<p class="hint">${hint}</p>` : ""}
     <div class="${full ? "cards" : "rows"}">${items.map(o => full ? card(o, { open: true, expand: false }) : row(o)).join("")}</div>`).join("");
  const count = gs => gs.reduce((a, g) => a + g[1].length, 0);
  // 收件中才分台灣亞洲與其他；還沒開放的照月份排，同月份台灣亞洲在前
  const tiered = P().asiaFirst !== false && state.filters.region === "all" && state.phase === "open" && state.sort === "date";
  let html, first;
  if (tiered) {
    const split = fn => groups.map(([n, items, h]) => [n, items.filter(fn), h]).filter(g => g[1].length);
    const g1 = split(primary), g2 = split(o => !primary(o));
    first = (g1[0] || g2[0])?.[1][0];
    html = `<div class="tier"><h2 class="tier-h">台灣・亞洲<span class="n">${count(g1)}</span></h2>${sec(g1) || `<p class="empty">台灣與亞洲目前沒有符合條件的項目。</p>`}</div>` +
      (g2.length ? `<div class="tier tier2"><h2 class="tier-h">歐洲與全球<span class="n">${count(g2)}</span></h2>${sec(g2)}</div>` : "");
  } else {
    first = groups[0]?.[1][0];
    html = sec(groups);
  }
  if (!groups.length) html = emptyHtml();
  if (badItems.length) html += `<details class="expired"><summary>條件不符（${badItems.length}）</summary><p class="hint">年齡、居住地或回台時間不符合的項目。</p><div class="rows">${badItems.map(o => row(o)).join("")}</div></details>`;
  if (past.length) html += `<details class="expired"><summary>已截止（${past.length}）</summary><div class="rows">${past.map(o => row(o, { past: true })).join("")}</div></details>`;
  const hiddenN = P().hidden.length;
  if (hiddenN) html += `<p class="hint hidden-note">已隱藏 ${hiddenN} 筆，可到「設定」找回。</p>`;
  const notes = state.phase === "open" ? notesHtml() : "";

  if (full) { document.getElementById("viewList").innerHTML = notes + `<div class="fulllist">${html}</div>`; return; }
  const shown = new Set([...groups.flatMap(g => g[1]), ...badItems, ...past].map(o => o.id));
  if (!shown.has(state.selected)) state.selected = first ? first.id : null;
  document.getElementById("viewList").innerHTML = notes +
    `<div class="split"><div class="lcol">${html}</div><aside class="rcol">${paneHtml(state.selected)}</aside></div>`;
  document.querySelector(`#viewList .lcol [data-sel="${state.selected}"]`)?.classList.add("sel");
}
const filtered = () => !!state.q || Object.entries(BLANK_FILTERS).some(([k, v]) => k !== "for" && state.filters[k] !== v);
function emptyHtml() {
  const other = state.phase === "est" ? "open" : "est", n = data.filter(o => (other === "est" ? o.status === "estimated" : isLive(o)) && matches(o)).length;
  return `<div class="empty"><p>${state.phase === "est" ? "「還沒開放」" : "「收件中」"}沒有符合的項目${state.q ? `，搜尋的是「${esc(state.q)}」` : ""}。</p>
    ${n ? `<button class="btn ghost" type="button" data-phase="${other}">${other === "est" ? "還沒開放" : "收件中"}有 ${n} 件，去看</button>` : ""}
    ${filtered() ? `<button class="btn ghost" type="button" data-clear="list">清除搜尋與篩選</button>` : ""}</div>`;
}
function paneHtml(id) {
  const o = byId[id];
  if (!o) return `<p class="empty">點左邊任一筆，詳細資料會顯示在這裡。</p>`;
  return o.isFund ? fundPane(o) : pane(o);
}
const curPane = () => wide.matches && ["list", "fund"].includes(state.view) ? document.querySelector(state.view === "list" ? "#viewList .rcol" : "#viewFund .rcol") : null;
function select(id) {
  if (state.view === "fund") state.selFund = id; else state.selected = id;
  const inList = state.density === "full" && state.view === "list" && document.querySelector(`.fulllist [data-card="${id}"]`);
  if (inList) {
    inList.scrollIntoView({ block: "start" }); window.scrollBy(0, -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 0) - 50);
    inList.classList.add("flash"); setTimeout(() => inList.classList.remove("flash"), 1600);
    return;
  }
  const side = curPane();
  if (side) {
    side.innerHTML = paneHtml(id); side.scrollTop = 0;
    side.parentElement.querySelectorAll("[data-sel]").forEach(el => el.classList.toggle("sel", el.dataset.sel === id));
  } else openDetail(id);
}
// 上下鍵換下一筆
function step(dir) {
  const side = curPane(); if (!side) return false;
  const rows = [...side.parentElement.querySelectorAll(".lcol [data-sel]")].filter(el => el.offsetParent);
  const i = rows.findIndex(el => el.classList.contains("sel")), next = rows[Math.max(0, Math.min(rows.length - 1, i + dir))];
  if (!next) return false;
  select(next.dataset.sel); next.scrollIntoView({ block: "nearest" });
  const top = next.getBoundingClientRect().top - document.getElementById("bar").offsetHeight - 44; if (top < 0) window.scrollBy(0, top);
  return true;
}

// ───── 月曆 ─────
function renderCal() {
  const t = startOfToday();
  if (!state.cal) state.cal = { y: t.getFullYear(), m: t.getMonth() };
  const { y, m } = state.cal;
  const items = [...data, ...funds].filter(o => o.deadline).filter(o => matches(o));
  const key = (yy, mm) => `${yy}-${String(mm + 1).padStart(2, "0")}`;
  let strip = "";
  for (let i = 0; i < 12; i++) {
    const d = new Date(t.getFullYear(), t.getMonth() + i, 1);
    const k = key(d.getFullYear(), d.getMonth());
    const inMonth = items.filter(o => calendarDay(o).startsWith(k));
    const nOpen = inMonth.filter(o => o.status === "open").length;
    const nEst = inMonth.length - nOpen;
    const on = d.getFullYear() === y && d.getMonth() === m;
    strip += `<button class="mon${on ? " on" : ""}" data-month="${d.getFullYear()},${d.getMonth()}" title="已公告 ${nOpen}、推估 ${nEst}">
      <span class="mn">${d.getMonth() + 1}月</span>
      <span class="mc">${nOpen ? `<b>${nOpen}</b>` : ""}${nEst ? `<i>+${nEst}</i>` : ""}${!inMonth.length ? "·" : ""}</span></button>`;
  }
  const first = new Date(y, m, 1);
  const days = new Date(y, m + 1, 0).getDate();
  const k = key(y, m);
  const monthItems = items.filter(o => calendarDay(o).startsWith(k)).sort((a, b) => calendarDay(a).localeCompare(calendarDay(b)) || b.prestige - a.prestige);
  let cells = "";
  for (let i = 0; i < first.getDay(); i++) cells += `<div class="cell blank"></div>`;
  for (let d = 1; d <= days; d++) {
    const ds = `${k}-${String(d).padStart(2, "0")}`;
    const dd = parseDate(ds);
    const chips = monthItems.filter(o => calendarDay(o) === ds).map(o => {
      const cls = [o.status === "estimated" ? "est" : "", o.prestige >= 3 && !o.isFund ? "star" : "", o.isFund ? "fund" : "", P().tracked[o.id] ? "tracked" : ""].join(" ");
      return `<button class="chip ${cls}" data-open="${o.id}" title="${esc(o.title)}">${countryOf(o)[0]} ${esc(o.title)}</button>`;
    }).join("");
    cells += `<div class="cell${dd.getTime() === t.getTime() ? " today" : ""}${dd < t ? " pastday" : ""}"><span class="dn">${d}</span>${chips}</div>`;
  }
  document.getElementById("viewCal").innerHTML = `
    <div class="strip">${strip}</div>
    <div class="cal-head">
      <button class="nav" data-cal="-1" aria-label="上個月">‹</button>
      <h2 class="cal-title">${y} 年 ${m + 1} 月</h2>
      <button class="nav" data-cal="1" aria-label="下個月">›</button>
      <button class="nav today-btn" data-cal="0">本月</button>
      <span class="legend"><span class="lg open"></span>已公告 <span class="lg star"></span>★ <span class="lg est"></span>推估 <span class="lg fund"></span>補助 <span class="lg tracked"></span>追蹤中</span>
    </div>
    <div class="grid">${[...WEEK].map(w => `<div class="wk">${w}</div>`).join("")}${cells}</div>
    <h2>本月截止<span class="n">${monthItems.length}</span></h2>
    <div class="rows">${monthItems.map(drawRow).join("") || `<p class="empty">這個月沒有符合篩選條件的截止項目。</p>`}</div>
    ${watchHtml()}`;
}
// ───── 開放月份表：推估項目往年什麼時候開始收件 ─────
// opensEst 是依往年紀錄；沒有紀錄的用截止前兩個月估，標「約」
function watchMonth(o) {
  if (o.opensEst) return { m: o.opensEst, sure: true };
  if (!o.deadline) return null;
  const d = parseDate(o.deadline);
  const w = new Date(d.getFullYear(), d.getMonth() - 2, 1);
  return { m: `${w.getFullYear()}-${String(w.getMonth() + 1).padStart(2, "0")}`, sure: false };
}
function watchHtml() {
  const t = startOfToday(), cur = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}`;
  const groups = new Map();
  for (const o of data.filter(o => o.status === "estimated" && !isLapsed(o) && matches(o))) {
    const w = watchMonth(o); if (!w) continue;
    const m = w.m < cur ? cur : w.m;
    if (!groups.has(m)) groups.set(m, []);
    groups.get(m).push({ o, sure: w.sure });
  }
  const end = new Date(t.getFullYear(), t.getMonth() + 11, 1), last = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}`;
  const months = [...groups.keys()].filter(m => m <= last).sort();
  if (!months.length) return "";
  return `<h2>哪個月會開始收件</h2>
    <p class="hint">還沒公告的項目，依往年開放的月份排。每週排程會先查這個月和下個月的官網。標「約」的沒有往年開放紀錄，用截止前兩個月估。</p>
    <div class="watch">${months.map(m => `<div class="w-row${m === cur ? " now" : ""}"><span class="w-m">${m.slice(0, 4) !== String(t.getFullYear()) ? `<small>${m.slice(0, 4)}</small>` : ""}${+m.slice(5)} 月</span><span class="w-items">${groups.get(m).sort((a, b) => a.o.deadline.localeCompare(b.o.deadline)).map(({ o, sure }) =>
      `<button class="chip est" data-open="${o.id}" title="${esc(o.estNote || "")}">${countryOf(o)[0]} ${esc(o.title)}${sure ? "" : "<small>約</small>"}</button>`).join("")}</span></div>`).join("")}</div>`;
}

// ───── 追蹤中 ─────
function renderTrack() {
  const tracked = P().tracked;
  const ids = Object.keys(tracked);
  const el = document.getElementById("viewTrack");
  if (!ids.length) {
    el.innerHTML = `<p class="empty">還沒有追蹤的項目。在清單或月曆按「＋」，就能在這裡管理進度、勾選要準備的資料、記錄結果。</p>`;
    return;
  }
  let html = `
    <div class="trackbar">
      <div class="cost" id="budget">${budgetHtml()}</div>
      <div class="tactions">
        <button data-act="ics">匯出日曆（.ics）</button>
        <button data-act="copytrack">複製全部追蹤</button>
      </div>
    </div>`;
  for (const [st, label] of STATUS) {
    const list = ids.filter(id => (STATUS.some(x => x[0] === tracked[id].status) ? tracked[id].status : "consider") === st)
      .map(id => ({ id, t: tracked[id], o: byId[id] }))
      .sort((a, b) => ((a.o || a.t.snap).deadline || "9999").localeCompare((b.o || b.t.snap).deadline || "9999"));
    if (!list.length) continue;
    html += `<h2 class="grp">${label}<span class="n">${list.length}</span></h2>` + list.map(x => trackCard(x.id, x.t, x.o)).join("");
  }
  el.innerHTML = html;
}
function budget() {
  const tracked = P().tracked;
  let fee = 0, counted = 0, unknown = 0, cost = 0, grant = 0;
  for (const [id, t] of Object.entries(tracked)) {
    const o = byId[id];
    if (o?.isFund) { if (t.grant > 0) grant += t.grant; continue; }
    if (["rejected", "skipped"].includes(t.result)) continue;
    if (t.cost > 0) cost += t.cost;
    if (!o || t.status === "done") continue;
    if (o.fee === "paid") { const v = feeTWD(o); if (v != null) { fee += v; counted++; } else unknown++; }
    else if (o.fee === "unknown") unknown++;
  }
  return { fee, counted, unknown, cost, grant, gap: fee + cost - grant };
}
function budgetHtml() {
  const b = budget();
  return `預估花費 <b>NT$${fmtNum(b.fee + b.cost)}</b>（報名費 ${fmtNum(b.fee)}${b.unknown ? `，另 ${b.unknown} 件費用未知` : ""}；旅費與生活等 ${fmtNum(b.cost)}）
    · 已核定補助 <b class="ok">NT$${fmtNum(b.grant)}</b> · ${b.fee + b.cost === 0 ? `<span class="muted">還沒填花費</span>` : b.gap > 0 ? `還差 <b class="gap">NT$${fmtNum(b.gap)}</b>` : `<b class="ok">補助已足夠</b>`}
    <span class="fxnote">在下面每張卡填「預估自付花費」，補助核定後在補助卡填「已核定補助」。匯率 ${self.FX_DATE || ""}：€1 ≈ NT$${FX.EUR}、$1 ≈ NT$${FX.USD}、¥1 ≈ NT$${FX.JPY}</span>`;
}
function materialsFor(o) {
  const m = P().materials, t = (o.requirements || []).join(" ");
  if (!t) return null;
  const zh = /中文|中英/.test(t) || (o.region === "tw" && !/英文/.test(t));
  const en = /英文|中英|English/i.test(t) || o.region !== "tw";
  const need = [];
  if (/簡介|bio/i.test(t)) { if (en) need.push(["bioEn", "英文簡介"]); if (zh) need.push(["bioZh", "中文簡介"]); }
  if (/自述|陳述|statement|論述/i.test(t)) { if (en) need.push(["statementEn", "英文自述"]); if (zh) need.push(["statementZh", "中文自述"]); }
  if (/簡歷|CV|履歷/i.test(t)) need.push(["cv", "簡歷"]);
  if (/作品集|portfolio|作品圖|圖檔|JPEG|張|作品照片/i.test(t)) need.push(["portfolio", "作品集"]);
  const extra = [];
  if (/計畫|提案|企劃/.test(t)) extra.push("計畫書要另外寫");
  if (mkRules(o).some(m => m[1] === "要推薦信")) extra.push("推薦信要找人");
  if (/預算/.test(t)) extra.push("預算表要另外做");
  if (!need.length && !extra.length) return null;
  return `<div class="mat-need"><span class="ml">素材</span>${need.map(([k, l]) => (m[k] || "").trim()
    ? `<span class="mn ok">${l} 已存</span>` : `<span class="mn miss">${l} 還沒存</span>`).join("")}${extra.map(x => `<span class="mn todo">${x}</span>`).join("")}</div>`;
}
function trackCard(id, t, o) {
  const src = o || { ...t.snap, region: t.snap?.region || "global", requirements: [], for: [] };
  const reqs = (o && o.requirements) || [];
  const done = new Set(t.done || []);
  const n = reqs.filter(r => done.has(r)).length;
  const statusOpts = STATUS.map(([v, l]) => `<option value="${v}"${(t.status || "consider") === v ? " selected" : ""}>${l}</option>`).join("");
  const resultOpts = RESULT.map(([v, l]) => `<option value="${v}"${(t.result || "") === v ? " selected" : ""}>${l}</option>`).join("");
  const di = src.deadline ? daysInfo(src) : { cls: "est", num: "?", unit: "", date: "" };
  const showResult = ["submitted", "done"].includes(t.status);
  return `
  <article class="item track${src.prestige >= 3 ? " star" : ""}">
    ${stub(src, di)}
    <div class="body">
      <div class="head">
        <a class="title" href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.title)}</a>
        <span class="spacer"></span>
        <select class="st" data-status="${id}">${statusOpts}</select>
        <button class="track-btn" data-untrack="${id}">移除</button>
      </div>
      ${o ? `<div class="foot-row">${o.isFund ? `<span class="tag use">補助計畫</span>` : feeTag(o)}${prepTag(o)}</div>` : `<div class="estnote">這筆已從資料中移除，可能已結束或改名。</div>`}
      ${o && !o.isFund ? pairsLine(o) : ""}
      ${o && dueText(o) ? `<div class="due">截止 ${dueText(o)}</div>` : ""}
      ${reqs.length ? `<div class="progress"><span style="width:${Math.round(n / reqs.length * 100)}%"></span></div><div class="meta">已準備 ${n} / ${reqs.length}</div>` : ""}
      ${reqs.length ? `<ul class="check">${reqs.map(r => `<li><label><input type="checkbox" data-check="${id}" value="${esc(r)}"${done.has(r) ? " checked" : ""}> <span>${esc(r)}</span></label></li>`).join("")}</ul>` : `<p class="req-missing">${esc((o && o.reqNote) || "需求清單見官網")}</p>`}
      ${o ? materialsFor(o) || "" : ""}
      ${o ? limitChecks(o) : ""}
      ${o && !o.isFund ? `<label class="money">預估自付花費 NT$ <input type="number" min="0" step="1000" data-cost="${id}" value="${t.cost ?? ""}" placeholder="${o.selfFunded && FX[o.costCurrency] ? `駐村每月約 ${fmtNum(Math.round(o.costAmount * FX[o.costCurrency]))} 起` : "機票、住宿、製作"}"></label>` : ""}
      ${o && o.isFund ? `<label class="money">已核定補助 NT$ <input type="number" min="0" step="1000" data-grant="${id}" value="${t.grant ?? ""}" placeholder="核定後填入"></label>` : ""}
      ${showResult ? `<div class="record"><select data-result="${id}">${resultOpts}</select>
        <textarea data-note="${id}" rows="2" placeholder="評審回饋、投了哪組作品、下次要改的地方">${esc(t.note || "")}</textarea></div>` : ""}
    </div>
  </article>`;
}

// ───── 最近新增 ─────
function weekItems() {
  const visible = [...data, ...funds].filter(o => !isHidden(o));
  return {
    unseen: visible.filter(isUnseen),
    added: visible.filter(o => o.added && within(o.added, 60) && !isPast(o)),
    changed: visible.filter(o => within(o.changed, 30)).sort((a, b) => b.changed.localeCompare(a.changed))
  };
}
function renderWeek() {
  const w = weekItems();
  w.unseen.forEach(o => sessionNew.add(o.id));
  const byDate = {};
  for (const o of w.added) (byDate[o.added] ||= []).push(o);
  const order = (a, b) => primary(b) - primary(a) || (a.deadline || "9999").localeCompare(b.deadline || "9999");
  const one = d => {
    const list = byDate[d].sort(order);
    const fresh = list.filter(o => sessionNew.has(o.id)).length;
    return `<h2 class="grp">${fmtDate(d)} 加入<span class="n">${list.length}${fresh ? `，${fresh} 件你還沒看過` : ""}</span></h2>
      <div class="rows">${list.map(drawRow).join("")}</div>`;
  };
  const days = Object.keys(byDate).sort().reverse(), recent = days.filter(d => within(d, 14) || byDate[d].some(o => sessionNew.has(o.id))), older = days.filter(d => !recent.includes(d));
  const olderN = older.reduce((a, d) => a + byDate[d].length, 0);
  const groups = recent.map(one).join("") + (older.length ? `<details class="expired"><summary>兩週以前加入的（${olderN}）</summary>${older.map(one).join("")}</details>` : "");
  const stale = self.DATA_UPDATED ? -daysLeft(self.DATA_UPDATED) : 0;
  document.getElementById("viewWeek").innerHTML =
    `<p class="hint">最新的在最上面，標「新」的是你還沒在這頁看過的。資料更新到 ${self.DATA_UPDATED ? fmtDate(self.DATA_UPDATED) : "未知"}。</p>` +
    (stale > 8 ? `<p class="stale">資料已經 ${stale} 天沒更新，每週排程可能沒跑。到 Claude 說「更新徵件雷達」就會補上。</p>` : "") +
    (groups || `<p class="empty">最近 60 天沒有新增項目。</p>`) +
    (w.changed.length ? `<h2 class="grp">最近 30 天有更動<span class="n">${w.changed.length}</span></h2><div class="rows">${w.changed.map(drawRow).join("")}</div>` : "");
  // 看過了：記下來，下次不再算新的
  if (w.unseen.length) {
    P().seen = [...new Set([...(P().seen || []), ...w.unseen.map(o => o.id)])];
    persist();
    document.getElementById("weekCount").textContent = "";
  }
}

// ───── 完整資料備份／還原 ─────
async function exportFullBackup() {
  try {
    const payload = self.chrome?.storage?.local ? await chrome.storage.local.get(null) : Object.fromEntries(Object.keys(localStorage).map(k => [k, JSON.parse(localStorage.getItem(k))]));
    const backup = { __backup: { app: "Open Call Radar", version: version(), exportedAt: new Date().toISOString() }, ...payload };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `open-call-radar-backup-${iso(new Date())}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast("完整備份已下載");
  } catch (error) { toast(`備份失敗：${error.message || error}`); }
}
async function importFullBackup(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("備份檔格式不正確");
    const payload = { ...parsed }; delete payload.__backup;
    if (!payload.radarOrgWatch && !payload.radar && !payload.radarInbox && !payload.radarSourceScanStats) throw new Error("找不到徵件雷達的設定或資料，未進行還原");
    const confirmed = confirm("還原會覆蓋這個擴充功能目前的個人設定、追蹤清單、素材與線索。建議先下載目前備份。確定還原嗎？");
    if (!confirmed) return;
    // Host permissions are browser-managed and cannot be restored from a JSON backup.
    // Force scheduled scanning off so the user can explicitly re-authorise source domains.
    payload.radarSourceAutoScan = false;
    delete payload.radarSourceScanJob;
    if (self.chrome?.storage?.local) await chrome.storage.local.set(payload);
    else for (const [key, value] of Object.entries(payload)) localStorage.setItem(key, JSON.stringify(value));
    try { chrome.alarms.clear("sourceScan"); } catch (_) {}
    toast("備份已還原，正在重新載入");
    setTimeout(() => location.reload(), 700);
  } catch (error) { toast(`還原失敗：${error.message || error}`); }
}

// ───── 來源掃描與候選去重 ─────
const FEED_RE = /^https:\/\/www\.google\.(?:com|com\.tw|co\.jp|nl|com\.hk|co\.uk|fr|de)\/alerts\/feeds\//;
const alertURL=url=>url.replace(/^https:\/\/www\.google\.[a-z.]+\//,"https://www.google.com/");
const feedSources = () => state.feeds.map(f => ({ id: f.id, name: f.name, url: alertURL(f.url), region: "global", kind: "hub", scanMethod: "rss", tags: ["photo", "curator", "photobook", "residency"], custom: true }));
const allSources = () => [...SOURCES, ...feedSources()];
const sourceName = id => allSources().find(x => x.id === id)?.name || "手動新增";
const scanBad = id => ["blocked", "error", "partial"].includes(state.sourceStats[id]?.status);
async function startSourceScan(scope = "all") {
  if (state.scanning) return;
  const selected = allSources().filter(source => source.url && source.scanMethod !== "manual" && source.readable !== false && (scope === "all" || source.id === scope || (scope === "never" && !state.sourceStats[source.id]?.checkedAt) || (scope === "retry" && scanBad(source.id)) || (source.tags || []).includes(scope) || source.defaultCategory === scope));
  if (!selected.length) { toast("這個領域沒有可掃描的來源"); return; }
  const origins = [...new Set(selected.map(source => { try { return new URL(source.url).origin + "/*"; } catch { return ""; } }).filter(Boolean))];
  if (!self.chrome?.permissions?.request) { toast("請在 Chrome 擴充功能頁面使用來源掃描"); return; }
  let granted = false;
  try { granted = await chrome.permissions.request({ origins }); } catch (error) { toast(`無法取得網站讀取權限：${error.message || error}`); return; }
  if (!granted) { toast("未取得來源網站權限，沒有執行掃描"); return; }
  state.scanning = true;
  if (state.view === "review") renderReview();else toast("開始掃描，結果會放到「線索與來源」");
  try {
    const result = await OpenCallScanner.scanSources(selected, {
      concurrency: 6, timeoutMs: 5000, childLimit: 1, sitemapPageLimit: 1,
      onProgress: ({ completed, total, source, result: r }) => {
        const el = document.getElementById("scanProgress");
        if (el) el.textContent = `已掃描 ${completed}/${total}：${source.name} · ${r.found} 筆可能線索`;
      }
    });
    const batch=OpenCallScanner.mergeLeads(result,selected,[...data,...funds,...PICTER],state.inbox,"manual-scan",state.sourceStats);
    const newCount=batch.length;
    state.inbox = [...batch, ...state.inbox].slice(0, 2000);
    const nextStats={...state.sourceStats};
    for(const r of result.results)nextStats[r.sourceId]=OpenCallScanner.statsFor(r,batch,nextStats[r.sourceId]);
    state.sourceStats = nextStats;
    state.scanning = false;
    await chrome.storage.local.set({radarInbox:state.inbox,radarSourceScanStats:state.sourceStats});
    await store.set("radarSourceAutoScan", true);
    state.autoScanEnabled = true;
    try { chrome.alarms.create("sourceScan", { periodInMinutes: 60 }); } catch (_) {}
    if (state.view === "review") renderReview();else if (state.view === "org") Orgs.draw();
    document.getElementById("reviewCount").textContent = state.inbox.filter(x => x.status === "pending").length || "";
    const ok = result.results.filter(x => x.status === "ok"&&!x.error).length;
    const blocked = result.results.length-ok;
    toast(`掃描完成：${ok} 個來源成功、${blocked} 個來源未完整讀取，新增 ${newCount} 筆線索`);
  } catch (error) {
    state.scanning = false;
    state.inbox=await store.get("radarInbox")||[];
    if (state.view === "review") renderReview();
    toast(`掃描中斷：${error.message || error}`);
  }
}

// ───── 待查核收件匣：先存線索，經官方查證後才手動入正式資料庫 ─────
const INBOX_CATEGORIES = [["photo", "攝影"], ["curator", "策展"], ["photobook", "攝影書"], ["residency", "駐村"]];
const HANDOFF_MAX = 40;
const INBOX_STATUS = { pending: "待查核", verified: "已完成查核", excluded: "已排除" };
function inboxSave() { store.set("radarInbox", state.inbox); }
function safeHttpUrl(value) {
  try { const u = new URL(String(value || "").trim()); return ["http:", "https:"].includes(u.protocol) ? u.href : ""; } catch { return ""; }
}
function renderReview() {
  const pending = state.inbox.filter(x => x.status === "pending").sort((a, b) => !!b.updateOf - !!a.updateOf || (a.deadline || "9").localeCompare(b.deadline || "9") || (a.sourceId || "").localeCompare(b.sourceId || ""));
  const unsent = pending.filter(x => !x.sentAt), sent = pending.filter(x => x.sentAt);
  const verified = state.inbox.filter(x => x.status === "verified");
  const excluded = state.inbox.filter(x => x.status === "excluded");
  const catLabel = Object.fromEntries(INBOX_CATEGORIES);
  const act = (a, l, id) => `<button class="link" type="button" data-inbox-action="${a}" data-inbox-id="${esc(id)}">${l}</button>`;
  const editRow = z => `<form class="lead lead-edit" data-lead-edit="${esc(z.id)}">
      <label>名稱<input name="title" maxlength="180" required value="${esc(z.title)}"></label>
      <label>官網<input name="url" type="url" value="${esc(z.url || "")}" placeholder="不確定可以留空"></label>
      <label>截止日<input name="dates" value="${esc((z.deadlines?.length ? z.deadlines : [z.deadline]).filter(Boolean).join(", "))}" placeholder="2027-03-15，多輪用逗號分開"></label>
      <span class="ld-act"><button class="btn" type="submit">儲存</button><button class="link" type="button" data-inbox-action="cancel" data-inbox-id="${esc(z.id)}">取消</button></span></form>`;
  const lead = z => state.editLead === z.id ? editRow(z) : `<div class="lead ${z.status}">
      <span class="ld-cat">${esc(catLabel[z.category] || "未分類")}</span>
      <span class="ld-main">
        ${safeHttpUrl(z.url)?`<a class="ld-title" href="${esc(z.url)}" target="_blank" rel="noopener">${esc(z.title)}</a>`:`<b class="ld-title">${esc(z.title)} </b><span class="tag upd">還沒有網址</span>`}
        ${z.revised && !(z.updateOf && byId[z.updateOf]) ? '<b class="tag upd">跟之前的線索日期或屆別不同</b>' : ""}
        ${z.updateOf && byId[z.updateOf] ? `<button class="tag upd" type="button" data-open="${esc(z.updateOf)}">可能是「${esc(byId[z.updateOf].title)}」${z.deadline && byId[z.updateOf].status === "open" ? "，日期可能改了" : "的新一屆"}</button>` : ""}
        ${z.rounds?.length?`<details class="round-evidence"><summary>看日期的原文</summary>${z.rounds.map(r=>`<div>${esc(r.date)} · ${r.kind==="arrival"?"送達":r.kind==="postmark"?"郵戳":"截止"} ${esc(r.zone||"")}　${esc(r.context || "回原頁看")}</div>`).join("")}</details>`:""}
        <span class="ld-sub"><span>${esc(z.channel || (z.sourceIds?.length?z.sourceIds.map(sourceName).join("、"):sourceName(z.sourceId)))}</span>${z.deadline ? `<span class="ld-due">頁面寫 ${esc((z.deadlines?.length ? z.deadlines : [z.deadline]).map(fmtFull).join("、"))} 截止</span>` : ""}${z.sentAt ? `<span>已複製給 Claude</span>` : ""}${["clip", "import"].includes(z.discoveredBy) && z.note ? `<span class="ld-note" title="${esc(z.note)}">${esc(z.note)}</span>` : ""}</span>
      </span>
      <span class="ld-act">${z.status === "pending" ? act("exclude", "不要", z.id) : act("pending", "放回待查", z.id)}${act("edit","修正",z.id)}${act("remove", "刪除", z.id)}</span>
    </div>`;
  document.getElementById("reviewBody").innerHTML = `
    <section class="rv-sec">
      <div class="rv-head">
        <div><h2 class="rv-h">線索<span class="n">${pending.length}</span></h2>
          <p class="hint">掃描到的、右鍵存的、自己加的都先放這裡。複製後貼給 Claude，會逐筆回官網查證，符合的才收進雷達。</p></div>
        <div class="rv-act">
          <button class="btn" type="button" data-inbox-handoff ${unsent.length ? "" : "disabled"}>複製待查線索${unsent.length ? `（${Math.min(unsent.length, HANDOFF_MAX)}／${unsent.length}）` : ""}</button>
          ${sent.length ? `<button class="btn ghost" type="button" data-inbox-clearsent>已查完，收起 ${sent.length} 筆</button>` : ""}
        </div>
      </div>
      ${pending.length ? `<div class="rows">${pending.map(lead).join("")}</div>` : `<p class="empty">目前沒有線索。按下面的「掃描來源」，或在臉書、IG 選取文字按右鍵「存到徵件雷達」。</p>`}
      <details class="how" id="addLead"><summary>自己加一筆</summary>
        <form class="inbox-form" id="inboxForm">
          <label>名稱<input name="title" maxlength="180" required placeholder="例如：Photography Residency 2027"></label>
          <label>網址<input name="url" type="url" required placeholder="https://..."></label>
          <div class="inbox-fields">
            <label>領域<select name="category">${INBOX_CATEGORIES.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
            <label>備註<input name="note" maxlength="600" placeholder="截止日、資格疑問"></label>
          </div>
          <button class="btn" type="submit">加入線索</button>
        </form></details>
      ${verified.length ? `<details class="how"><summary>自己標過查核的（${verified.length}）</summary><div class="rows">${verified.map(lead).join("")}</div><button class="btn ghost" type="button" data-inbox-export>複製這份清單 JSON</button></details>` : ""}
      ${excluded.length ? `<details class="how"><summary>不要的（${excluded.length}）</summary><p class="hint">留著是為了下次掃到同樣的不再出現。</p><div class="rows">${excluded.map(lead).join("")}</div></details>` : ""}
    </section>`;
  document.getElementById("sourcesBody").innerHTML = sourcesHtml();
}

// ───── 設定與素材 ─────
function renderMe() {
  const p = P(), m = p.materials;
  const field = (k, label, hint, rows = 5) => `
    <label class="mat"><span class="ml">${label}<span class="cnt" data-count="${k}"></span></span>
      <textarea data-mat="${k}" rows="${rows}" placeholder="${esc(hint)}">${esc(m[k])}</textarea></label>`;
  const hidden = p.hidden.map(id => byId[id]).filter(Boolean);
  document.getElementById("viewMe").innerHTML = `
    <h2>更新</h2>
    <div id="updates"></div>
    <h2>條件</h2>
    <p class="hint">用來判斷資格、年齡限制與「優先」，只存在這台電腦。住在國外的話，填預計回台月份，荷蘭與歐洲居住限定的項目會標出回台前或回台後截止。</p>
    <div class="prof">
      <label>居住地 <select data-prof="residence">${RESIDENCE.map(([v, l]) => `<option value="${v}"${p.residence === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label${p.residence === "tw" ? " hidden" : ""}>預計回台灣 <input type="month" data-prof="moveMonth" value="${esc(p.moveMonth || "")}"></label>
      <label>出生年 <input type="number" min="1940" max="2010" data-prof="birthYear" value="${esc(p.birthYear || "")}" placeholder="選填" style="width:6em"></label>
      <label class="toggle"><input type="checkbox" data-prof="student"${p.student ? " checked" : ""}> 目前在學</label>
      <label title="要寄實體書或作品的徵件，會用這兩個數字倒推最晚哪天要開始印、哪天要寄出">寄件要幾天 <input type="number" data-prof="shipDays" min="0" max="180" value="${esc(p.shipDays || "")}" placeholder="選填"></label>
      <label>印製要幾天 <input type="number" data-prof="printDays" min="0" max="180" value="${esc(p.printDays || "")}" placeholder="選填"></label>
      <label>在學階段 <select data-prof="studentLevel">${[["unknown","還沒填"],["bachelor","學士或以下"],["master","碩士"],["phd","博士生"],["candidate","博士候選人"]].map(([v,n])=>`<option value="${v}" ${p.studentLevel===v?"selected":""}>${n}</option>`).join("")}</select></label>
      <label class="toggle"><input type="checkbox" data-prof="asiaFirst"${p.asiaFirst !== false ? " checked" : ""}> 台灣亞洲排前面</label>
      <label class="toggle"><input type="checkbox" data-prof="photobook"${p.photobook ? " checked" : ""}> 有攝影書計畫</label>
    </div>
    <details class="how"><summary>「優先」怎麼算</summary><p>加分：台灣籍能直接申請、在台灣或亞洲、有經費、包住宿與旅費、可以展出或出版、國際知名。扣分：要報名費、要自費、要機構提名、資格待確認。前段才會標「優先」，其他不標。滑鼠停在標籤上會看到理由。</p></details>
    <h2>通知</h2>
    <div class="prof">
      <label class="toggle"><input type="checkbox" id="notifyToggle"${state.notify ? " checked" : ""}> 追蹤中的項目在「該開始準備」與截止前 3 天跳出桌面通知</label>
      <label class="toggle"><input type="checkbox" id="notifyNewToggle"${state.notifyNew ? " checked" : ""}> 每週更新後，有「優先」的新機會或新補助時通知</label>
      <label class="toggle"><input type="checkbox" id="notifyUpdateToggle"${upd.notify !== false ? " checked" : ""}> 自動更新後，通知我改了什麼</label>
    </div>
    <h2>資料備份與還原</h2>
    <p class="hint">完整備份追蹤清單、個人條件、常用素材、隱藏項目、線索、機構的標記與筆記、掃描紀錄。更換擴充功能資料夾或重新安裝前，先下載備份。</p>
    <div class="backup-tools">
      <button class="btn" type="button" data-backup-export>下載完整備份 JSON</button>
      <button class="btn ghost" type="button" data-backup-import>從備份還原</button>
      <input type="file" id="backupFile" accept="application/json,.json" hidden>
    </div>
    <h2>常用素材</h2>
    <p class="hint">貼上簡介與自述，卡片裡會自動對照字數上限。字元數含空格。</p>
    <div class="mats">
      ${field("bioEn", "英文簡介 Bio", "第三人稱英文簡介", 4)}
      ${field("bioZh", "中文簡介", "第三人稱中文簡介", 4)}
      ${field("statementEn", "英文自述 Statement", "目前主要計畫的英文自述", 7)}
      ${field("statementZh", "中文自述", "", 7)}
      ${field("portfolio", "作品集連結", "https://…", 1)}
      ${field("cv", "簡歷備註（檔名、更新日期）", "CV_2026-11.pdf，中英各一", 2)}
    </div>
    ${limitOverview()}
    <h2>已隱藏<span class="n">${hidden.length}</span></h2>
    ${hidden.length ? `<div class="rows">${hidden.map(o => `<div class="ri hiddenrow"><span class="r-ctry r-${o.region}"><span class="cf">${countryOf(o)[0]}</span><span class="cn">${esc(countryOf(o)[1])}</span></span><span class="r-main"><span class="r-title">${esc(o.title)}</span><span class="r-sub">${o.deadline ? fmtFull(o.deadline) : ""}</span></span><button class="link" data-hide="${o.id}">取消隱藏</button></div>`).join("")}</div>` : `<p class="hint">沒有隱藏的項目。</p>`}`;
  updateCounts();
  renderUpdates();
}
// 資料來源：每週資料維護時依此清單人工／批次查核
const SRC_REGION = { tw: "台灣", asia: "亞洲", eu: "歐洲", global: "全球" };
const SRC_TIER = [
  ["core", "每次都查", "週一或週四的排程會逐一看過"],
  ["rotate", "輪流查", "每次排程挑 12 個，還沒查過的最多佔 4 個"],
  ["scan", "只靠掃描", "插件自動掃，掃到線索才查證"],
  ["dir", "只供查機構", "不能掃描，列在「機構」頁備查"]
];
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
// 這個來源實際帶來哪些：標了 via，或就是主辦方自己的網站
function sourceYield(x) {
  const h = ["org", "fund", "book"].includes(x.kind) ? hostOf(x.url) : "";
  return [...data, ...funds].filter(o => !isPast(o) && (viaOf(o)?.id === x.id || (h && x.id !== "ncaf-results" && hostOf(o.url) === h)));
}
function sourcesHtml() {
  if (!SOURCES.length) return "";
  const ago = s => { const d = Math.max(0, Math.floor((Date.now() - new Date(s.length === 10 ? s + "T00:00:00" : s).getTime()) / 86400000)); return d === 0 ? "今天" : `${d} 天前`; };
  const scanText = x => {
    const st = state.sourceStats[x.id];
    if (x.readable === false || x.scanMethod === "manual") return ["off", "不能掃描"];
    if (!st?.checkedAt) return ["none", "還沒掃過"];
    if(st.status==="no-results"&&st.history?.length>=3&&st.history.slice(-3).every(h=>h.status==="ok"&&!h.found))return ["none", `${ago(st.checkedAt)}，連續 3 次沒線索`];
    if(st.status==="partial")return ["bad", "只讀到一部分"];
    if (st.status === "blocked") return ["bad", "網站擋下掃描"];
    if (st.status === "error") return ["bad", "讀取失敗"];
    return ["ok", `${ago(st.checkedAt)}，線索 ${st.new || 0}`];
  };
  const info = SOURCES.map(x => ({ x, y: sourceYield(x) }));
  const row = ({ x, y }) => {
    const live = y.filter(o => isLive(o) || o.status === "rolling").length, last = y.map(o => o.added || "").sort().pop(), [cls, txt] = scanText(x);
    return `<div class="src">
        <span class="src-main">${x.url ? `<a href="${esc(x.home || x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>` : esc(x.name)}${x.note ? `<span class="src-note">${esc(x.note)}</span>` : ""}</span>
        <span class="src-reg">${SRC_REGION[x.region] || ""}</span>
        <span class="src-y">${y.length ? `<b>${y.length}</b>${live ? `<small>收件中 ${live}</small>` : ""}` : `<i>0</i>`}</span>
        <span class="src-last">${last ? fmtMD(last) : ""}</span>
        <span class="src-chk">${x.checked ? ago(x.checked) : x.readable === false ? "讀不到" : "還沒查"}</span>
        <span class="src-scan s-${cls}" title="${esc(state.sourceStats[x.id]?.error||"")}">${txt}${cls !== "off" ? ` <button class="link" type="button" data-source-scan="${esc(x.id)}" ${state.scanning ? "disabled" : ""}>掃這個</button>` : ""}</span>
      </div>`;
  };
  const head = `<div class="src src-head"><span>來源</span><span>地區</span><span>帶來幾筆</span><span>最近一筆</span><span>Claude 查過</span><span>插件掃描</span></div>`;
  const tiers = SRC_TIER.map(([k, l, h], i) => {
    const xs = info.filter(z => (z.x.tier || "rotate") === k).sort((a, b) => b.y.length - a.y.length || (a.x.checked || "").localeCompare(b.x.checked || ""));
    return xs.length ? `<details class="src-tier"${i === 0 ? " open" : ""}><summary><b>${l}</b><span class="n">${xs.length}</span><span class="src-hint">${h}</span></summary><div class="srcs">${head}${xs.map(row).join("")}</div></details>` : "";
  }).join("");
  const allScannable = allSources().filter(x => x.url && x.scanMethod !== "manual" && x.readable !== false).length;
  const scannable = allSources().filter(x => x.url && x.scanMethod !== "manual" && x.readable !== false), neverN = scannable.filter(x => !state.sourceStats[x.id]?.checkedAt).length, badN = scannable.filter(x => scanBad(x.id)).length;
  const useful = info.filter(z => z.y.length).length, never = SOURCES.filter(x => !x.checked && x.readable !== false && x.id !== "user" && !["scan", "dir"].includes(x.tier || "rotate")).length;
  return `<section class="rv-sec">
    <div class="rv-head">
      <div><h2 class="rv-h">來源<span class="n">${SOURCES.length}</span></h2>
        <p class="hint">${useful} 個目前有帶來收錄，${never ? `${never} 個還沒輪到 Claude 查` : "該查的都查過至少一次"}。掃描只讀公開頁面，新發現先進上面的線索。</p></div>
      <div class="rv-act">
        <button class="btn" type="button" data-source-scan="all" ${state.scanning ? "disabled" : ""}>${state.scanning ? "掃描中…" : `掃描來源（${allScannable}）`}</button>
        <button class="btn ghost" type="button" data-source-scan="photo" ${state.scanning ? "disabled" : ""}>只掃攝影</button>
        <button class="btn ghost" type="button" data-source-scan="curator" ${state.scanning ? "disabled" : ""}>只掃策展</button>
        <button class="btn ghost" type="button" data-source-scan="residency" ${state.scanning ? "disabled" : ""}>只掃駐村</button>
        ${neverN && neverN < allScannable ? `<button class="btn ghost" type="button" data-source-scan="never" ${state.scanning ? "disabled" : ""}>只掃還沒掃過的（${neverN}）</button>` : ""}
        ${badN ? `<button class="btn ghost" type="button" data-source-scan="retry" ${state.scanning ? "disabled" : ""}>重掃失敗的（${badN}）</button>` : ""}
      </div>
    </div>
    <p class="scan-progress" id="scanProgress">${state.scanning ? "正在讀取來源…" : state.autoScanEnabled ? `自動掃描已開啟，依來源每 6 到 72 小時讀一次 <button class="link" type="button" data-source-auto="off">關閉</button>` : "第一次掃描會請你授權讀取這些網站，之後依來源每 6 到 72 小時自動讀一次，只在 Chrome 開著時執行。"}</p>
    ${tiers}
    <details class="how feeds"${state.feeds.length ? " open" : ""}><summary>Google 快訊（${state.feeds.length}）</summary>
      <p class="hint">用來找清單以外的網站。到 <a href="https://www.google.com/alerts" target="_blank" rel="noopener">google.com/alerts</a> 建立快訊，在「顯示選項」把「傳送至」改成「RSS 動態消息」，建立後對 RSS 圖示按右鍵複製連結，貼到這裡。建議的關鍵字：攝影 徵件、策展 徵選、藝術家 駐村 徵件、photography open call Asia。</p>
      ${state.feeds.map(f => `<div class="feed-row"><span>${esc(f.name)}</span><button class="link" type="button" data-feed-remove="${esc(f.id)}">移除</button></div>`).join("")}
      <form id="feedForm" class="feed-form"><input name="name" required maxlength="40" placeholder="關鍵字，例如：攝影 徵件"><input name="url" type="url" required placeholder="https://www.google.com/alerts/feeds/…"><button class="btn ghost" type="submit">加入</button></form>
    </details>
    <details class="how"><summary>掃描會做什麼、不會做什麼</summary><p>只讀你授權的這幾個網域的公開頁面、RSS 和少量站內頁。不用你的登入狀態、不送出表單、不繞過驗證。Chrome 關著時不會執行。備份檔不含網站授權，還原後要重新授權。</p></details>
  </section>`;
}

function limitOverview() {
  const rows = data.filter(o => isLive(o) || o.status === "estimated").map(o => ({ o, html: limitChecks(o) })).filter(x => x.html);
  if (!rows.length) return "";
  return `<h2>字數對照</h2>${rows.map(({ o, html }) => `<div class="lim-row"><a href="${esc(o.url)}" target="_blank" rel="noopener">${countryOf(o)[0]} ${esc(o.title)}</a>${html}</div>`).join("")}`;
}
function updateCounts() {
  document.querySelectorAll("[data-count]").forEach(el => {
    const v = P().materials[el.dataset.count] || "";
    const words = v.trim() ? v.trim().split(/\s+/).length : 0;
    el.textContent = v ? `${fmtNum(len(v))} 字元${/[a-z]/i.test(v) ? ` · ${fmtNum(words)} 字` : ""}` : "";
  });
}

// ───── 分享與匯出 ─────
function shareText(ids) {
  return ids.map(id => byId[id]).filter(Boolean).map(o => {
    const [, cname] = countryOf(o);
    if (o.isFund) return [
      `【補助】${o.title}（${o.org}）`,
      `下一期：${o.status === "rolling" ? `隨時可申請，${o.lead || ""}` : o.deadline ? `${o.status === "estimated" ? "預估 " : ""}${fmtFull(o.deadline)} 截止` : "日期未定"}`,
      `金額：${o.amount}`,
      `資格：${o.eligibility}${o.twNote ? `（${o.twNote}）` : ""}`,
      o.requirements?.length ? `要準備：\n${o.requirements.map(r => `・${r}`).join("\n")}` : `要準備：${o.reqNote || "見官網"}`,
      `連結：${o.url}`
    ].join("\n");
    const lines = [
      `【${o.title}】${cname}・${o.place}`,
      `類型：${TYPE[o.type]}｜${o.status === "estimated" ? `預估截止 ${fmtFull(o.deadline || "")}（尚未公告）` : `截止 ${fmtFull(o.deadline)}${o.dueTime ? ` ${o.dueTime} ${TZNAME[o.tz] || o.tz}` : ""}`}`,
      `提供：${o.offers}`,
      `資格：${o.eligibility}${o.twNote ? `（${o.twNote}）` : ""}`,
      o.requirements?.length ? `要準備：\n${o.requirements.map(r => `・${r}`).join("\n")}` : `要準備：${o.reqNote || "見官網"}`,
      o.fee === "free" ? "報名費：免費" : feeTWD(o) != null ? `報名費：約 NT$${fmtNum(feeTWD(o))}` : "",
      `連結：${o.url}`
    ].filter(Boolean);
    return lines.join("\n");
  }).join("\n\n");
}
async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove(); toast(msg);
  }
}
function icsEscape(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n"); }
function exportIcs() {
  const tracked = P().tracked;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = [];
  for (const id of Object.keys(tracked)) {
    const o = byId[id];
    if (!o || !o.deadline) continue;
    const range=calendarRange(o);
    const ymd = x => iso(x).replace(/-/g, "");
    ev.push(["BEGIN:VEVENT", `UID:${id}-due@opencall-radar`, `DTSTAMP:${stamp}`, `DTSTART${range.kind}:${range.start}`, `DTEND${range.kind}:${range.end}`,
      `SUMMARY:${icsEscape(`${o.status === "estimated" ? "（預估）" : ""}截止：${o.title}`)}`,
      `DESCRIPTION:${icsEscape([dueText(o, true), o.offers, o.url].filter(Boolean).join("\n"))}`, `URL:${o.url}`, "END:VEVENT"].join("\r\n"));
    const p = prepInfo(o);
    if (p) {
      const s2 = new Date(p.start); const e2 = new Date(p.start); e2.setDate(e2.getDate() + 1);
      ev.push(["BEGIN:VEVENT", `UID:${id}-prep@opencall-radar`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd(s2)}`, `DTEND;VALUE=DATE:${ymd(e2)}`,
        `SUMMARY:${icsEscape(`開始準備：${o.title}`)}`, `DESCRIPTION:${icsEscape(`截止 ${dueText(o, true) || fmtFull(o.deadline)}\n${o.url}`)}`, "END:VEVENT"].join("\r\n"));
    }
  }
  if (!ev.length) { toast("沒有可匯出的截止日"); return; }
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//opencall-radar//TW", "CALSCALE:GREGORIAN", "X-WR-CALNAME:徵件雷達", ...ev, "END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "徵件雷達.ics" });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast(`已匯出 ${ev.length} 個日曆事件`);
}
function updateShareBar() {
  const bar = document.getElementById("sharebar");
  bar.hidden = !state.share;
  document.getElementById("shareCount").textContent = `已選 ${state.shareSel.size} 筆`;
  document.getElementById("shareToggle").classList.toggle("on", state.share);
}

// ───── 追蹤快照（給背景通知用） ─────
function snapOf(o) {
  const p = prepInfo(o);
  return { title: o.title, deadline: o.deadline, dueTime: o.dueTime, tz: o.tz, url: o.url, country: o.country, prestige: o.prestige,
    status: o.status, region: o.region, prepLead:p?.lead, prepStart: p ? iso(p.start) : null };
}
function refreshSnaps() {
  for (const [id, t] of Object.entries(state.me.tracked)) if (byId[id]) t.snap = snapOf(byId[id]);
}
function toggleTrack(id) {
  const tr = P().tracked;
  if (tr[id]) delete tr[id];
  else tr[id] = { status: "consider", done: [], result: "", note: "", addedAt: iso(new Date()), snap: snapOf(byId[id]) };
  persist();
}

// ───── 類型快速切換 ─────
const TYPE_ORDER = ["opencall", "award", "photobook", "residency", "venue", "grant", "workshop"];
const inPhase = o => state.view === "cal" ? isLive(o) || o.status === "estimated" : state.phase === "est" ? o.status === "estimated" : isLive(o);
function typeChips() {
  const n = t => data.filter(o => inPhase(o) && matches(o, { f: { ...state.filters, type: t } })).length;
  const cur = state.filters.type;
  return [["all", "全部"], ...TYPE_ORDER.map(t => [t, TYPE[t]])].map(([k, l]) => {
    const c = n(k);
    if (!c && k !== "all" && k !== cur) return "";
    return `<button data-ftype="${k}" aria-pressed="${cur === k}" class="${cur === k ? "on" : ""}">${l}<small>${c}</small></button>`;
  }).join("");
}
function phaseSeg() {
  const n = ph => data.filter(o => (ph === "est" ? o.status === "estimated" : isLive(o)) && matches(o)).length;
  return [["open", "收件中"], ["est", "還沒開放"]].map(([k, l]) => `<button data-phase="${k}" aria-pressed="${state.phase === k}" class="${state.phase === k ? "on" : ""}">${l}<small>${n(k)}</small></button>`).join("");
}

// ───── Picter ─────
// 打開 Picter 分頁時讀公開列表；被安全驗證擋下就顯示排程整理的清單，不嘗試繞過
const MON = "JanFebMarAprMayJunJulAugSepOctNovDec";
function parsePicter(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const out = new Map();
  for (const a of doc.querySelectorAll('a[href*="quickInfo="]')) {
    const id = (a.getAttribute("href").match(/quickInfo=([0-9a-f-]{36})/i) || [])[1];
    if (!id || out.has(id)) continue;
    const parts = [];
    const w = doc.createTreeWalker(a, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const t = w.currentNode.nodeValue.replace(/\s+/g, " ").trim(); if (t) parts.push(t); }
    const txt = parts.join(" | ");
    const status = /\bUpcoming\b/.test(txt) ? "upcoming" : /\bClosed\b/.test(txt) ? "closed" : "open";
    if (status === "closed") continue;
    const fee = (txt.match(/\b(Free|Variable|Voluntary)\b|\b\d+(?:[.,]\d+)?\s?(?:USD|EUR|GBP|CHF|JPY|AUD|CAD|SEK|NOK|DKK|PLN|CZK|TWD)\b/) || [])[0] || "";
    const dm = txt.match(/\b([A-Z][a-z]{2}) (\d{1,2}), (\d{4}),? (\d{1,2}):(\d{2})\s?(AM|PM)/);
    let when = null;
    if (dm && MON.includes(dm[1])) {
      const h = (+dm[4] % 12) + (dm[6] === "PM" ? 12 : 0);
      when = new Date(Date.UTC(+dm[3], MON.indexOf(dm[1]) / 3, +dm[2], h, +dm[5])).toISOString().slice(0, 16) + "Z";
    }
    const junk = /^(Open|Closed|Upcoming|Free|Variable|Voluntary)$|\bleft$|^opens in|\d{4},? \d{1,2}:\d{2}|^\d+(?:[.,]\d+)? ?[A-Z]{3}$/i;
    const title = parts.filter(t => !junk.test(t)).sort((x, y) => y.length - x.length)[0] || "";
    if (title) out.set(id, { id, title, fee, status, due: status === "open" ? when : null, opens: status === "upcoming" ? when : null });
  }
  return [...out.values()];
}
async function fetchPicter(force = false) {
  const pv = state.pic;
  if (pv.loading) return;
  if (!force && pv.tried && Date.now() - pv.tried < 30 * 60000) return;
  pv.loading = true; pv.err = null; pv.tried = Date.now();
  if (state.view === "picter") renderPicter();
  try {
    const r = await fetch("https://submit.picter.com/", { credentials: "include", cache: "no-store" });
    const html = await r.text();
    const items = r.ok ? parsePicter(html) : [];
    if (!items.length) throw new Error(!r.ok || /Security Checkpoint|captcha|challenge/i.test(html) ? "blocked" : "empty");
    pv.live = items; pv.at = new Date().toISOString();
    store.set("picterLive", { at: pv.at, items });
  } catch (e) {
    pv.err = ["blocked", "empty"].includes(e.message) ? e.message : "network";
  }
  pv.loading = false;
  if (state.view === "picter") render();
  else document.getElementById("picCount").textContent = picterRows().filter(x => !x.radar && !x.skip).length || "";
}
function picterRows() {
  const snap = Object.fromEntries(PICTER.map(x => [x.id, x]));
  const live = state.pic.live;
  const base = live || PICTER;
  const now = Date.now();
  return base.map(x => {
    const s = snap[x.id] || {};
    return { ...x, radar: s.radar || null, skip: s.skip || null, fresh: !!live && !snap[x.id] };
  }).filter(x => x.status === "upcoming" || !x.due || new Date(x.due).getTime() > now)
    .sort((a, b) => (a.due || a.opens || "9").localeCompare(b.due || b.opens || "9"));
}
function picRow(x) {
  const t = x.due ? new Date(x.due) : null;
  let when;
  if (t) {
    const hrs = (t - Date.now()) / 3600000;
    when = hrs < 48 ? { cls: "urgent", num: Math.max(0, Math.floor(hrs)), unit: "小時" }
      : (d => ({ cls: d <= 7 ? "urgent" : d <= 30 ? "soon" : "", num: d, unit: "天" }))(daysLeft(iso(t)));
  } else when = { cls: "est", num: "未開", unit: "" };
  const o = x.radar && byId[x.radar];
  const sub = [
    t ? `截止 ${fmtD(t)} ${hm(t)}` : x.opens ? `${fmtD(new Date(x.opens))} ${hm(new Date(x.opens))} 開放` : "日期見 Picter",
    x.fee ? ({ Free: "免費", Variable: "費用依方案", Voluntary: "自由付費" }[x.fee] || x.fee) : ""
  ].filter(Boolean).join("　");
  const side = o ? `<button class="pr-go" data-open="${o.id}">看雷達的資料</button>`
    : x.skip ? `<span class="pr-skip">沒收：${esc(x.skip)}</span>`
    : `<span class="pr-new">${x.fresh ? "Picter 新出現" : "還沒查核"}</span>`;
  return `<div class="pr${o ? " in" : x.skip ? " skip" : " todo"}">
      <span class="r-when ${when.cls}"><b>${when.num}<i>${when.unit}</i></b></span>
      <span class="r-main">
        <a class="r-title" href="${picterUrl(x.id)}" target="_blank" rel="noopener">${esc(x.title)}</a>
        <span class="r-sub">${o ? `${countryOf(o)[0]} ${o.place.startsWith(countryOf(o)[1]) ? "" : `${esc(countryOf(o)[1])}，`}${esc(o.place)}　` : ""}${sub}</span>
      </span>
      ${side}
    </div>`;
}
function renderPicter() {
  const pv = state.pic;
  const rows = picterRows();
  const todo = rows.filter(x => !x.radar && !x.skip), inR = rows.filter(x => x.radar), skip = rows.filter(x => x.skip);
  const at = pv.at ? new Date(pv.at) : null;
  const src = pv.loading ? "正在讀取 Picter…"
    : pv.live && at ? `即時讀取：${fmtD(at)} ${hm(at)}` : `排程整理的清單（${self.PICTER_CHECKED ? fmtDate(self.PICTER_CHECKED) : "未知"}）`;
  const err = {
    blocked: "Picter 的安全驗證擋下了自動讀取。用瀏覽器打開 Picter 一次，再回來按「重新讀取」。下面先列排程整理的清單。",
    empty: "讀到 Picter 的頁面，但找不到徵件列表，可能改版了。下面先列排程整理的清單。",
    network: "連不到 Picter。下面先列排程整理的清單。"
  }[pv.err];
  const sec = (h, list, hint, cls = "") => list.length ? `<h2 class="grp">${h}<span class="n">${list.length}</span></h2>${hint ? `<p class="hint">${hint}</p>` : ""}<div class="rows prs ${cls}">${list.map(picRow).join("")}</div>` : "";
  document.getElementById("viewPicter").innerHTML = `
    <div class="pic-head">
      <div>
        <h2 class="pic-h">Picter 上開放中的徵件</h2>
        <p class="pic-src">${src}${pv.live && pv.err ? "（這次讀取失敗，顯示上次的結果）" : ""}</p>
      </div>
      <div class="pic-act">
        <button class="btn" data-pic="reload"${pv.loading ? " disabled" : ""}>重新讀取</button>
        <a class="btn ghost" href="https://submit.picter.com/" target="_blank" rel="noopener">打開 Picter</a>
      </div>
    </div>
    ${err ? `<p class="stale">${err}</p>` : ""}
    <p class="pic-sum">共 ${rows.length} 件：已收進雷達 <b>${inR.length}</b>　沒收 <b>${skip.length}</b>　還沒查核 <b class="todo-n">${todo.length}</b></p>
    ${sec("還沒查核", todo, "每週排程會逐件到主辦方官網查資格與費用，符合的收進雷達。想先看可以直接點標題到 Picter。")}
    ${sec("已收進雷達", inR, "點右邊看完整資料、追蹤或加補助。")}
    ${skip.length ? `<details class="expired"><summary>沒收（${skip.length}）</summary><p class="hint">運動、自然生態、品牌比賽、付費沙龍或台灣籍不能申請的。</p><div class="rows prs">${skip.map(picRow).join("")}</div></details>` : ""}
    <p class="hint">時間換算成你的時區（${esc(localTz)}）。資格、費用以 Picter 與主辦方頁面為準。</p>`;
  fetchPicter();
}

// ───── 整體 ─────
function render() {
  const t = startOfToday();
  const live = data.filter(isLive).filter(o => !isHidden(o));
  const week = live.filter(o => daysTo(o) <= 7).length;
  const prepDue = Object.keys(P().tracked).map(id => byId[id]).filter(o => o && prepInfo(o)?.due).length;
  const w = weekItems();
  document.getElementById("summary").innerHTML =
    `<span>${t.getMonth() + 1}/${t.getDate()}（${WEEK[t.getDay()]}）</span><span>收件中 <b>${live.length}</b></span><span class="u">7 天內截止 <b>${week}</b></span>` +
    (w.unseen.length ? `<span class="nw">沒看過的 <b>${w.unseen.length}</b></span>` : "") +
    (prepDue ? `<span class="pd">追蹤中該準備 <b>${prepDue}</b></span>` : "");
  try { chrome.action.setBadgeText({ text: week ? String(week) : "" }); } catch (e) {}

  document.getElementById("mode").innerHTML = MODES.map(([k, l]) => {
    const n = data.filter(o => isLive(o) && !isHidden(o) && (k === "all" || o.for.includes(k))).length;
    return `<button data-mode="${k}" aria-pressed="${state.filters.for === k}" class="${state.filters.for === k ? "on" : ""}">${l}<small>${n}</small></button>`;
  }).join("");
  document.getElementById("trackCount").textContent = Object.keys(P().tracked).length || "";
  document.getElementById("fundCount").textContent = funds.filter(f => !isHidden(f) && modeOk(f) && !blocked(f) && (isLive(f) || f.status === "rolling")).length || "";
  document.getElementById("weekCount").textContent = w.unseen.length || "";
  document.getElementById("reviewCount").textContent = state.inbox.filter(x => x.status === "pending").length || "";
  document.querySelectorAll(".views button").forEach(b => {
    const on = b.dataset.view === state.view;
    b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
  });
  document.getElementById("filters").hidden = !["list","cal"].includes(state.view);
  const pu = picterRows().filter(x => !x.radar && !x.skip).length;
  document.getElementById("picCount").textContent = pu || "";
  for (const [v, id] of [["org", "viewOrg"], ["list", "viewList"], ["picter", "viewPicter"], ["fund", "viewFund"], ["cal", "viewCal"], ["track", "viewTrack"], ["week", "viewWeek"], ["review", "viewReview"], ["me", "viewMe"]])
    document.getElementById(id).hidden = state.view !== v;

  if (state.view === "org") Orgs.draw();
  if (state.view === "list") renderList();
  if (state.view === "picter") renderPicter();
  if (state.view === "fund") renderFund();
  if (state.view === "cal") renderCal();
  if (state.view === "track") renderTrack();
  if (state.view === "week") renderWeek();
  if (state.view === "review") renderReview();
  if (state.view === "me") renderMe();

  const f = state.filters;
  document.getElementById("tchips").innerHTML = typeChips();
  document.getElementById("phase").innerHTML = phaseSeg();
  for (const id of ["phase", "sort", "densityRow", "shareToggle"]) document.getElementById(id).hidden = state.view !== "list";
  const topN = data.filter(o => inPhase(o) && matches(o, { f: { ...f, onlyTop: true } })).length;
  document.getElementById("topOnly").innerHTML = `只看優先<small>${topN}</small>`;
  document.getElementById("topOnly").classList.toggle("on", f.onlyTop);
  document.getElementById("topOnly").setAttribute("aria-pressed", f.onlyTop);
  document.getElementById("fRegion").value = f.region;
  document.getElementById("sort").value = state.sort;
  for (const k of ["onlyStar", "onlyFree", "onlyDirect", "hideSelf", "onlyPicter", "hideAny"]) document.getElementById(k).checked = f[k];
  document.getElementById("moreDot").textContent = ["onlyStar", "onlyFree", "onlyDirect", "hideSelf", "onlyPicter", "hideAny"].filter(k => f[k]).length || "";
  document.querySelectorAll("#density button").forEach(b => b.classList.toggle("on", b.dataset.d === state.density));
  updateShareBar();

  document.getElementById("foot").innerHTML =
    `資料更新到 ${self.DATA_UPDATED ? fmtFull(self.DATA_UPDATED) : "未知"}。剩餘天數依你電腦的日期算，截止時間換成你的時區（${esc(localTz)}）。台幣是約略換算。<br>` +
    `資格、費用、金額與截止時間以主辦單位官網為準。版本 ${esc(version())}`;
}

function openDetail(id) {
  const o = byId[id];
  if (!o) return;
  document.getElementById("detailBody").innerHTML = `<button class="close" data-close aria-label="關閉">×</button>` + paneHtml(id);
  const dlg = document.getElementById("detail");
  if (!dlg.open) dlg.showModal();
}
function rerenderKeepDetail(id) {
  const dlg = document.getElementById("detail");
  const keep = dlg.open;
  render();
  if (keep && id) openDetail(id);
}

// ───── 有新版或新資料時提醒 ─────
// 插件資料夾被更新後，頁面會讀到新檔，但外殼要重新載入；資料更新後，開著的分頁也要重新整理
const version = () => { try { return chrome.runtime.getManifest().version; } catch (e) { return ""; } };
const pageBuild = self.RadarUpdate?.disk().then(v => v?.build || "") ?? Promise.resolve("");
const upd = { busy: false, error: "", status: "none", log: [], info: null };
const when = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
async function readUpdates() {
  const log = await store.get("radarUpdates");
  upd.log = Array.isArray(log) ? log.filter(u => u && Array.isArray(u.added) && Array.isArray(u.changed) && Array.isArray(u.removed)) : [];
  if (!self.RadarUpdate) return;
  try { upd.status = await RadarUpdate.status(); upd.info = await RadarUpdate.available(); } catch (e) {}
}
async function checkFresh(remote = true) {
  if (upd.busy) return;
  let kind = "", html = "";
  try {
    const read = async f => (await fetch(chrome.runtime.getURL(f), { cache: "no-store" })).json();
    const m = await read("manifest.json");
    if (m.version && m.version !== version()) kind = "app";
    else {
      const d = await read("data.json"), v = await self.RadarUpdate?.disk();
      if ((d.updated && self.DATA_UPDATED && d.updated > self.DATA_UPDATED) || (v && v.build > await pageBuild)) kind = "data";
    }
  } catch (e) { return; }
  await readUpdates();
  const last = upd.log[0];
  if (kind === "app") html = `<span>插件檔案已經換成新版。</span><button class="btn" type="button" data-reload>重新載入</button>`;
  else if (kind === "data") html = `<span>徵件資料已經更新，重新整理就會看到。</span><button class="btn" type="button" data-reload>重新整理</button>`;
  else if (upd.error) { kind = "error"; html = `<span>${esc(upd.error)}</span><button class="btn" type="button" data-update-now>再試一次</button><a href="${RadarUpdate.ZIP}">手動下載</a><button class="link" type="button" data-update-dismiss>關閉</button>`; }
  else if (upd.info) {
    kind = "new";
    html = `<span>${upd.info.version !== version() ? `有新版 ${esc(upd.info.version)}${upd.info.note ? `：${esc(upd.info.note)}` : ""}` : `有新的徵件資料（${when(upd.info.build)}）`}</span><button class="btn" type="button" data-update-now>現在更新</button>`;
  } else if (last && !last.seen) {
    kind = "done";
    html = `<span>${when(last.at)} 已更新${last.version !== last.from ? `到 ${esc(last.version)}` : ""}：${esc(RadarUpdate.summary(last))}</span><button class="btn" type="button" data-update-log>看改了什麼</button><button class="link" type="button" data-update-seen>知道了</button>`;
  } else if (upd.status === "ask") {
    kind = "ask";
    html = `<span>要自動更新的話，再允許一次。Chrome 問的時候選「每次造訪都允許」。</span><button class="btn" type="button" data-update-allow>允許自動更新</button>`;
  }
  const bar = document.getElementById("fresh");
  bar.hidden = !kind; bar.dataset.kind = kind; bar.innerHTML = html;
  if (state.view === "me") renderUpdates();
  if (remote && self.RadarUpdate) {
    const before = upd.info?.build;
    RadarUpdate.check(5 * 60e3).then(() => RadarUpdate.available()).then(i => { if (i?.build !== before) checkFresh(false); }).catch(() => {});
  }
}
function updateRow(u) {
  const li = (x, extra) => `<li>${byId[x.id] ? `<button class="link" type="button" data-update-open="${esc(x.id)}">${esc(x.title)}</button>` : esc(x.title)}${extra ? ` <span class="hint">${esc(extra)}</span>` : ""}</li>`;
  const part = (t, list, f) => list.length ? `<h4>${t} ${list.length}</h4><ul>${list.map(x => li(x, f(x))).join("")}</ul>` : "";
  return `<details class="up-item"${u === upd.log[0] ? " open" : ""}><summary><b>${when(u.at)}</b> ${u.version !== u.from ? `版本 ${esc(u.version)}，` : ""}${esc(RadarUpdate.summary(u))}</summary>
    ${u.note ? `<p>${esc(u.note)}</p>` : ""}${part("新增", u.added, x => x.deadline ? `${x.deadline} 截止` : "")}${part("異動", u.changed, x => x.why)}${part("移除", u.removed, () => "")}</details>`;
}
function renderUpdates() {
  const box = document.getElementById("updates");
  if (!box || !self.RadarUpdate) return;
  const S = {
    on: ["自動更新已開啟。Chrome 開著時會自己換好，換完通知你。", `<button class="btn ghost" type="button" data-update-off>關掉自動更新</button>`],
    ask: ["還要再允許一次。Chrome 問的時候選「每次造訪都允許」，之後就會自己更新。", `<button class="btn" type="button" data-update-allow>允許自動更新</button>`],
    none: ["還沒開啟自動更新。按下後選插件的 opencall-radar 資料夾，只要選一次。", `<button class="btn" type="button" data-update-allow>開啟自動更新</button>`],
    off: ["自動更新關著，有新版時只會在上方提醒。", `<button class="btn" type="button" data-update-allow>開啟自動更新</button>`]
  }[upd.status];
  box.innerHTML = `<div class="up-row"><p>${S[0]}</p>${S[1]}<button class="btn ghost" type="button" data-update-check>檢查更新</button></div>
    ${upd.log.length ? `<div class="up-log">${upd.log.map(updateRow).join("")}</div>` : `<p class="hint">之後每次更新，改了什麼都會列在這裡。</p>`}`;
}
async function markUpdatesSeen() {
  if (!upd.log.some(u => !u.seen)) return;
  await store.set("radarUpdates", upd.log.map(u => ({ ...u, seen: true })));
  checkFresh(false);
}
function showUpdates() { state.view = "me"; persist(); render(); renderUpdates(); scrollTo(0, 0); markUpdatesSeen(); }
async function updateNow() {
  if (upd.busy) return;
  upd.busy = true; upd.error = "";
  const bar = document.getElementById("fresh");
  try {
    const did = await RadarUpdate.now(() => { bar.innerHTML = `<span>更新中…</span>`; });
    if (did) {
      clearTimeout(saveTimer); await saveNow();
      if (await RadarUpdate.needsReload()) { await store.set("radarReopen", Date.now()); chrome.runtime.reload(); return; }
      await RadarUpdate.announce(); location.reload(); return;
    }
    toast("已經是最新版");
  } catch (e) { if (e.cancel) toast(e.message); else upd.error = e.message || "更新沒有完成"; }
  upd.busy = false; checkFresh(false);
}
async function allowUpdates() {
  try { await RadarUpdate.useFolder(); await store.set("radarAutoUpdate", true); toast("自動更新已開啟"); }
  catch (e) { toast(e.message || "沒有開啟"); }
  checkFresh(false);
}
async function checkUpdateNow() {
  try { await RadarUpdate.check(0); await checkFresh(false); if (!upd.info) toast("已經是最新版"); } catch (e) { toast("連不上 GitHub，等一下再試"); }
}
async function reloadApp() {
  clearTimeout(saveTimer); await saveNow();
  if (document.getElementById("fresh").dataset.kind === "app") { await store.set("radarReopen", Date.now()); chrome.runtime.reload(); }
  else location.reload();
}

// ───── 事件 ─────
document.addEventListener("click", e => {
  const el = e.target;
  const q = s => el.closest(s);
  let x;
  document.querySelectorAll(".more-f[open], .lmore[open]").forEach(d => { if (!d.contains(el)) d.open = false; });
  if (q("[data-backup-export]")) { exportFullBackup(); return; }
  if (q("[data-backup-import]")) { document.getElementById("backupFile")?.click(); return; }
  if ((x = q("[data-source-scan]"))) { startSourceScan(x.dataset.sourceScan); return; }
  if ((x = q("[data-source-auto]"))) {
    if (x.dataset.sourceAuto === "off") {
      state.autoScanEnabled = false;
      store.set("radarSourceAutoScan", false);
      try { chrome.alarms.clear("sourceScan"); } catch (_) {}
      renderReview(); toast("已關閉自動掃描");
    }
    return;
  }
  if ((x = q("[data-phase]"))) { state.phase = x.dataset.phase; state.selected = null; persist(); render(); window.scrollTo({ top: 0 }); return; }
  if ((x = q("[data-clear]"))) {
    if (x.dataset.clear === "fund") state.fundF = { src: "all", use: "all", mine: false };
    else { state.filters = { ...BLANK_FILTERS, for: state.filters.for }; state.q = ""; document.getElementById("q").value = ""; }
    state.selected = null; persist(); render(); return;
  }
  if (q("[data-reload]")) { reloadApp(); return; }
  if (q("[data-update-now]")) { updateNow(); return; }
  if (q("[data-update-allow]")) { allowUpdates(); return; }
  if (q("[data-update-off]")) { store.set("radarAutoUpdate", false).then(() => checkFresh(false)); return; }
  if (q("[data-update-check]")) { checkUpdateNow(); return; }
  if (q("[data-update-log]")) { showUpdates(); return; }
  if (q("[data-update-seen]")) { markUpdatesSeen(); return; }
  if (q("[data-update-dismiss]")) { upd.error = ""; checkFresh(false); return; }
  if ((x = q("[data-update-open]"))) { openDetail(x.dataset.updateOpen); return; }
  if (q("#topOnly")) { state.filters.onlyTop = !state.filters.onlyTop; state.selected = null; persist(); render(); return; }
  if ((x = q("[data-ftype]"))) { state.filters.type = x.dataset.ftype; state.selected = null; persist(); render(); return; }
  if (q("[data-pic=reload]")) { fetchPicter(true); return; }
  if ((x = q("[data-fsrc]"))) { state.fundF.src = x.dataset.fsrc; persist(); render(); return; }
  if ((x = q("[data-mode]"))) { state.filters.for = x.dataset.mode; state.selected = null; persist(); render(); return; }
  if ((x = q("[data-goview]"))) { if(document.getElementById("detail").open)document.getElementById("detail").close();state.view = x.dataset.goview; persist(); render(); window.scrollTo({ top: 0 }); return; }
  if ((x = q(".views button"))) { state.view = x.dataset.view; persist(); render(); window.scrollTo({ top: 0 }); return; }
  if ((x = q("#density button"))) { state.density = x.dataset.d; persist(); render(); return; }
  if (q("#shareToggle")) { state.share = !state.share; render(); return; }
  if (q("#shareClose")) { state.share = false; render(); return; }
  if (q("#shareClear")) { state.shareSel.clear(); render(); return; }
  if (q("#shareCopy")) {
    if (!state.shareSel.size) { toast("先勾選要分享的項目"); return; }
    copyText(shareText([...state.shareSel]), `已複製 ${state.shareSel.size} 筆，可以直接貼給對方`); return;
  }
  if ((x = q("[data-sharesel]"))) { e.stopPropagation(); return; }
  if ((x = q("[data-copyone]"))) { copyText(shareText([x.dataset.copyone]), "已複製，可以直接貼給對方"); return; }
  if ((x = q("[data-act]"))) {
    if (x.dataset.act === "ics") exportIcs();
    if (x.dataset.act === "copytrack") copyText(shareText(Object.keys(P().tracked)), "已複製全部追蹤項目");
    return;
  }
  if ((x = q("[data-track]"))) { e.stopPropagation(); toggleTrack(x.dataset.track); rerenderKeepDetail(x.dataset.track); return; }
  if ((x = q("[data-untrack]"))) { delete P().tracked[x.dataset.untrack]; persist(); render(); return; }
  if ((x = q("[data-hide]"))) {
    const id = x.dataset.hide, h = P().hidden;
    const i = h.indexOf(id);
    if (i >= 0) { h.splice(i, 1); toast("已取消隱藏"); }
    else { h.push(id); toast("已隱藏，可到「設定」找回"); if (state.selected === id) state.selected = null; }
    persist(); document.getElementById("detail").close(); render(); return;
  }
  if ((x = q("[data-open]"))) { openDetail(x.dataset.open); return; }
  if (q("[data-inbox-handoff]")) {
    const items = state.inbox.filter(z => z.status === "pending" && !z.sentAt).sort((a, b) => !!b.updateOf - !!a.updateOf || (a.deadline || "9").localeCompare(b.deadline || "9")).slice(0, HANDOFF_MAX);
    const catLabel = Object.fromEntries(INBOX_CATEGORIES);
    const text = `請幫我查證這 ${items.length} 筆徵件雷達線索：逐筆回主辦方官網核對，符合收錄原則的加進雷達，不符合的列出原因。\n\n` + items.map((z, i) =>
      `${i + 1}. ${z.title}\n   ${z.url||"待反查官網"}\n   ${[catLabel[z.category], `來源 ${z.channel||sourceName(z.sourceId)}`, z.deadline ? `待核對截止 ${z.deadlines?.join("、")||z.deadline}` : "", z.updateOf ? `可能是 ${z.updateOf} 的新一屆或改期` : ""].filter(Boolean).join("｜")}${z.note && z.discoveredBy!=="import" ? `\n   線索摘要：${z.note}` : ""}`).join("\n");
    const now = new Date().toISOString();
    items.forEach(z => { z.sentAt = now; });
    inboxSave(); copyText(text, `已複製 ${items.length} 筆，貼到跟 Claude 的對話就可以`); renderReview(); return;
  }
  if (q("[data-inbox-clearsent]")) {
    const items = state.inbox.filter(z => z.status === "pending" && z.sentAt);
    items.forEach(z => { z.status = "excluded"; z.updatedAt = iso(new Date()); });
    inboxSave(); render(); toast(`已收起 ${items.length} 筆，之後掃到同樣的不會再出現`); return;
  }
  if ((x = q("[data-feed-remove]"))) {
    state.feeds = state.feeds.filter(f => f.id !== x.dataset.feedRemove);
    store.set("radarCustomFeeds", state.feeds); renderReview(); toast("已移除這個快訊"); return;
  }
  if (q("[data-inbox-export]")) {
    const verified = state.inbox.filter(z => z.status === "verified").map(({ title, url, category, sourceId, note, createdAt, updatedAt }) => ({ title, url, category, sourceId, note, createdAt, updatedAt }));
    copyText(JSON.stringify(verified, null, 2), `已複製 ${verified.length} 筆查核資料 JSON`); return;
  }
  if ((x = q("[data-inbox-action]"))) {
    const item = state.inbox.find(z => z.id === x.dataset.inboxId);
    if (!item) return;
    const action = x.dataset.inboxAction;
    if (action === "edit" || action === "cancel") { state.editLead = action === "edit" ? item.id : null; renderReview(); return; }
    if (action === "remove") state.inbox = state.inbox.filter(z => z.id !== item.id);
    else if (["verify", "exclude", "pending"].includes(action)) { item.status = action === "verify" ? "verified" : action; item.updatedAt = iso(new Date()); }
    inboxSave(); renderReview(); document.getElementById("reviewCount").textContent = state.inbox.filter(z => z.status === "pending").length || "";
    toast(action === "remove" ? "已刪除線索" : action === "exclude" ? "不要這筆，之後掃到也不會再出現" : "已放回待查"); return;
  }
  if ((x = q("[data-month]"))) { const [yy, mm] = x.dataset.month.split(",").map(Number); state.cal = { y: yy, m: mm }; render(); return; }
  if ((x = q("[data-cal]"))) {
    const step = Number(x.dataset.cal), t = startOfToday();
    if (step === 0) state.cal = { y: t.getFullYear(), m: t.getMonth() };
    else { const d = new Date(state.cal.y, state.cal.m + step, 1); state.cal = { y: d.getFullYear(), m: d.getMonth() }; }
    render(); return;
  }
  if (q("a, button, input, select, textarea, summary, label")) {
    const dlg = document.getElementById("detail");
    if (q("[data-close]")) dlg.close();
    return;
  }
  if ((x = q("[data-sel]")) || (x = q(".lcol [data-card]"))) { select(x.dataset.sel || x.dataset.card); return; }
  const dlg = document.getElementById("detail");
  if (el === dlg) dlg.close();
});

document.addEventListener("change", e => {
  if (e.target.id === "backupFile") {
    const file = e.target.files?.[0];
    importFullBackup(file);
    e.target.value = "";
  }
});

document.addEventListener("submit", e => {
  const id = e.target.dataset?.leadEdit; if (!id) return;
  e.preventDefault();
  const item = state.inbox.find(z => z.id === id); if (!item) return;
  const fd = new FormData(e.target), raw = String(fd.get("url") || "").trim(), url = OpenCallScanner.cleanClipUrl(raw);
  if (raw && !url) { toast("網址格式不對"); return; }
  const ds = [...new Set(String(fd.get("dates") || "").split(/[,，、\s]+/).filter(Boolean).map(d => d.replace(/[/.]/g, "-").replace(/-(\d)(?=-|$)/g, "-0$1")))].sort();
  if (ds.some(d => !/^20\d\d-\d\d-\d\d$/.test(d) || iso(parseDate(d)) !== d)) { toast("日期寫成 2027-03-15"); return; }
  Object.assign(item, { title: String(fd.get("title")).trim().slice(0, 180), url, localOnly: !url, deadlines: ds, deadline: ds.find(d => daysLeft(d) >= 0) || ds.at(-1) || "", rounds: OpenCallScanner.roundsFor(item.note, ds), status: "pending", sentAt: null });
  state.editLead = null; inboxSave(); renderReview(); toast("已儲存");
});
document.addEventListener("submit", e => {
  if (e.target.id === "feedForm") {
    e.preventDefault();
    const fd = new FormData(e.target), name = String(fd.get("name") || "").trim(), url = String(fd.get("url") || "").trim();
    if (!name || !FEED_RE.test(url)) { toast("網址要是 Google 快訊的 RSS，開頭是 https://www.google.com/alerts/feeds/"); return; }
    if (state.feeds.some(f => f.url === url)) { toast("這個快訊已經加過了"); return; }
    state.feeds.push({ id: `feed-${Date.now().toString(36)}`, name: `Google 快訊：${name}`, url });
    store.set("radarCustomFeeds", state.feeds); renderReview(); toast("已加入，下次掃描會一起讀"); return;
  }
  if (e.target.id !== "inboxForm") return;
  e.preventDefault();
  const fd = new FormData(e.target);
  const title = String(fd.get("title") || "").trim();
  const url = safeHttpUrl(fd.get("url"));
  if (!title || !url) { toast("請填寫名稱與有效網址"); return; }
  const timing=OpenCallScanner.timing(title+" "+(fd.get("note")||""));
  const hit=OpenCallScanner.matchKnown({title,url,...timing},[...data,...funds,...PICTER],state.inbox);
  if(hit?.known){toast("這筆已經在雷達或線索裡");return;}
  const item = {
    id: `inbox-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
    createdAt: iso(new Date()), title, url, ...timing,updateOf:hit?.update?.id||"",revised:!!hit?.revised,
    category: String(fd.get("category") || "photo"), sourceId: String(fd.get("sourceId") || ""),
    note: String(fd.get("note") || "").trim(), status: "pending"
  };
  state.inbox.unshift(item); inboxSave(); renderReview();
  document.getElementById("reviewCount").textContent = state.inbox.filter(x => x.status === "pending").length || "";
  toast("已加入線索");
});

document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.matches("[data-sel]")) select(e.target.dataset.sel);
  if (["ArrowDown", "ArrowUp", "j", "k"].includes(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest("input, select, textarea, dialog, summary")) {
    if (step(e.key === "ArrowDown" || e.key === "j" ? 1 : -1)) e.preventDefault();
  }
});

document.addEventListener("change", e => {
  const el = e.target, d = el.dataset;
  const filt = { fRegion: "region" };
  if (filt[el.id]) { state.filters[filt[el.id]] = el.value; state.selected = null; persist(); render(); return; }
  if (["onlyStar", "onlyFree", "onlyDirect", "hideSelf", "onlyPicter", "hideAny"].includes(el.id)) { state.filters[el.id] = el.checked; persist(); render(); return; }
  if (el.id === "sort") { state.sort = el.value; persist(); render(); return; }
  if (el.id === "notifyToggle") { state.notify = el.checked; persist(); return; }
  if (el.id === "notifyUpdateToggle") { upd.notify = el.checked; store.set("radarNotifyUpdate", el.checked); return; }
  if (el.id === "notifyNewToggle") { state.notifyNew = el.checked; persist(); return; }
  if (el.id === "fundUse") { state.fundF.use = el.value; persist(); render(); return; }
  if (el.id === "fundMine") { state.fundF.mine = el.checked; persist(); render(); return; }
  if (d.sharesel) { el.checked ? state.shareSel.add(d.sharesel) : state.shareSel.delete(d.sharesel); updateShareBar(); return; }
  if (d.status) { P().tracked[d.status].status = el.value; persist(); render(); return; }
  if (d.result !== undefined && el.matches("select")) { P().tracked[d.result].result = el.value; persist(); render(); return; }
  if (d.check) {
    const t = P().tracked[d.check], set = new Set(t.done || []);
    el.checked ? set.add(el.value) : set.delete(el.value);
    t.done = [...set]; persist(); render(); return;
  }
  if (d.prof) {
    if(["printDays","shipDays"].includes(d.prof)&&el.value)el.value=Math.min(180,Math.max(0,Math.round(+el.value||0)));
    P()[d.prof] = el.type === "checkbox" ? el.checked : el.value;
    if(["shipDays","printDays"].includes(d.prof))refreshSnaps();
    if (d.prof === "residence") { const mv = document.querySelector('[data-prof="moveMonth"]')?.closest("label"); if (mv) mv.hidden = el.value === "tw"; }
    persist(); toast("已套用"); return;
  }
});

document.addEventListener("input", e => {
  const d = e.target.dataset;
  if (e.target.id === "q") { state.q = e.target.value.trim(); state.selected = null; render(); return; }
  if (d.mat) { P().materials[d.mat] = e.target.value; persist(); updateCounts(); return; }
  if (d.note) { P().tracked[d.note].note = e.target.value; persist(); }
  for (const k of ["cost", "grant"]) if (d[k] !== undefined && P().tracked[d[k]]) {
    const v = e.target.value === "" ? null : Math.max(0, Number(e.target.value) || 0);
    P().tracked[d[k]][k] = v; persist();
    const b = document.getElementById("budget"); if (b) b.innerHTML = budgetHtml();
  }
});

// 固定列高度給分組標題與右側面板用
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--bar-h", document.getElementById("bar").offsetHeight + "px");
}).observe(document.getElementById("bar"));
wide.addEventListener("change", () => ["list", "fund"].includes(state.view) && render());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  if (!["me", "review", "track"].includes(state.view)) render();
  checkFresh();
});

// 右鍵存線索或背景掃描寫入時，開著的頁面同步更新，避免用舊清單蓋掉
try {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.radarUpdates) checkFresh(false);
    if(area==="local"&&changes.radarSourceScanStats?.newValue){
      state.sourceStats=changes.radarSourceScanStats.newValue;
      if (state.view === "review" && !state.scanning) renderReview();
    }
    if (area !== "local" || !changes.radarInbox) return;
    const next = changes.radarInbox.newValue;
    if (!Array.isArray(next) || JSON.stringify(next) === JSON.stringify(state.inbox)) return;
    state.inbox = next.filter(x => x && x.title && (safeHttpUrl(x.url)||(x.localOnly===true&&!x.url)) && INBOX_STATUS[x.status]);
    document.getElementById("reviewCount").textContent = state.inbox.filter(x => x.status === "pending").length || "";
    if (state.view === "review" && !document.activeElement?.closest?.("#inboxForm")) renderReview();
  });
} catch (e) {}

// ───── 啟動：讀取設定、舊資料搬家 ─────
// 存檔裡看不懂的值改回預設，避免清單莫名變空
function tidyState() {
  const pick = (v, ok, d) => ok.includes(v) ? v : d, obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const f = obj(state.filters);
  state.filters = Object.fromEntries(Object.entries(BLANK_FILTERS).map(([k, d]) => [k, typeof d === "boolean" ? f[k] === true : f[k]]));
  state.filters.type = pick(f.type, ["all", ...TYPE_ORDER], "all");
  state.filters.for = pick(f.for, ["all", "photo", "curator"], "all");
  state.filters.region = pick(f.region, ["all", "tw", "asia", "eu", "global"], "all");
  state.view = pick(state.view, VIEWS, "list");
  state.sort = pick(state.sort, ["date", "fit"], "date");
  state.density = pick(state.density, ["compact", "full"], "compact");
  const ff = obj(state.fundF);
  state.fundF = { src: pick(ff.src, SRC.map(x => x[0]), "all"), use: pick(ff.use, ["all", ...Object.keys(USES)], "all"), mine: ff.mine === true };
  const me = state.me;
  me.residence = pick(me.residence, RESIDENCE.map(x => x[0]), "tw");
  for(const k of ["shipDays","printDays"])me[k]=Math.max(0,Math.min(180,Math.round(+me[k]||0)));
  me.studentLevel=pick(me.studentLevel,["unknown","bachelor","master","phd","candidate"],"unknown");
  me.moveMonth = /^\d{4}-\d{2}$/.test(me.moveMonth || "") ? me.moveMonth : "";
  me.birthYear = +me.birthYear >= 1920 && +me.birthYear <= 2015 ? String(me.birthYear) : "";
  me.hidden = Array.isArray(me.hidden) ? me.hidden : [];
  me.tracked = Object.fromEntries(Object.entries(obj(me.tracked)).filter(([id, t]) => t && typeof t === "object" && (byId[id] || t.snap?.title)));
  for (const t of Object.values(me.tracked)) if (!Array.isArray(t.done)) t.done = [];
}
(async () => {
  const saved = await store.get("radar");
  if (saved) {
    if (saved.view) state.view = saved.view;
    if (saved.filters) Object.assign(state.filters, saved.filters);
    if (saved.sort) state.sort = saved.sort;
    if (saved.phase === "est") state.phase = "est";
    if (saved.v === 3 && saved.ui === 2 && saved.density) state.density = saved.density; // 1.3 起預設左右分欄
    if (saved.notify !== undefined) state.notify = saved.notify;
    if (saved.notifyNew !== undefined) state.notifyNew = saved.notifyNew;
    if (saved.fundF) Object.assign(state.fundF, saved.fundF);
    if (saved.v === 3 && saved.me) {
      Object.assign(state.me, saved.me);
      state.me.materials = { ...blankMaterials(), ...(saved.me.materials || {}) };
    } else if (saved.v === 2 && saved.profiles) {
      // 0.6 版的兩人資料合併
      const yy = saved.profiles.yy || {}, tm = saved.profiles.tammy || {};
      Object.assign(state.me, { residence: yy.residence ?? "nl", student: yy.student ?? true, photobook: yy.photobook ?? true });
      state.me.materials = { ...blankMaterials(), ...(yy.materials || {}) };
      state.me.tracked = { ...(tm.tracked || {}), ...(yy.tracked || {}) };
      state.me.hidden = [...new Set([...(yy.hidden || []), ...(tm.hidden || [])])];
    } else {
      // 更早的單人資料
      if (saved.profile) Object.assign(state.me, { residence: saved.profile.residence ?? "nl", student: saved.profile.student ?? true, photobook: saved.profile.photobook ?? true });
      if (saved.materials) Object.assign(state.me.materials, saved.materials);
      if (saved.tracked) for (const [id, t] of Object.entries(saved.tracked)) state.me.tracked[ID_MIGRATE[id] || id] = t;
    }
  }
  tidyState();
  // 從通知點進來：?open=id 或 ?view=week
  const params = new URLSearchParams(location.search);
  if (VIEWS.includes(params.get("view"))) state.view = params.get("view");
  const inbox = await store.get("radarInbox");
  state.inbox = Array.isArray(inbox) ? inbox.filter(x => x && x.title && (safeHttpUrl(x.url)||(x.localOnly===true&&!x.url)) && INBOX_STATUS[x.status]) : [];
  const sourceStats = await store.get("radarSourceScanStats");
  state.sourceStats = sourceStats && typeof sourceStats === "object" ? sourceStats : {};
  state.autoScanEnabled = (await store.get("radarSourceAutoScan")) === true;
  const feeds = await store.get("radarCustomFeeds");
  state.feeds = Array.isArray(feeds) ? feeds.filter(f => f && f.id && f.name && FEED_RE.test(f.url || "")) : [];
  const pl = await store.get("picterLive");
  if (pl?.items?.length) Object.assign(state.pic, { live: pl.items, at: pl.at });
  if (!Array.isArray(state.me.seen)) state.me.seen = [...data, ...funds].map(o => o.id);
  await Orgs.init();
  upd.notify = await store.get("radarNotifyUpdate");
  await readUpdates();
  refreshSnaps();
  persist();
  render();
  if (params.get("updates")) showUpdates(); else checkFresh();
  const openId = params.get("open");
  if (openId && byId[openId]) {
    if (byId[openId].isFund) openDetail(openId);
    else { state.view = "list"; state.phase = byId[openId].status === "estimated" ? "est" : "open"; state.selected = openId; render(); select(openId); }
  }
})();
