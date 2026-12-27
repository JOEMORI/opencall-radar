/* 更新：檢查 GitHub 上的新版、換檔案、換完告訴你改了什麼。背景與頁面共用。
   version.json 由 tools/release.mjs 產生，寫著版本、時間（build）和每個檔案的 SHA-256。
   只從這個專案的 GitHub 下載，全部核對過才開始寫，中途失敗就還原，version.json 最後寫。 */
(function (root) {
  "use strict";
  const REPO = "JOEMORI/opencall-radar";
  const RAW = `https://raw.githubusercontent.com/${REPO}/`;
  const ZIP = `https://github.com/${REPO}/archive/refs/heads/main.zip`;
  const get = async k => (await chrome.storage.local.get(k))[k];
  const set = o => chrome.storage.local.set(o);
  const stop = t => Object.assign(new Error(t), { cancel: true }); // 自己取消的，不算失敗
  const hex = async buf => [...new Uint8Array(await crypto.subtle.digest("SHA-256", buf))].map(b => b.toString(16).padStart(2, "0")).join("");
  const own = async name => { const r = await fetch(chrome.runtime.getURL(name), { cache: "no-store" }); if (!r.ok) throw new Error(name); return r.arrayBuffer(); };
  const ownJson = async name => JSON.parse(new TextDecoder().decode(await own(name)));
  const lock = (name, f) => navigator.locks.request("radar-" + name, f);

  // 檔名只接受一般的相對路徑，不能跳出插件資料夾，也不能是隱藏檔
  const safePath = p => /^[A-Za-z0-9_-][\w.-]*(\/[A-Za-z0-9_-][\w.-]*)*$/.test(p);
  function parseInfo(j) {
    if (!/^\d+(\.\d+)+$/.test(j?.version || "") || !/^[0-9a-f]{40}$/.test(j.commit || "") || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(j.build || "")) return null;
    const files = Object.entries(j.files || {});
    if (!j.files["manifest.json"] || !j.files["data.json"] || files.length > 600 || !files.every(([p, h]) => safePath(p) && p !== "version.json" && /^[0-9a-f]{64}$/.test(h))) return null;
    return { version: j.version, build: j.build, commit: j.commit, note: String(j.note || "").slice(0, 300), files: j.files };
  }

  // ───── 看有沒有新版 ─────
  const disk = async () => { try { return parseInfo(await ownJson("version.json")); } catch { return null; } };
  async function check(maxAge) {
    const old = await get("radarUpdateInfo");
    if (old?.info && Date.now() - old.at < maxAge) return old.info;
    const res = await fetch(RAW + "main/version.json", { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const info = parseInfo(await res.json());
    if (!info) throw new Error("version.json");
    await set({ radarUpdateInfo: { at: Date.now(), info } });
    return info;
  }
  // 比資料夾裡的檔案新才回傳，否則 null
  async function available() {
    const info = (await get("radarUpdateInfo"))?.info, here = await disk();
    return info && info.build > (here?.build || "") ? info : null;
  }

  // ───── 記住選過的資料夾 ─────
  const db = () => new Promise((ok, no) => {
    const r = indexedDB.open("radar-update", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("h");
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  async function handles(mode, f) {
    const d = await db();
    return new Promise((ok, no) => {
      const t = d.transaction("h", mode), q = f(t.objectStore("h"));
      t.oncomplete = () => { d.close(); ok(q.result); };
      t.onerror = () => { d.close(); no(t.error); };
    });
  }
  const folder = () => handles("readonly", s => s.get("dir")).then(d => d || null).catch(() => null);
  const RW = { mode: "readwrite" };
  const granted = async dir => await dir.queryPermission(RW).catch(() => "") === "granted";

  async function fileAt(dir, name, create) {
    const parts = name.split("/"), file = parts.pop();
    let d = dir;
    for (const p of parts) d = await d.getDirectoryHandle(p, { create });
    return d.getFileHandle(file, { create });
  }
  const readAt = async (dir, name) => { try { return await (await (await fileAt(dir, name, false)).getFile()).arrayBuffer(); } catch { return null; } };
  async function writeAt(dir, name, data) {
    const w = await (await fileAt(dir, name, true)).createWritable();
    try { await w.write(data); await w.close(); } catch (e) { await w.abort().catch(() => {}); throw e; }
  }
  async function removeAt(dir, name) {
    const parts = name.split("/"), file = parts.pop();
    let d = dir;
    for (const p of parts) d = await d.getDirectoryHandle(p);
    await d.removeEntry(file).catch(e => { if (e?.name !== "NotFoundError") throw e; });
  }
  // 選到的要是 Chrome 正在用的這個資料夾
  async function isOurs(dir) {
    for (const n of ["manifest.json", "background.js", "data.json"]) {
      const a = await readAt(dir, n);
      if (!a || await hex(a) !== await hex(await own(n))) return false;
    }
    return true;
  }
  // 取得資料夾。要在按下按鈕時呼叫，瀏覽器才會讓我們問
  async function useFolder() {
    let dir = await folder();
    if (dir && !await granted(dir) && await dir.requestPermission(RW) !== "granted") throw stop("沒有允許修改檔案，什麼都沒改");
    if (dir && !await isOurs(dir)) dir = null; // 資料夾搬走了
    if (dir) return dir;
    if (typeof showDirectoryPicker !== "function") throw new Error("這個瀏覽器不能自己換檔案，請手動下載");
    try { dir = await showDirectoryPicker({ id: "opencall-radar", mode: "readwrite" }); }
    catch (e) { if (e?.name === "AbortError") throw stop("沒有選資料夾，什麼都沒改"); throw e; }
    if (!await isOurs(dir)) throw new Error("這不是 Chrome 正在用的插件資料夾。請選安裝時選的那一個，裡面有 manifest.json");
    await handles("readwrite", s => s.put(dir, "dir"));
    return dir;
  }
  // off 關掉、none 還沒選資料夾、ask 要再允許一次、on 會自己更新
  async function status() {
    if (await get("radarAutoUpdate") === false) return "off";
    const dir = await folder();
    return !dir ? "none" : await granted(dir) ? "on" : "ask";
  }

  // ───── 換檔案 ─────
  async function install(dir, info) {
    const old = new Map(), todo = [];
    for (const [name, hash] of Object.entries(info.files)) {
      const now = await readAt(dir, name);
      if (now && await hex(now) === hash) continue;
      old.set(name, now); todo.push(name);
    }
    const fresh = new Map(), queue = [...todo];
    try {
      await Promise.all(Array.from({ length: 5 }, async () => {
        for (let n; (n = queue.shift());) {
          const res = await fetch(RAW + info.commit + "/" + n, { credentials: "omit", signal: AbortSignal.timeout(60000) });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const buf = await res.arrayBuffer();
          if (await hex(buf) !== info.files[n]) throw new Error("hash " + n);
          fresh.set(n, buf);
        }
      }));
    } catch (e) { console.warn("update download", e); throw new Error("下載沒有完成，什麼都沒改。看一下網路，等幾分鐘再試"); }
    const last = "version.json";
    old.set(last, await readAt(dir, last));
    fresh.set(last, new TextEncoder().encode(JSON.stringify(info, null, 1) + "\n"));
    const order = [...todo.filter(n => n !== "manifest.json"), ...todo.filter(n => n === "manifest.json"), last], done = [];
    try {
      for (const n of order) {
        done.push(n);
        await writeAt(dir, n, fresh.get(n));
        const back = await readAt(dir, n);
        if (!back || await hex(back) !== await hex(fresh.get(n))) throw new Error("write " + n);
      }
      // 插件自己讀到的也要是新版，不然選到的是另一份一模一樣的備份
      if ((await disk())?.build !== info.build) throw Object.assign(new Error("other folder"), { other: true });
    } catch (e) {
      console.warn("update write", e);
      let ok = true;
      for (const n of done.reverse()) { try { if (old.get(n)) await writeAt(dir, n, old.get(n)); else await removeAt(dir, n); } catch { ok = false; } }
      if (e.other) { await handles("readwrite", s => s.delete("dir")).catch(() => {}); throw new Error("選到的是另一份備份，已經還原。請再按一次，選 Chrome 正在用的那個資料夾"); }
      throw new Error(ok ? "檔案寫不進去，已經還原成原本的版本" : "有些檔案沒有還原，請手動下載蓋過去");
    }
  }

  // 程式或網站權限換了，要重新載入插件才會生效；只有徵件資料就不用
  async function needsReload() {
    try {
      const m = await ownJson("manifest.json"), now = chrome.runtime.getManifest();
      const sites = x => [...(x.optional_host_permissions || [])].sort().join();
      return m.version !== now.version || sites(m) !== sites(now);
    } catch { return false; }
  }
  const pageOpen = async () => (await chrome.runtime.getContexts({ contextTypes: ["TAB"] })).length > 0;

  // 按「現在更新」
  async function now(onStep = () => {}) {
    const dir = await useFolder();
    onStep();
    return lock("install", async () => {
      await check(0).catch(() => {});
      const info = await available();
      if (!info) return false;
      await install(dir, info);
      return true;
    });
  }
  // 背景：徵件資料隨時可以換；換程式會關掉頁面，所以等頁面沒開著時才做
  async function auto() {
    await check(3 * 3600e3).catch(() => {});
    if (await status() === "on") await lock("install", async () => {
      const info = await available(), dir = info && await folder();
      if (!dir || (info.version !== chrome.runtime.getManifest().version && await pageOpen()) || !await isOurs(dir)) return;
      await install(dir, info);
    }).catch(e => console.warn("auto update", e));
    if (await needsReload() && await intact() && !await pageOpen()) { chrome.runtime.reload(); return true; }
    return false;
  }

  // ───── 換完之後告訴你改了什麼 ─────
  // 不管是插件自己更新，還是排程直接換了資料夾裡的檔案，都從這裡發現
  const intact = async () => { // 檔案還在寫就先等下一次
    const v = await disk();
    if (!v) return false;
    for (const n of ["manifest.json", "data.json", "background.js", "page.js"]) if (v.files[n] && await hex(await own(n)) !== v.files[n]) return false;
    return true;
  };
  const sig = o => [o.status, o.deadline, o.dueTime, o.changeNote].map(x => x || "").join("|");
  const snapOf = d => Object.fromEntries([...(d.opportunities || []), ...(d.funding || [])].map(o => [o.id, [sig(o), o.title]]));
  function diff(before, after, items) {
    const by = Object.fromEntries(items.map(o => [o.id, o])), added = [], changed = [], removed = [];
    for (const [id, [s, title]] of Object.entries(after)) {
      if (!before[id]) added.push({ id, title, deadline: by[id]?.deadline || "" });
      else if (before[id][0] !== s) {
        const [st0, dl0] = before[id][0].split("|"), [st, dl] = s.split("|");
        changed.push({ id, title, why: st0 === "estimated" && st === "open" ? `正式公告${dl ? `，${dl} 截止` : ""}` : dl0 !== dl ? `截止日 ${dl0 || "沒有"} 改成 ${dl || "沒有"}` : by[id]?.changeNote || "內容有更新" });
      }
    }
    for (const [id, [, title]] of Object.entries(before)) if (!after[id]) removed.push({ id, title });
    return { added, changed, removed };
  }
  const summary = u => [u.added.length && `新增 ${u.added.length} 筆`, u.changed.length && `異動 ${u.changed.length} 筆`, u.removed.length && `移除 ${u.removed.length} 筆`].filter(Boolean).join("、") || "徵件沒有變動";
  const announce = () => lock("announce", async () => {
    if (!await intact()) return null;
    const v = await disk(), last = await get("radarBuild");
    if (last?.build === v.build) return null;
    const d = await ownJson("data.json"), snap = snapOf(d);
    let u = null;
    if (last) {
      u = { at: Date.now(), build: v.build, version: v.version, from: last.version, note: v.version !== last.version ? v.note : "", data: d.updated || "", seen: false,
        ...diff(last.snap || {}, snap, [...d.opportunities, ...(d.funding || [])]) };
      const log = await get("radarUpdates");
      await set({ radarUpdates: [u, ...(Array.isArray(log) ? log : [])].slice(0, 12) });
    }
    await set({ radarBuild: { build: v.build, version: v.version, snap } });
    return u;
  });
  root.RadarUpdate = { ZIP, parseInfo, check, available, disk, status, useFolder, now, auto, announce, needsReload, summary, diff, snapOf };
})(self);
