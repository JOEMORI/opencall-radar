// 2.0.0：簡章與截止日更新、新聞 RSS、歐洲語言截止日、自己加的機構、暫停來源
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert/strict";
const pages = {};
const ctx = { URL, AbortController, AbortSignal, setTimeout, clearTimeout, console, TextDecoder, fetch: async u => { const p = pages[String(u)]; if (!p) return { ok: false, status: 404, url: String(u), headers: { get: () => "" }, text: async () => "", arrayBuffer: async () => new ArrayBuffer(0) };
  return { ok: true, status: 200, url: String(u), headers: { get: k => /type/i.test(k) ? (p.startsWith("<rss") ? "application/rss+xml" : "text/html") : null }, text: async () => p, arrayBuffer: async () => new TextEncoder().encode(p).buffer }; } };
ctx.self = ctx; vm.createContext(ctx);
for (const f of ["intel.js", "source-scanner.js"]) vm.runInContext(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), ctx);
const S = ctx.OpenCallScanner, I = ctx.RadarIntel;
const y = new Date().getFullYear() + 1, day = n => new Date(Date.now() - n * 864e5).toUTCString();
const opt = { concurrency: 1, timeoutMs: 1000, childLimit: 0, sitemapPageLimit: 0 };
const src = { id: "museum", name: "測試美術館", url: "https://museum.example/", kind: "org", tags: ["residency"], scanMethod: "official" };

let stats = {}, inbox = [];
const run = async (s = src) => { const r = await S.scanSources([s], { ...opt, stats }); const l = S.mergeLeads(r, [s], [], inbox, "t", stats); for (const x of r.results) stats[x.sourceId] = S.statsFor(x, l, stats[x.sourceId]); inbox = [...l, ...inbox]; return l; };
pages[src.url] = `<h1>測試美術館</h1><p>關於我們</p><a href="/annual-report.pdf">年報</a>`;
assert.equal((await run()).filter(x => x.signal).length, 0, "第一次只記下來");
assert.equal((await run()).filter(x => x.signal).length, 0, "沒變不通知");
pages[src.url] += `<a href="/map.pdf">交通圖</a>`;
assert.equal((await run()).filter(x => x.signal).length, 0, "跟徵件無關的 PDF 不算");
pages[src.url] += `<a href="/air-guideline.pdf">駐村簡章</a><p>申請截止：${y}年3月15日</p>`;
let l = (await run()).filter(x => x.signal);
assert.equal(l.length, 1); assert.match(l[0].title, /新的簡章、出現新的截止日/); assert.match(l[0].note, new RegExp(`${y}-03-15`)); assert.equal(l[0].sourceId, "museum");
assert.equal((await run()).filter(x => x.signal).length, 0, "同一份不重複通知");

const news = { id: "g", name: "news", url: "https://news.example/rss", kind: "hub", tags: ["photo", "residency", "curator", "photobook"], scanMethod: "rss", news: true };
const it = (t, d) => `<item><title>${t}</title><link>https://news.example/${encodeURIComponent(t)}</link><pubDate>${day(d)}</pubDate></item>`;
pages[news.url] = `<rss><channel>${it("高雄攝影藝術駐村開放徵件 - 中央社", 2)}${it("攝影師駐村徵件 舊聞 - 某報", 90)}${it("攝影展開幕 - 某報", 1)}${it("攝影駐村徵件結果公告 - 某報", 1)}</channel></rss>`;
l = await run(news); assert.deepEqual([...l.map(x => x.title)], ["高雄攝影藝術駐村開放徵件"], "只留近期、像徵件的，去掉報社名");

for (const [t, want] of [[`Indienen tot uiterlijk 5 maart ${y}`, `${y}-03-05`], [`Scadenza: 12 aprile ${y}`, `${y}-04-12`]]) assert.equal(S.findDeadline(t), want, t);
const w = I.watchSources([{ title: "好", url: "https://a.tw/x" }, { title: "壞", url: "http://a.tw" }, { title: "內", url: "https://10.0.0.1/" }, { title: "無" }]);
assert.deepEqual([...w.map(x => x.name)], ["好"]);
assert.equal(I.due(w[0], {}, { [w[0].id]: -1 }), false, "暫停就不掃"); assert.equal(I.due(w[0], {}, {}), true);
const pc = { id: "pc", name: "pc", url: "https://pc.example/rss", kind: "hub", tags: ["photocur", "curator", "photo"], scanMethod: "rss", news: true };
pages[pc.url] = `<rss><channel>${it("攝影節策展人徵件開跑 - 某報", 2)}${it("攝影展覽徵件開跑 - 某報", 2)}${it("Open call for photography curators 2099", 2)}</channel></rss>`;
assert.deepEqual([...(await run(pc)).map(x => x.category)].sort(), ["photo", "photocur", "photocur"], "同時提到攝影和策展的歸到攝影策展");
console.log("2.0 通過（官網更新、新聞、荷文義文截止日、自己加的機構、暫停）");
