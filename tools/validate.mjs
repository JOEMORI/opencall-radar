// 檢查 data.js、funding.js、picter.js 格式，通過後產生 data.json（給背景通知讀最新資料）
// 用法：node tools/validate.mjs path/to/data.js（funding.js、data.json 在同一個資料夾）
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const file = process.argv[2] || new URL("../data.js", import.meta.url).pathname;
const dir = path.dirname(path.resolve(file));
const fundFile = path.join(dir, "funding.js");
const picterFile = path.join(dir, "picter.js");
const ctx = { self: {} };
vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx);
if (fs.existsSync(fundFile)) vm.runInNewContext(fs.readFileSync(fundFile, "utf8"), ctx);
if (fs.existsSync(picterFile)) vm.runInNewContext(fs.readFileSync(picterFile, "utf8"), ctx);
const list = ctx.self.OPPORTUNITIES;
const FX = ctx.self.FX || {};
const errs = [];

const TYPES = ["residency", "opencall", "venue", "award", "grant", "workshop", "photobook"];
const FORS = ["photo", "curator"];
const REGIONS = ["tw", "ea", "sea", "sa", "eu", "global"];
const FEES = ["free", "paid", "unknown"];
const ELIG = ["yes", "eu", "nl", "org", "check"];
// 新增國家時，page.js 的 COUNTRY 也要加
const COUNTRIES = ["BR", "TW","JP","KR","CN","HK","MO","MY","SG","KH","TH","ID","PH","VN","IN","NP","BD","LK",
  "FR","DE","NL","PL","GB","IT","ES","BE","PT","AT","CH","SI","GR","CY","CZ","DK","SE","NO","FI","IE","BG","CA","US","EU","WW"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

if (!Array.isArray(list)) errs.push("OPPORTUNITIES 不是陣列");
if (!DATE.test(ctx.self.DATA_UPDATED || "")) errs.push("DATA_UPDATED 格式錯誤");
if (!FX.EUR || !FX.USD) errs.push("FX 匯率缺 EUR 或 USD");

const validTz = tz => { try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; } };

const ids = new Set();
for (const o of list || []) {
  const p = `[${o.id}]`;
  if (o.amount && (typeof o.amount !== "string" || o.amount.length > 16 || !(o.gives || []).includes("money"))) errs.push(`${p} amount 要是 16 字以內的短句，而且 gives 要有 money`);
  if (o.nat && !["tw", "tw-res", "any", "some", "check"].includes(o.nat)) errs.push(`${p} 未知的國籍限制 nat：${o.nat}`);
  if (o.nat === "some" && !o.natNote) errs.push(`${p} nat 是 some 要寫 natNote`);
  if (!o.nat && (o.country === "TW" || /中華民國國籍|[臺台]灣籍/.test(o.eligibility || ""))) errs.push(`${p} 台灣或限台灣籍的項目要標 nat`);
  if(o.studentRule&&!["candidate","phd","during","graduate","check","none"].includes(o.studentRule))errs.push(`${p} 未知的學生資格規則`);
  if(o.briefUrl&&!/^https:\/\//.test(o.briefUrl))errs.push(`${p} 簡章需使用 HTTPS`);
  if(o.round && (!o.seriesId||!Number.isInteger(o.round)||o.round<1))errs.push(`${p} 缺系列或輪次格式錯誤`);
  if(o.deadline && DATE.test(o.deadline) && (!Number.isFinite(Date.parse(o.deadline)) || new Date(o.deadline).toISOString().slice(0,10)!==o.deadline))errs.push(`${p} 不存在的日期`);
  if (!o.id || ids.has(o.id)) errs.push(`${p} id 缺少或重複`);
  ids.add(o.id);
  for (const k of ["title", "org", "place", "offers", "eligibility", "url"])
    if (!o[k] || typeof o[k] !== "string") errs.push(`${p} 缺 ${k}`);
  if (!TYPES.includes(o.type)) errs.push(`${p} type 不合法：${o.type}`);
  if (!Array.isArray(o.for) || !o.for.length || o.for.some(f => !FORS.includes(f))) errs.push(`${p} for 不合法：只允許 photo / curator`);
  if (!REGIONS.includes(o.region)) errs.push(`${p} region 不合法：${o.region}`);
  if (!COUNTRIES.includes(o.country)) errs.push(`${p} country 不在清單：${o.country}`);
  if (!FEES.includes(o.fee)) errs.push(`${p} fee 不合法：${o.fee}`);
  if (o.feeAmount != null && (typeof o.feeAmount !== "number" || !FX[o.feeCurrency])) errs.push(`${p} feeAmount 需為數字且 feeCurrency 要在 FX 裡`);
  if (![1, 2, 3].includes(o.prestige)) errs.push(`${p} prestige 需為 1–3`);
  if (!["open", "estimated"].includes(o.status)) errs.push(`${p} status 不合法`);
  if (!ELIG.includes(o.twEligible)) errs.push(`${p} twEligible 不合法：${o.twEligible}（台灣籍不能申請的不要收）`);
  if (o.twEligible !== "yes" && !o.twNote) errs.push(`${p} twEligible 不是 yes 時需寫 twNote`);
  if (o.status === "open" && !DATE.test(o.deadline || "")) errs.push(`${p} open 項目需有 deadline`);
  if (o.deadline != null && !DATE.test(o.deadline)) errs.push(`${p} deadline 格式錯誤`);
  if (o.dueTime && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(o.dueTime)) errs.push(`${p} dueTime 需為 HH:MM`);
  if (o.dueTime && !o.tz) errs.push(`${p} 有 dueTime 也要有 tz`);
  if (o.tz && !validTz(o.tz)) errs.push(`${p} tz 不是有效時區：${o.tz}`);
  for (const k of ["added", "changed", "checked"]) if (o[k] && !DATE.test(o[k])) errs.push(`${p} ${k} 格式錯誤`);
  for (const k of ["periodFrom", "periodTo", "results"]) if (o[k] && !/^\d{4}-\d{2}(-\d{2})?$/.test(o[k])) errs.push(`${p} ${k} 要是 YYYY-MM 或 YYYY-MM-DD`);
  if (o.periodTo && !o.periodFrom) errs.push(`${p} 有 periodTo 也要有 periodFrom`);
  if (o.periodFrom && o.periodTo && o.periodTo.slice(0, 7) < o.periodFrom.slice(0, 7)) errs.push(`${p} periodTo 早於 periodFrom`);
  if (o.opensEst && !/^\d{4}-\d{2}$/.test(o.opensEst)) errs.push(`${p} opensEst 要是 YYYY-MM`);
  if (!Array.isArray(o.gives) || o.gives.some(g => !["money", "stay", "travel", "studio", "show", "publish"].includes(g))) errs.push(`${p} gives 要是陣列，只能填 money / stay / travel / studio / show / publish，都沒有就填 []`);
  if (o.photocur !== undefined && o.photocur !== true) errs.push(`${p} photocur 只填 true，不是就不要寫`);
  if (o.photocur && !o.for.includes("curator")) errs.push(`${p} photocur 的 for 要有 curator`);
  if (o.anyMedium !== undefined && o.anyMedium !== true) errs.push(`${p} anyMedium 只填 true，不是就不要寫`);
  if (o.changed && !o.changeNote) errs.push(`${p} 有 changed 也要寫 changeNote`);
  if (o.selfFunded && (o.costAmount == null || !FX[o.costCurrency] || !o.costNote)) errs.push(`${p} 自費駐村需有 costAmount、costCurrency、costNote`);
  if (o.source && o.source !== "picter") errs.push(`${p} source 目前只接受 picter`);
  if (!Array.isArray(o.requirements)) errs.push(`${p} requirements 需為陣列`);
  else if (!o.requirements.length && !o.reqNote) errs.push(`${p} requirements 空白時需寫 reqNote`);
  if (!/^https?:\/\//.test(o.url || "")) errs.push(`${p} url 需為完整網址`);
}

// ───── 補助 funding.js ─────
const funding = ctx.self.FUNDING || [];
const USES = ["create", "exhibit", "travel", "residency", "research", "publish", "curate", "study", "living"];
const FSTATUS = ["open", "estimated", "rolling"];
if (!Array.isArray(funding)) errs.push("FUNDING 不是陣列");
for (const f of funding) {
  const p = `[補助 ${f.id}]`;
  if (!f.id || ids.has(f.id)) errs.push(`${p} id 缺少或與其他項目重複`);
  if (f.nat && !["tw", "tw-res", "any", "some", "check"].includes(f.nat) || !f.nat && f.country === "TW") errs.push(`${p} 台灣的補助要標國籍限制 nat`);
  ids.add(f.id);
  for (const k of ["title", "org", "amount", "offers", "eligibility", "url"])
    if (!f[k] || typeof f[k] !== "string") errs.push(`${p} 缺 ${k}`);
  if (!FSTATUS.includes(f.status)) errs.push(`${p} status 需為 open / estimated / rolling`);
  if (!COUNTRIES.includes(f.country)) errs.push(`${p} country 不在清單：${f.country}`);
  if (!REGIONS.includes(f.region)) errs.push(`${p} region 不合法`);
  if (!Array.isArray(f.uses) || !f.uses.length || f.uses.some(u => !USES.includes(u))) errs.push(`${p} uses 不合法`);
  if (!Array.isArray(f.for) || !f.for.length || f.for.some(x => !FORS.includes(x))) errs.push(`${p} for 不合法：只允許 photo / curator`);
  if (!ELIG.includes(f.twEligible)) errs.push(`${p} twEligible 不合法`);
  if (f.twEligible !== "yes" && !f.twNote) errs.push(`${p} twEligible 不是 yes 時需寫 twNote`);
  if (f.status === "rolling") { if (f.deadline || f.rounds) errs.push(`${p} rolling 不填 deadline 或 rounds`); if (!f.lead) errs.push(`${p} rolling 要寫 lead`); }
  if (f.rounds) {
    if (!Array.isArray(f.rounds) || !f.rounds.length) errs.push(`${p} rounds 需為非空陣列`);
    for (const r of f.rounds || []) {
      if (!DATE.test(r.deadline || "")) errs.push(`${p} rounds 的 deadline 格式錯誤`);
      for (const k of ["opens", "starts"]) if (r[k] && !DATE.test(r[k])) errs.push(`${p} rounds 的 ${k} 格式錯誤`);
    }
    const ds = (f.rounds || []).map(r => r.deadline);
    if (ds.join() !== [...ds].sort().join()) errs.push(`${p} rounds 要依截止日排序`);
    if (f.status === "estimated" && (f.rounds || []).some(r => !r.est)) errs.push(`${p} estimated 的 rounds 每期都要 est: true`);
  } else if (f.status !== "rolling") {
    if (f.status === "open" && !DATE.test(f.deadline || "")) errs.push(`${p} open 需有 deadline 或 rounds`);
    if (f.deadline != null && !DATE.test(f.deadline)) errs.push(`${p} deadline 格式錯誤`);
    if (f.status === "estimated" && !f.estNote) errs.push(`${p} estimated 要寫 estNote`);
  }
  if (f.opens && !DATE.test(f.opens)) errs.push(`${p} opens 格式錯誤`);
  if (f.dueTime && !f.tz) errs.push(`${p} 有 dueTime 也要有 tz`);
  if (f.tz && !validTz(f.tz)) errs.push(`${p} tz 無效`);
  if (f.amountMax != null && (typeof f.amountMax !== "number" || !FX[f.amountCurrency])) errs.push(`${p} amountMax 需為數字且 amountCurrency 在 FX 裡`);
  if (f.pairs && (!Array.isArray(f.pairs.types) || !Array.isArray(f.pairs.for) || !["abroad", "eu-other", "any"].includes(f.pairs.where))) errs.push(`${p} pairs 格式錯誤`);
  if (!Array.isArray(f.requirements)) errs.push(`${p} requirements 需為陣列`);
  else if (!f.requirements.length && !f.reqNote) errs.push(`${p} requirements 空白時需寫 reqNote`);
  for (const k of ["added", "changed", "checked"]) if (f[k] && !DATE.test(f[k])) errs.push(`${p} ${k} 格式錯誤`);
  if (f.changed && !f.changeNote) errs.push(`${p} 有 changed 也要寫 changeNote`);
  if (![1, 2, 3].includes(f.prestige)) errs.push(`${p} prestige 需為 1–3`);
  if (!/^https?:\/\//.test(f.url || "")) errs.push(`${p} url 需為完整網址`);
}

// ───── Picter picter.js ─────
const picter = ctx.self.PICTER || [];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const UTC = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}Z$/;
if (!Array.isArray(picter)) errs.push("PICTER 不是陣列");
if (!DATE.test(ctx.self.PICTER_CHECKED || "")) errs.push("PICTER_CHECKED 格式錯誤");
const pids = new Set(), radarUsed = new Set();
for (const x of picter) {
  const p = `[Picter ${x.title || x.id}]`;
  if (!UUID.test(x.id || "") || pids.has(x.id)) errs.push(`${p} id 需為 quickInfo 的 UUID 且不能重複`);
  pids.add(x.id);
  if (!x.title) errs.push(`${p} 缺 title`);
  if (!["open", "upcoming"].includes(x.status)) errs.push(`${p} status 只能是 open 或 upcoming（已截止的直接刪掉）`);
  if (x.status === "open" && !UTC.test(x.due || "")) errs.push(`${p} open 需有 due（UTC，例如 2026-11-23T22:59Z）`);
  if (x.status === "upcoming" && x.opens && !UTC.test(x.opens)) errs.push(`${p} opens 格式需為 UTC`);
  if (!x.fee) errs.push(`${p} 缺 fee`);
  if (x.radar && x.skip) errs.push(`${p} radar 與 skip 只能填一個`);
  if (x.radar && !ids.has(x.radar)) errs.push(`${p} radar 指到不存在的 id：${x.radar}`);
  if (x.radar) radarUsed.add(x.radar);
}
for (const o of list || []) if (o.source === "picter" && o.status === "open" && !radarUsed.has(o.id) && o.deadline >= new Date().toISOString().slice(0, 10))
  console.log(`提醒：[${o.id}] 標了 source: "picter" 但 picter.js 沒有對應，若已不在 Picter 列表可忽略`);

// ───── 資料來源 SOURCES ─────
const sources = ctx.self.SOURCES || [];
const sids = new Set();
for (const x of sources) {
  const p = `[來源 ${x.name || x.id}]`;
  if (!x.id || sids.has(x.id)) errs.push(`${p} id 缺少或重複`);
  sids.add(x.id);
  if (!x.name) errs.push(`${p} 缺 name`);
  if (!["tw", "asia", "global", "eu"].includes(x.region)) errs.push(`${p} region 只能是 tw / asia / global / eu`);
  if (!["hub", "platform", "org", "fund", "book"].includes(x.kind)) errs.push(`${p} kind 只能是 hub / platform / org / fund / book`);
  if (!["core", "rotate", "scan", "dir"].includes(x.tier)) errs.push(`${p} tier 只能是 core / rotate / scan / dir`);
  if (x.repost !== undefined && x.repost !== true) errs.push(`${p} repost 只填 true`);
  if (!["mon", "thu"].includes(x.cadence)) errs.push(`${p} cadence 只能是 mon 或 thu`);
  if (x.checked && !DATE.test(x.checked)) errs.push(`${p} checked 格式錯誤`);
  if (!/^https:\/\//.test(x.url || "") && x.id !== "user") errs.push(`${p} url 應為 HTTPS 完整網址`);
  if (!Array.isArray(x.tags) || !x.tags.length || x.tags.some(t => !["photo", "curator", "photobook", "residency", "photocur"].includes(t))) errs.push(`${p} tags 只允許 photo / photocur / curator / photobook / residency`);
  if (x.defaultCategory && !["photo", "curator", "photobook", "residency", "photocur"].includes(x.defaultCategory)) errs.push(`${p} defaultCategory 不合法`);
  if(x.watchUrl && new URL(x.watchUrl).origin!==new URL(x.url).origin)errs.push(`${p} 專案監看頁應與來源同網域`);
  if(x.home && new URL(x.home).protocol!=="https:")errs.push(`${p} 首頁必須使用 HTTPS`);
  if (x.scanMethod && !["directory", "official", "platform", "website", "rss", "api", "manual"].includes(x.scanMethod)) errs.push(`${p} scanMethod 不合法：${x.scanMethod}`);
}
const manifestFile = path.join(dir, "manifest.json");
if (fs.existsSync(manifestFile)) {
  let manifest;
  try { manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8")); }
  catch { errs.push("manifest.json 不是有效 JSON"); }
  if (manifest) {
    if (manifest.manifest_version !== 3) errs.push("manifest 必須使用 Manifest V3");
    if (!(manifest.optional_host_permissions || []).includes("https://*/*")) errs.push("optional_host_permissions 要有 https://*/*（使用時仍逐站詢問）");
    if ((manifest.host_permissions || []).some(x => x !== "https://submit.picter.com/*")) errs.push("host_permissions 不可以加其他網站");
  }
}
for (const o of [...(list || []), ...(ctx.self.FUNDING || [])]) if (o.via && !sids.has(o.via)) errs.push(`[${o.id}] via 指到不存在的來源：${o.via}`);
const unscannedSrc = sources.filter(x => x.readable !== false && !x.checked);
const staleSrc = sources.filter(x => x.readable !== false && x.checked && (Date.now() - Date.parse(x.checked)) / 864e5 > 14);
if (unscannedSrc.length) console.log(`提醒：${unscannedSrc.length} 個來源尚無查核日期：${unscannedSrc.map(x => x.id).join("、")}`);
if (staleSrc.length) console.log(`提醒：${staleSrc.length} 個來源超過 14 天未重新查核：${staleSrc.map(x => x.id).join("、")}`);

const open = (list || []).filter(o => o.status === "open").length;
if (errs.length) {
  console.log("驗證失敗：\n" + errs.join("\n"));
  process.exit(1);
}
const out = path.join(dir, "data.json");
fs.writeFileSync(out, JSON.stringify({ updated: ctx.self.DATA_UPDATED, opportunities: list, funding, picter, picterChecked: ctx.self.PICTER_CHECKED, sources }));
console.log(`驗證通過：共 ${list.length} 筆，已公告 ${open} 筆，推估 ${list.length - open} 筆；補助 ${funding.length} 筆；Picter ${picter.length} 件（收錄 ${radarUsed.size}、沒收 ${picter.filter(x => x.skip).length}、還沒查核 ${picter.filter(x => !x.radar && !x.skip).length}）；更新日 ${ctx.self.DATA_UPDATED}`);
console.log(`已產生 ${out}（data.js、funding.js、picter.js 有改都要一起寫回）`);
