import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const store = new Map([
  ['radarSourceAutoScan', true],
  ['radarSourceScanStats', {}],
  ['radarInbox', []],
  ['radar', { notifyNew: false }]
]);
const alarms = new Map();
const listeners = { alarm: null, changed: null, installed: null, startup: null };
const notifications = [];
const menus = [];
const sandbox = {
  URL, AbortController, setTimeout, clearTimeout, Date, Math, String, Set, Map,
  Promise, RegExp, Error, Object, Array, Number, Intl, JSON, console,
  fetch: async () => ({ ok: true, status: 200, url: 'https://example.test', headers: { get: () => 'text/html' }, text: async () => '' })
};
sandbox.self = sandbox;
sandbox.chrome = {
  storage: {
    local: {
      async get(keys) {
        if (keys == null) return Object.fromEntries(store);
        const arr = Array.isArray(keys) ? keys : [keys];
        return Object.fromEntries(arr.map(k => [k, store.get(k)]));
      },
      async set(obj) { for (const [k, v] of Object.entries(obj)) store.set(k, v); },
      async remove(keys) { for (const k of (Array.isArray(keys) ? keys : [keys])) store.delete(k); }
    },
    onChanged: { addListener(fn) { listeners.changed = fn; } }
  },
  permissions: { async getAll() { return { origins: sandbox.SOURCES.filter(s => s.url && s.scanMethod !== 'manual' && s.readable !== false).map(s => new URL(s.url).origin + '/*') }; } },
  alarms: {
    create(name, info) { alarms.set(name, info); },
    clear(name) { alarms.delete(name); },
    onAlarm: { addListener(fn) { listeners.alarm = fn; } }
  },
  runtime: {
    getURL(path) { return `chrome-extension://test/${path}`; },
    onInstalled: { addListener(fn) { listeners.installed = fn; } },
    onStartup: { addListener(fn) { listeners.startup = fn; } }
  },
  action: { setBadgeText() {}, setBadgeBackgroundColor() {}, setTitle() {}, onClicked: { addListener() {} } },
  contextMenus: { removeAll(fn) { menus.length = 0; fn?.(); }, create(m) { menus.push(m); }, onClicked: { addListener(fn) { listeners.menu = fn; } } },
  notifications: {
    create(id, opts) { notifications.push({ id, opts }); },
    clear() {},
    onClicked: { addListener() {} }
  },
  tabs: { create() {} }
};
sandbox.importScripts = (...files) => {
  for (const file of files) vm.runInContext(fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context, { filename: file });
};
const context = vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL('../background.js', import.meta.url), 'utf8'), context, { filename: 'background.js' });

// Replace the network scanner with a deterministic result provider so this test
// verifies MV3 chunking and storage persistence, not website availability.
context.self.OpenCallScanner = {
  ...context.self.OpenCallScanner,
  canonicalUrl(url) { return String(url || '').split('?')[0].replace(/\/$/, '').toLowerCase(); },
  async scanSources(sources) {
    const results = sources.map((source, index) => {
      const item = { title: `Unique Photography Call ${source.id}`, url: `https://calls.test/${source.id}`, category: 'photo', snippet: 'Mock official photography opportunity.' };
      return { sourceId: source.id, status: 'ok', checkedAt: new Date().toISOString(), durationMs: 1, httpStatus: 200, fetched: [source.url], found: 1, error: '', items: [item] };
    });
    return { results, candidates: results.flatMap(r => r.items), scanned: sources.length };
  }
};

assert.equal(typeof listeners.alarm, 'function', 'background alarm listener is registered');
const sourceScanIds = sandbox.SOURCES.filter(s => s.url && s.scanMethod !== 'manual' && s.readable !== false).map(s => s.id);
let runs = 0;
while (store.has('radarSourceAutoScan') && runs < Math.ceil(sourceScanIds.length/6)+2) {
  await context.runScheduledSourceScan();
  runs++;
  const job = store.get('radarSourceScanJob');
  if (!job) break;
  assert.ok(job.cursor > 0 && job.cursor <= sourceScanIds.length, 'scan cursor advances within source list');
}
assert.ok(runs > 1 && runs < Math.ceil(sourceScanIds.length/6)+2, 'source scan is divided into multiple bounded chunks');
assert.equal(store.has('radarSourceScanJob'), false, 'completed scan job is removed');
assert.equal(store.get('radarInbox').length, sourceScanIds.length, 'all authorized sources contribute a unique candidate');
assert.equal(Object.keys(store.get('radarSourceScanStats')).length, sourceScanIds.length, 'per-source status is persisted');
assert.equal(alarms.has('sourceScanContinue'), false, 'continuation alarm is cleared after completion');
console.log(`Background scheduling test passed (${sourceScanIds.length} sources processed across ${runs} chunks).`);

// 右鍵存線索：真的寫進收件匣、去重、已收錄不重複存、連續點不會互相蓋掉
{
  store.set('radarInbox', []);
  listeners.installed();
  assert.equal(menus.length, 3, '三個右鍵選項');
  const tab = { title: '(3) Facebook', url: 'https://www.facebook.com/' };
  const clip = selectionText => listeners.menu({ menuItemId: 'clip-selection', selectionText, pageUrl: 'https://www.facebook.com/' }, tab);
  clip('某某空間 視覺藝術徵件計畫 開始收件'); clip('另一個單位 藝術家駐村公開徵選'); clip('某某空間 視覺藝術徵件計畫 開始收件');
  await new Promise(r => setTimeout(r, 30));
  assert.equal(store.get('radarInbox').length, 2, '同一動態牆的兩則都存、重複的不存');
  assert.equal(store.get('radarInbox')[0].category, 'residency');
  const known = sandbox.OPPORTUNITIES[0];
  listeners.menu({ menuItemId: 'clip-link', linkUrl: known.url, pageUrl: 'https://x.tw/' }, { title: 'x' });
  await new Promise(r => setTimeout(r, 30));
  assert.equal(store.get('radarInbox').length, 2, '已收錄的不重複存');
  console.log('Clip menu test passed.');
}

// 模擬舊追蹤快照已到期，主辦方改期。只採用最新正式資料。
{
  const old={id:'future',status:'open',deadline:'2000-01-01',title:'Photo residency'};
  const radar={me:{tracked:{future:{status:'prepare',snap:old}}}};
  const now={...old,deadline:vm.runInContext('localDay(new Date())',context)};
  const db={opportunities:[now],funding:[]};
  const notified={};
  assert.equal(await sandbox.checkReminders(radar,notified,db),true);
  assert.equal(await sandbox.checkReminders(radar,notified,db),false);
  const calls=notifications.length;
  store.set("radarSeen",["future"]);
  store.set("radarEditions",{future:"estimated|2000-01-01||"});
  await sandbox.checkNew(db,radar);
  assert.equal(notifications.length,calls+1);
  await sandbox.checkNew(db,radar);
  assert.equal(notifications.length,calls+1);
  console.log('Reminder test passed (updated dates, reopened calls, duplicate notifications).');
}
