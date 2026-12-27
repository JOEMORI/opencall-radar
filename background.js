importScripts("data.js", "funding.js", "picter.js", "dates.js", "fit.js", "intel.js", "source-scanner.js", "update.js");

// 每次都讀 data.json，週更後不用重新載入插件也能拿到最新資料；讀不到才用內建的 data.js
async function loadData() {
  try {
    const r = await fetch("data.json", { cache: "no-store" });
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j.opportunities)) return { opportunities: j.opportunities, funding: j.funding || [] };
    }
  } catch (e) {}
  return { opportunities: self.OPPORTUNITIES || [], funding: self.FUNDING || [] };
}

// 圖示上的數字：7 天內截止的已公告項目
// seen：打開頁面時看過的，不再算
function updateBadge(list, hidden = [], seen = []) {
  const n = list.filter(o => {
    if (o.status !== "open" || !o.deadline || hidden.includes(o.id) || seen.includes(`${o.id}|${o.deadline}`)) return false;
    return !isOver(o) && daysTo(o) <= 7;
  }).length;
  chrome.action.setBadgeText({ text: n ? String(n) : "" });
  chrome.action.setBadgeBackgroundColor({ color: "#C2412D" });
  chrome.action.setTitle({ title: n ? `徵件雷達：又有 ${n} 件剩不到 7 天，打開看過就會消失` : "徵件雷達" });
}

// 追蹤中的項目：該開始準備、截止前 3 天各通知一次
async function checkReminders(radar, radarNotified, d) {
  if (!radar || radar.notify === false) return false;
  const today = startOfToday();
  let changed = false;
  const tracked = radar.me?.tracked || radar.profiles?.yy?.tracked || {};
  for (const [id, t] of Object.entries(tracked)) {
    const prev=t.snap;
    const cur=[...d.opportunities,...d.funding].find(x=>x.id===id);
    const s=cur?{...cur}:prev;
    if(cur?.deadline && prev?.prepStart && prev.deadline){
      const lead=prev.prepLead||Math.round((parseDate(prev.deadline)-parseDate(prev.prepStart))/86400000);
      const prep=parseDate(calendarDay(cur));prep.setDate(prep.getDate()-lead);
      s.prepStart=localDay(prep);
    }
    if (!s || s.status !== "open" || !s.deadline) continue;
    if (["submitted", "done"].includes(t.status)) continue;
    if (isOver(s)) continue;
    const left = daysTo(s);
    const jobs = [];
    if (s.prepStart && parseDate(s.prepStart) <= today) jobs.push(["prep", "該開始準備了", `${s.title}\n本地截止日 ${calendarDay(s)}，還有 ${left} 天`]);
    if (left <= 3) jobs.push(["d3", left === 0 ? "今天截止" : `${left} 天後截止`, s.title]);
    for (const [kind, title, message] of jobs) {
      const key = `${id}|${s.deadline}|${s.dueTime||""}|${s.tz||""}|${kind}`;
      if (radarNotified[key]) continue;
      chrome.notifications.create(`${id}|${kind}|${Date.now()}`, { type: "basic", iconUrl: "icons/128.png", title: `徵件雷達：${title}`, message, priority: 1 });
      radarNotified[key] = new Date().toISOString().slice(0, 10);
      changed = true;
    }
  }
  return changed;
}

// 資料更新後的新項目：適合度高的機會、使用者符合居住條件的補助，合併成一則通知
async function checkNew(d, radar, quiet = false) {
  const {radarSeen,radarEditions={}}=await chrome.storage.local.get(["radarSeen","radarEditions"]);
  const items=[...d.opportunities,...d.funding];
  const sig=o=>[o.status,o.deadline,o.dueTime,o.tz].join("|");
  const seen=new Set(radarSeen||[]);
  const fresh=items.filter(o=>!seen.has(o.id)||(radarEditions[o.id]&&radarEditions[o.id]!==sig(o))||
    (!radarEditions[o.id]&&radar?.me?.tracked?.[o.id]?.snap&&sig(radar.me.tracked[o.id].snap)!==sig(o)));
  if(!Array.isArray(radarSeen)||fresh.length||!Object.keys(radarEditions).length)await chrome.storage.local.set({radarSeen:[...new Set([...seen,...items.map(o=>o.id)])],radarEditions:Object.fromEntries(items.map(o=>[o.id,sig(o)]))});
  if(!Array.isArray(radarSeen)||!fresh.length)return;
  const me = radar?.me || { hidden: [] };
  const foreign = radar?.showTw === false;
  const hidden = new Set([...(me.hidden || []), ...(foreign ? items.filter(o => o.nat === "tw" && !me.tracked?.[o.id]).map(o => o.id) : [])]);
  const mode = radar?.filters?.for || "all";
  const opps = d.opportunities.filter(o => fresh.includes(o) && !hidden.has(o.id) && o.status!=="estimated")
    .filter(o => o.status !== "open" || !isOver(o))
    .filter(o => me.tracked?.[o.id] || fitScore(o, mode, foreign).level[0] === "hi");
  const funds = d.funding.filter(f => fresh.includes(f) && !hidden.has(f.id) && f.status!=="estimated" && (!f.deadline||!isOver(f)))
    .filter(f => (f.twEligible || "yes") === "yes");
  const titles = [...opps, ...funds].map(o => o.title);
  if (titles.length && !quiet && radar?.notifyNew !== false) {
    const parts = [opps.length ? `${opps.length} 件優先看的機會` : "", funds.length ? `${funds.length} 項補助` : ""].filter(Boolean).join("、");
    chrome.notifications.create(`new|${Date.now()}`, {
      type: "basic", iconUrl: "icons/128.png", priority: 1,
      title: `徵件雷達：新增或更新 ${parts}`,
      message: titles.slice(0, 3).join("\n") + (titles.length > 3 ? `\n…等 ${titles.length} 筆` : "")
    });
  }
}

// ───── 來源掃描：依來源每 6 到 72 小時一次，只讀使用者授權過的公開網站 ─────
function urlPatternForSource(source) {
  try { return new URL(source.url).origin + "/*"; } catch { return ""; }
}
// 使用者自己加的 RSS（Google 快訊），跟內建來源一起掃
function customFeedSources(feeds) {
  return (Array.isArray(feeds) ? feeds : []).filter(f => f && f.id && /^https:\/\/www\.google\.[a-z.]+\/alerts\/feeds\//.test(f.url || ""))
    .map(f => ({ id: f.id, name: f.name, url: f.url.replace(/^https:\/\/www\.google\.[a-z.]+\//,"https://www.google.com/"), region: "global", kind: "hub", cadence: "thu", scanMethod: "rss", tags: ["photo", "photocur", "curator", "photobook", "residency"], custom: true }));
}
let runningScan;
function runScheduledSourceScan(){
  if(!runningScan)runningScan=scanChunk().finally(()=>{runningScan=null;});
  return runningScan;
}
async function scanChunk() {
  const saved = await chrome.storage.local.get([
    "radarSourceAutoScan", "radarSourceScanStats", "radarInbox", "radar", "radarSourceScanJob", "radarCustomFeeds","radarCadence","radarOrgWatch"
  ]);
  const everySource = [...(self.SOURCES || []), ...customFeedSources(saved.radarCustomFeeds), ...RadarIntel.watchSources(saved.radarOrgWatch)];
  if (saved.radarSourceAutoScan !== true || !self.OpenCallScanner) {
    await chrome.storage.local.remove("radarSourceScanJob");
    chrome.alarms.clear("sourceScanContinue");
    return;
  }

  let job = saved.radarSourceScanJob;
  if (!job || !Array.isArray(job.sourceIds) || !job.sourceIds.length) {
    const permissions = await chrome.permissions.getAll();
    const allowed = new Set(permissions.origins || []);
    const grantedSources = everySource.filter(s => {
      const pattern = urlPatternForSource(s);
      return RadarIntel.due(s,saved.radarSourceScanStats?.[s.id],saved.radarCadence||{}) && pattern && s.scanMethod !== "manual" && s.readable !== false && (allowed.has(pattern) || allowed.has("https://*/*"));
    });
    if (!grantedSources.length) return;
    job = {
      sourceIds: grantedSources.map(s => s.id), cursor: 0,
      startedAt: new Date().toISOString(), newCount: 0, titles: []
    };
    await chrome.storage.local.set({ radarSourceScanJob: job });
  }

  const chunkSize = 6; // Parallel source requests are bounded; each source has a short request timeout.
  const nextIds = job.sourceIds.slice(job.cursor, job.cursor + chunkSize);
  const currentAccess=new Set((await chrome.permissions.getAll()).origins||[]);
  const selected = nextIds.map(id=>everySource.find(s=>s.id===id)).filter(s=>s&&RadarIntel.readable(s)&&saved.radarCadence?.[s.id]!==-1&&(currentAccess.has(urlPatternForSource(s))||currentAccess.has("https://*/*")));
  if (!selected.length && job.cursor + chunkSize < job.sourceIds.length) {
    // 這一批來源都被移除了，跳到下一批
    await chrome.storage.local.set({ radarSourceScanJob: { ...job, cursor: job.cursor + chunkSize } });
    chrome.alarms.create("sourceScanContinue", { delayInMinutes: 0.5 });
    return;
  }
  if (!selected.length) {
    await chrome.storage.local.remove("radarSourceScanJob");
    chrome.alarms.clear("sourceScanContinue");
    return;
  }

  const result = await self.OpenCallScanner.scanSources(selected, {scheduled:true,stats:saved.radarSourceScanStats||{}, concurrency: 4, timeoutMs: 4000, childLimit: 1, sitemapPageLimit: 1 });
  const db=await loadData();
  return RadarIntel.lock(async () => {
  const latest = await chrome.storage.local.get(["radarSourceAutoScan", "radarSourceScanStats", "radarInbox", "radar"]);
  if (latest.radarSourceAutoScan !== true) {
    await chrome.storage.local.remove("radarSourceScanJob");
    chrome.alarms.clear("sourceScanContinue");
    return;
  }

  const inbox = Array.isArray(latest.radarInbox) ? latest.radarInbox : [];
  const allKnown = [...db.opportunities,...db.funding.map(currentRound),...(self.PICTER||[])];
  const S = self.OpenCallScanner;
  const newLeads = S.mergeLeads(result,selected,allKnown,inbox,"automatic-scan",latest.radarSourceScanStats);
  const nextStats = {...latest.radarSourceScanStats};
  for(const r of result.results)nextStats[r.sourceId]=S.statsFor(r,newLeads,nextStats[r.sourceId]);
  const cursor = job.cursor + nextIds.length;
  const totalNew = (job.newCount || 0) + newLeads.length;
  const titles = [...(job.titles || []), ...newLeads.map(x => x.title)].slice(0, 5);
  const nextJob = { ...job, cursor, newCount: totalNew, titles };
  await chrome.storage.local.set({
    radarInbox: [...newLeads, ...inbox].slice(0, 2000),
    radarSourceScanStats: nextStats,
    radarSourceScanJob: nextJob
  });

  if (cursor < job.sourceIds.length) {
    chrome.alarms.create("sourceScanContinue", { delayInMinutes: 0.5 });
    return;
  }

  await chrome.storage.local.remove("radarSourceScanJob");
  chrome.alarms.clear("sourceScanContinue");
  if (totalNew && latest.radar?.notifyNew !== false) {
    chrome.notifications.create(`sourcescan|${Date.now()}`, {
      type: "basic", iconUrl: "icons/128.png", priority: 1,
      title: `徵件雷達：掃描找到 ${totalNew} 筆新線索`,
      message: titles.join("\n") + (totalNew > titles.length ? "\n…到「線索與來源」看" : "\n到「線索與來源」看")
    });
  }
  });
}

// 換了新版或新資料：先通知改了什麼，再做平常的提醒
async function checkUpdates() {
  if (!self.RadarUpdate || !chrome.runtime.getManifest || !self.navigator?.locks) return { told: false };
  try {
    if (await RadarUpdate.auto()) return { reloading: true };
    const u = await RadarUpdate.announce();
    if (!u || await chrome.storage.local.get("radarNotifyUpdate").then(x => x.radarNotifyUpdate === false)) return { told: false };
    const names = [...u.added, ...u.changed].map(x => x.title);
    chrome.notifications.create(`update|${u.build}`, {
      type: "basic", iconUrl: "icons/128.png", priority: 1,
      title: u.version !== u.from ? `徵件雷達已更新到 ${u.version}` : `徵件雷達已更新：${RadarUpdate.summary(u)}`,
      message: [u.note, u.version !== u.from ? RadarUpdate.summary(u) : "", ...names.slice(0, 3)].filter(Boolean).join("\n") + (names.length > 3 ? `\n…等 ${names.length} 筆` : "") || `資料日期 ${u.data}`
    });
    return { told: true };
  } catch (e) { console.warn("update", e); return { told: false }; }
}

let ticking = null;
const tick = () => ticking ||= runTick().finally(() => { ticking = null; });
async function runTick() {
  const up = await checkUpdates();
  if (up.reloading) return;
  const d = await loadData();
  d.funding=d.funding.map(currentRound);
  const { radar, radarNotified = {}, radarBadgeSeen } = await chrome.storage.local.get(["radar", "radarNotified", "radarBadgeSeen"]);
  updateBadge(d.opportunities.filter(o => radar?.showTw !== false || o.nat !== "tw" || radar?.me?.tracked?.[o.id]), radar?.me?.hidden || [], Array.isArray(radarBadgeSeen) ? radarBadgeSeen : []);
  if (await checkReminders(radar, radarNotified, d)) await chrome.storage.local.set({ radarNotified });
  await checkNew(d, radar, up.told);
}

// ───── 右鍵存線索：只讀使用者自己選的文字與連結，不讀頁面其他內容 ─────
const CLIP_MENU = [["clip-selection", "把選取的文字存到徵件雷達", ["selection"]], ["clip-link", "把這個連結存到徵件雷達", ["link"]], ["clip-page", "把這一頁存到徵件雷達", ["page", "image"]]];
function setupClipMenu() {
  chrome.contextMenus.removeAll(() => {
    for (const [id, title, contexts] of CLIP_MENU) chrome.contextMenus.create({ id, title, contexts, documentUrlPatterns: ["http://*/*", "https://*/*"] });
  });
}
function clipNotice(title, message) {
  chrome.notifications.create(`clip|${Date.now()}`, { type: "basic", iconUrl: "icons/128.png", title: `徵件雷達：${title}`, message, priority: 1 });
}
let clipQueue = Promise.resolve();
async function saveClip(info, tab) {
  const S = self.OpenCallScanner;
  const text = String(info.selectionText || "").trim();
  const linkInText = (text.match(/https?:\/\/[^\s，。、）)」』]+/) || [])[0];
  const url = S.cleanClipUrl(info.menuItemId === "clip-link" ? info.linkUrl : linkInText || info.pageUrl || tab?.url);
  if (!url) { clipNotice("沒有存到", "這個連結不是一般網址"); return; }
  const d = S.describeClip(text, tab?.title);
  // 動態牆的網址每則都一樣，不能拿來判斷重複
  const wall = /^https:\/\/(?:www\.|m\.)?(?:facebook|instagram|threads)\.(?:com|net)\/?(?:[?#].*)?$/.test(url);
  const known = [...(self.OPPORTUNITIES || []), ...(self.FUNDING || []), ...(self.PICTER || [])];
  const match = S.matchKnown({ ...d, url }, known, []);
  if (match?.known) {
    const hit = known.find(x => S.canonicalUrl(x.url || "") === S.canonicalUrl(url) || (x.title && S.titleSimilarity(x.title, d.title) >= 0.72));
    clipNotice("雷達裡已經有了", hit?.title || d.title); return;
  }
  const { radarInbox } = await chrome.storage.local.get("radarInbox");
  const inbox = Array.isArray(radarInbox) ? radarInbox : [];
  if (S.matchKnown({...d,url},[],wall?inbox.filter(x=>x.title===d.title):inbox)?.known) { clipNotice("之前存過了", d.title); return; }
  const now = new Date().toISOString();
  inbox.unshift({
    id: `clip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: d.title, url, category: d.category, deadline: d.deadline, deadlines:d.deadlines, rounds:S.roundsFor(text,d.deadlines), revised:!!match?.revised, updateOf: match?.update?.id || "",
    sourceId: "user", note: text.slice(0, 900), pageUrl: S.cleanClipUrl(info.pageUrl || ""), status: "pending", createdAt: now, discoveredBy: "clip"
  });
  await chrome.storage.local.set({ radarInbox: inbox });
  clipNotice("已存進線索", d.title + (d.deadline ? `\n截止 ${d.deadline}` : ""));
}
chrome.contextMenus.onClicked.addListener((info, tab) => {
  clipQueue = clipQueue.then(() => RadarIntel.lock(() => saveClip(info, tab))).catch(() => clipNotice("沒有存到", "請再試一次"));
});

chrome.runtime.onInstalled.addListener(() => {
  setupClipMenu();
  chrome.alarms.create("refresh", { periodInMinutes: 60 });
  chrome.storage.local.get("radarSourceAutoScan").then(x => { if (x.radarSourceAutoScan === true) chrome.alarms.create("sourceScan", { periodInMinutes: 60 }); });
  tick();
  // 從頁面按「重新載入」的，載入完把頁面開回來
  chrome.storage.local.get("radarReopen").then(async x => {
    if (!x.radarReopen) return;
    await chrome.storage.local.remove("radarReopen");
    if (Date.now() - x.radarReopen < 60000) chrome.tabs.create({ url: chrome.runtime.getURL("page.html") });
  });
});
function scheduleSourceScanRetry() {
  try { chrome.alarms.create("sourceScanContinue", { delayInMinutes: 5 }); } catch (_) {}
}
chrome.runtime.onStartup.addListener(() => {
  tick();
  chrome.storage.local.get("radarSourceAutoScan").then(x => {
    if (x.radarSourceAutoScan === true) { chrome.alarms.create("sourceScan",{periodInMinutes:60});runScheduledSourceScan().catch(scheduleSourceScanRetry); }
  });
});
chrome.alarms.onAlarm.addListener(alarm => {
  if (alarm.name === "refresh") tick();
  if (alarm.name === "sourceScan" || alarm.name === "sourceScanContinue") runScheduledSourceScan().catch(scheduleSourceScanRetry);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.radarSourceAutoScan) return;
  if (changes.radarSourceAutoScan.newValue === true) chrome.alarms.create("sourceScan", { periodInMinutes: 60 });
  else { chrome.alarms.clear("sourceScan"); chrome.alarms.clear("sourceScanContinue"); chrome.storage.local.remove("radarSourceScanJob"); }
});

chrome.notifications.onClicked.addListener(nid => {
  const [id] = nid.split("|");
  const q = ["sourcescan", "clip"].includes(id) ? "view=review" : id === "update" ? "view=me&updates=1" : id === "new" ? "view=week" : `open=${encodeURIComponent(id)}`;
  chrome.tabs.create({ url: chrome.runtime.getURL(`page.html?${q}`) });
  chrome.notifications.clear(nid);
});

// 點圖示：在新分頁開啟徵件頁（不取代 Chrome 新分頁）
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL("page.html") });
  tick();
});
