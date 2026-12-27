// 匯入、截止日辨識、改期比對、分級掃描、機構資料。全部離線。
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
process.env.TZ = "Asia/Taipei";
const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const anchor = Date.parse("2026-12-26T04:00:00Z");
class Clock extends Date { constructor(...a) { super(...(a.length ? a : [anchor])); } static now() { return anchor; } }
const c = { console, URL, URLSearchParams, AbortController, TextDecoder, atob, Intl, setTimeout, clearTimeout, Date: Clock };
c.self = c; vm.createContext(c);
for (const f of ["data.js", "funding.js", "picter.js", "dates.js", "fit.js", "source-scanner.js", "intake.js", "intel.js", "research.js"]) vm.runInContext(read(f), c, { filename: f });
const S = c.OpenCallScanner, I = c.OpportunityIntake, A = c.RadarIntel;

const DUE = "2027-03-15";
const dates = [
  ["高雄攝影節 2027 徵件，即日起至 2027/3/15 止", DUE], ["報名時間：即日起至 2027 年 3 月 15 日（一）23:59 止", DUE], ["收件日期：2027/1/5 至 2027/3/15", DUE],
  ["徵件期間 2027.1.5 - 3.15", DUE], ["請於 2027/3/15 前寄達", DUE], ["請於116年3月15日（星期一）下午5時前，將申請資料寄送至本館", DUE], ["申請期限：116.03.15", DUE],
  ["自公告日起至116年3月15日止受理申請", DUE], ["截稿日 2027/03/15（以郵戳為憑）", DUE], ["徵件至 2027 年 3 月 15 日，結果於 2027 年 5 月 1 日公布", DUE],
  ["收件延長至 2027/3/15（原 2027/2/28 截止）", DUE], ["Applications are open until March 15, 2027", DUE], ["Apply by 15 March 2027, 23:59 CET", DUE], ["Submissions close on 15 Mar 2027", DUE],
  ["Deadline extended to March 15, 2027", DUE], ["The open call runs from 1 January to 15 March 2027", DUE], ["応募締切：2027年3月15日（月）必着", DUE], ["募集期間：2027年1月5日（火）～3月15日（月）", DUE],
  ["접수기간: 2027.1.5 ~ 2027.3.15", DUE], ["Date limite : 15 mars 2027", DUE], ["Bewerbungsfrist: 15.03.2027", DUE], ["Residency dates: 1 May 2027 – 30 June 2027. Deadline 15 March 2027", DUE],
  ["展期：2027/3/15 至 2027/5/1，免費參觀", ""], ["開幕 2027/3/15 14:00", ""], ["結果將於 2027 年 3 月 15 日公布", ""], ["Exhibition from 15 March to 1 May 2027", ""], ["駐村期間：2027/3/15–5/15", ""],
  ["2027/3/15 前往展場報名導覽", ""], ["短名單公布 2027年3月20日", ""], ["Deadline 2027-02-29", ""]
];
for (const [t, e] of dates) assert.equal(S.findDeadline(t), e, t);
for (const [t, e] of [["締切：2027年3月31日・2027年9月30日（必着）", "2027-03-31,2027-09-30"], ["2027年1月31日截止，結果於2027年2月15日公布", "2027-01-31"], ["徵件時間：116年1月12日–2月28日", "2027-02-28"], ["Deadline 2027-01-05 extended to 2027-01-30", "2027-01-30"], ["Deadline 31 March 2027 / 30 September 2027", "2027-03-31,2027-09-30"]]) assert.equal(S.findDeadlines(t).join(), e, t);
console.log(`截止日辨識通過（${dates.length + 5} 種寫法）`);

for (const [t, e] of [["OPEN CALL\nAsia Photobook Residency 2027\nDeadline: 15 March 2027", "Asia Photobook Residency 2027"], ["公開徵件中！\n臺南藝術進駐 2027\n截止：2027/3/15", "臺南藝術進駐 2027"], ["オープンコール\n写真家のためのレジデンス 2027\n締切 2027年3月15日", "写真家のためのレジデンス 2027"]]) {
  const r = I.extract(t); assert.equal(r.length, 1); assert.equal(r[0].title, e); assert.equal(r[0].deadline, DUE);
}
const eml = 'Content-Type: multipart/alternative; boundary="mix"\r\n\r\n--mix\r\nContent-Type: text/plain\r\n\r\nWelcome\r\n--mix\r\nContent-Type: text/html\r\nContent-Transfer-Encoding: base64\r\n\r\n' + Buffer.from('<p>攝影書徵件 2027</p><p>截止 2027-03-01</p><a href="https://example.org/a">報名</a><p>Photo residency open call</p><p>Deadline 2027-04-01</p><a href="https://example.org/b">Apply</a>').toString("base64") + "\r\n--mix--";
const mail = I.extract(I.email(eml)); assert.equal(mail.length, 2); assert.equal(mail[0].category, "photobook"); assert.equal(mail[1].url, "https://example.org/b");
assert.equal(I.link("https://example.org/auth?token=abc"), ""); assert.equal(I.link("javascript:alert(1)"), "");
assert.equal(I.extract("個人名單\n2024 台北攝影節\nPartner: River Foundation\nRiver Foundation", "", true).length, 2);
console.log("匯入通過（名稱、電子報、私人連結、反查機構）");

const url = "https://example.org/entry", a = { id: "x", title: "River Artist Residency 2026", deadline: "2026-12-31", url, status: "open" };
assert(S.matchKnown(a, [a]).known); assert(S.matchKnown({ ...a, deadline: "2027-01-02" }, [a]).update); assert(S.matchKnown(a, [{ ...a, status: "estimated" }]).update);
assert(S.matchKnown({ ...a, deadline: "2027-01-02" }, [], [{ ...a, status: "excluded" }]).known, "標過「不要」的不再出現");
const src = { id: "test", tags: ["photo", "residency"] };
const scan = (fee, due = "2026-12-31") => { const items = S.parseAnchors(`<article><a href="/entry">River Artist Residency 2026 Open Call</a> Deadline ${due}. Entry fee: ${fee}</article>`, url, src, "Photo"); return { results: [{ sourceId: "test", items, status: "ok", found: items.length }], candidates: items }; };
const first = scan(12), stats = { test: S.statsFor(first.results[0], []) }, known = [{ ...first.candidates[0], id: "old", status: "open" }];
assert.equal(S.mergeLeads(first, [src], known, [], "t", stats).length, 0);
assert.equal(S.mergeLeads(scan(20), [src], known, [], "t", stats).length, 0, "頁面小改不重複冒出來");
assert.equal(S.mergeLeads(scan(12, "2027-01-20"), [src], known, [], "t", stats)[0].updateOf, "old", "改期要抓到");
console.log("比對通過（改期、不要的、頁面小改）");

assert.equal(A.hours({ url, scanMethod: "rss" }), 6); assert.equal(A.hours({ url, tier: "core" }), 12); assert.equal(A.hours({ url, scanMethod: "manual" }), 0);
assert(!A.due({ url, scanMethod: "rss" }, { checkedAt: new Date(anchor - 3600000).toISOString() })); assert(A.due({ url, scanMethod: "rss" }, { checkedAt: new Date(anchor - 6 * 3600000).toISOString() }));
let headers; c.fetch = async (u, o) => { headers = o.headers; return { status: 304 }; };
const r304 = await S.scanSources([{ id: "p", url, scanMethod: "rss" }], { stats: { p: { etag: "v2", cacheURL: url, found: 3, failures: 0 } }, scheduled: true });
assert.equal(headers["If-None-Match"], "v2"); assert.equal(r304.candidates.length, 0);
const big = { sourceId: "b", status: "ok", found: 300, checkedAt: new Date(anchor).toISOString(), items: Array.from({ length: 300 }, (_, i) => ({ title: `Open call number ${i} photography`, url: `${url}/${i}`, deadline: "2027-03-15", snippet: "x".repeat(400) })) };
let st = {}; for (let i = 0; i < 50; i++) st = S.statsFor(big, [], st);
assert(JSON.stringify(st).length < 20000, `每個來源的紀錄太大：${JSON.stringify(st).length}`);
console.log(`掃描通過（頻率、RSS 未變更、每站紀錄 ${Math.round(JSON.stringify(st).length / 1024)} KB）`);

for (const k of ["rows", "works", "programs"]) for (const x of c.RADAR_RESEARCH[k]) {
  assert.match(x.url, /^https:\/\//); assert.match(x.checked, /^\d{4}-\d\d-\d\d$/); assert(c.SOURCES.some(s => s.id === x.id), x.id);
}
assert.equal(A.predict(c.RADAR_RESEARCH.rows.filter(x => x.id === "n-arcus"), "2026-12-26").start, "2027-02-17");
assert.equal(A.predict(c.RADAR_RESEARCH.rows.filter(x => x.id === "n-tokas"), "2026-12-26"), null, "只有一屆不推算");
const tz = vm.runInContext('OPPORTUNITIES.find(o=>o.id==="revelat")', c); assert.equal(vm.runInContext("calendarDay", c)(tz), "2027-01-01");
console.log(`機構資料通過（歷屆 ${c.RADAR_RESEARCH.rows.length}、案例 ${c.RADAR_RESEARCH.works.length}）`);
