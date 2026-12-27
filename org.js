/* 機構頁：來源裡的主辦單位，加上自己反查來的。左邊選、右邊看，跟清單同一套版面。
   星號、筆記存在 radarResearch，自己加的機構存在 radarOrgWatch。 */
const Orgs = (() => {
  const R = self.RADAR_RESEARCH, A = self.RadarIntel;
  const f = { q: "", region: "all", kind: "all", star: false };
  const KIND = [["all", "全部類型"], ["residency", "駐村"], ["photo", "攝影節與攝影機構"], ["photocur", "攝影策展"], ["photobook", "攝影書"], ["fund", "補助"], ["past", "有歷屆資料"]];
  const REGION = [["all", "全部地區"], ["tw", "台灣"], ["asia", "亞洲"], ["eu", "歐洲"], ["global", "全球"], ["mine", "自己加的"]];
  let sel = "", pins = {}, notes = {}, extra = { cycles: [], works: [] }, watch = [], timer = 0;

  // 來源名稱後面的「｜徵件與策展」是給來源表看的，機構頁只留機構名
  const orgName = n => { const [a, b] = n.split("｜"); return b && /徵件|駐村|補助|策展|駐館|提案|總表|Open|Award|Competition|Program|Calls|Support|Critical|Opportunit|Artist|比賽|攝影機會/i.test(b) ? a.trim() : n; };
  const official = SOURCES.filter(s => s.url && ["org", "fund", "book"].includes(s.kind) && !["user", "tw-fb", "ncaf-results"].includes(s.id)).map(s => ({ ...s, name: orgName(s.name) }));
  const watchId = w => `w:${w.title.toLowerCase()}`;
  const all = () => [...official, ...watch.map(w => ({ id: watchId(w), name: w.title, url: w.url || "", region: "mine", tags: [], note: w.from ? `從${w.from.replace(/^反查/, "")}反查來的` : "自己加的", mine: w }))];
  const rowsOf = id => [...R.rows, ...extra.cycles].filter(x => x.id === id);
  const worksOf = id => [...R.works, ...extra.works].filter(x => x.id === id);
  const progsOf = id => R.programs.filter(x => x.id === id);
  const hasPast = id => rowsOf(id).length + worksOf(id).length + progsOf(id).length > 0;
  const oppsOf = s => {
    const h = A.host(s.url); if (!h) return [];
    return [...data, ...funds].filter(o => !isPast(o) && !isHidden(o) && (o.via === s.id || A.host(o.url) === h)).sort((a, b) => !!isLive(b) - !!isLive(a) || (a.deadline || "9").localeCompare(b.deadline || "9"));
  };
  // 至少兩屆有開始收件日、間隔固定，才推下一次
  function nextOpen(id) {
    const bySeries = {};
    for (const r of rowsOf(id)) (bySeries[r.series] ||= []).push(r);
    return Object.entries(bySeries).map(([series, rows]) => ({ series, rows: rows.sort((a, b) => (b.open || b.close).localeCompare(a.open || a.close)), p: A.predict(rows, iso(startOfToday())) }));
  }
  const kindOk = s => f.kind === "all" || (f.kind === "fund" ? s.kind === "fund" : f.kind === "past" ? hasPast(s.id) : (s.tags || []).includes(f.kind) && (f.kind !== "photo" || s.kind === "org"));
  const RANK = { mine: 0, tw: 1, asia: 2, eu: 3, global: 4 };
  const GROUP = { mine: "自己加的", tw: "台灣", asia: "亞洲", eu: "歐洲", global: "全球" };
  function list() {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    return all().filter(s => (f.region === "all" || s.region === f.region) && kindOk(s) && (!f.star || pins[s.id]))
      .filter(s => { const hay = [s.name, s.note, COUNTRY[s.country]?.[1], notes[s.id], ...worksOf(s.id).map(w => `${w.artist} ${w.title} ${w.note}`)].join(" ").toLowerCase(); return words.every(w => hay.includes(w)); })
      .sort((a, b) => RANK[a.region] - RANK[b.region] || !!pins[b.id] - !!pins[a.id] || oppsOf(b).length - oppsOf(a).length || a.name.localeCompare(b.name, "zh-Hant"));
  }
  const flag = s => COUNTRY[s.country] || (s.mine ? ["＋", "自己加"] : s.region === "eu" ? ["🇪🇺", "歐洲"] : s.region === "tw" ? ["🇹🇼", "台灣"] : ["🌐", "全球"]);
  const star = s => `<button class="tb org-star${pins[s.id] ? " on" : ""}" type="button" data-org-pin="${esc(s.id)}" aria-pressed="${!!pins[s.id]}" aria-label="標記 ${esc(s.name)}">${pins[s.id] ? "★" : "☆"}</button>`;
  function row(s) {
    const os = oppsOf(s), live = os.filter(o => isLive(o) || o.status === "rolling").length, est = os.length - live;
    return `<div class="ri org-ri${s.id === sel ? " sel" : ""}" data-org="${esc(s.id)}" tabindex="0">
      <span class="r-ctry r-${s.region === "mine" ? "global" : s.region === "asia" ? "ea" : s.region}"><span class="cf">${flag(s)[0]}</span><span class="cn">${esc(flag(s)[1])}</span></span>
      <span class="r-main"><span class="r-title">${esc(s.name)}</span><span class="r-sub">${esc(s.note || "")}</span></span>
      <span class="org-n">${live ? `<b>可申請 ${live}</b>` : ""}${est > 0 ? `<span>還沒開放 ${est}</span>` : ""}${hasPast(s.id) ? `<span>有歷屆資料</span>` : ""}</span>${star(s)}</div>`;
  }
  const sec = (h, body) => body ? `<div class="pn-sec"><h4>${h}</h4><div>${body}</div></div>` : "";
  const src = x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">原文</a>`;
  function pane(s) {
    const h = A.host(s.url), site = q => `https://www.google.com/search?q=${encodeURIComponent(`${h ? `site:${h} ` : `"${s.name}" `}${q}`)}`;
    const os = oppsOf(s);
    const past = nextOpen(s.id).map(({ series, rows, p }) => `<p class="org-h">${esc(series)}</p>
      ${p ? `<p class="org-next">${p.status === "逾往年窗口" ? "照往年應該已經開始收件，先看官網" : `下次可能在 ${p.start.slice(0, 4)} 年 ${fmtMD(p.start)}${p.end !== p.start ? ` 到 ${fmtMD(p.end)}` : ""} 開始收件`}<small>依 ${p.size} 屆日期推算${p.size < 3 ? "，屆數少，僅供參考" : ""}</small></p>` : ""}
      <ul>${rows.map(r => `<li>${r.open ? fmtFull(r.open) : "開始日沒寫"} 到 ${r.close ? fmtFull(r.close) : "截止日沒寫"}　${esc(r.note || "")}　${src(r)}</li>`).join("")}</ul>`).join("");
    const works = worksOf(s.id).map(w => `<li><b>${esc(w.artist)}</b>　${esc(w.title)}（${esc(w.year)}）<br>${esc(w.note || "")}　${src(w)}</li>`).join("");
    const progs = progsOf(s.id).map(p => `<li><b>${esc(p.title)}</b><br>${esc(p.note)}　${src(p)}</li>`).join("");
    return `<div class="org-pane">
      <div class="org-top"><span class="cf">${flag(s)[0]}</span><span>${esc(flag(s)[1])}</span>${star(s)}</div>
      <h3>${esc(s.name)}</h3>
      ${s.note ? `<p class="org-note">${esc(s.note)}</p>` : ""}
      <div class="org-act">
        ${s.url ? `<a class="btn" href="${esc(s.home || s.url)}" target="_blank" rel="noopener">官網</a>` : ""}
        ${(s.mine ? A.watchSources([{ title: s.name, url: s.url }]).length : A.readable(s)) ? `<button class="btn ghost" type="button" data-source-scan="${esc(s.id)}" ${state.scanning ? "disabled" : ""}>掃描這個站</button>` : ""}
        ${s.mine ? `<button class="btn ghost" type="button" data-org-drop="${esc(s.id)}">移除</button>` : ""}
      </div>
      ${s.mine ? sec("官網", `<form class="org-url" data-org-url="${esc(s.id)}"><input type="url" name="url" value="${esc(s.url)}" placeholder="https://…" aria-label="官網網址"><button class="btn ghost" type="submit">儲存</button></form>${s.mine.origin ? `<p class="hint"><a href="${esc(s.mine.origin)}" target="_blank" rel="noopener">反查的出處</a></p>` : ""}`) : ""}
      ${sec("機會", os.map(o => `<button class="org-opp" type="button" data-open="${esc(o.id)}"><b>${esc(o.title)}</b><span>${isLive(o) ? `${fmtMD(o.deadline)} 截止` : o.status === "rolling" ? "隨時可申請" : o.deadline ? `還沒公告，推估 ${fmtMD(o.deadline)}` : "還沒公告"}</span></button>`).join("") || `<p class="hint">雷達目前沒有收這個機構的徵件。</p>`)}
      ${sec("歷屆收件", past)}
      ${sec("常態計畫", progs && `<ul>${progs}</ul>`)}
      ${sec("入選案例", works && `<ul>${works}</ul>`)}
      ${sec("找更多", `<p class="org-find">${[["徵件公告", "open call OR 徵件 OR 公募"], ["歷屆藝術家", "artists archive"], ["評審與策展人", "jury curator"], ["合作單位", "partners"], ["跟台灣有關的", "Taiwan OR 台灣"]].map(([l, q]) => `<a href="${esc(site(q))}" target="_blank" rel="noopener">${l}</a>`).join("")}</p>`)}
      ${sec("筆記", `<textarea data-org-note="${esc(s.id)}" rows="4" placeholder="只存在這台電腦" aria-label="筆記">${esc(notes[s.id] || "")}</textarea>`)}
    </div>`;
  }
  function draw() {
    const el = document.getElementById("viewOrg"), xs = list();
    if (!xs.some(s => s.id === sel)) sel = wide.matches ? xs[0]?.id || "" : "";
    const groups = Object.keys(GROUP).map(k => [k, xs.filter(s => s.region === k)]).filter(g => g[1].length);
    const opt = (vs, cur) => vs.map(([v, l]) => `<option value="${v}"${cur === v ? " selected" : ""}>${l}</option>`).join("");
    if (!document.getElementById("orgTools")) el.innerHTML = `<div class="ctrl org-ctrl" id="orgTools"></div><div id="orgBody"></div>`;
    const tools = document.getElementById("orgTools");
    if (!tools.childElementCount) tools.innerHTML = `<input type="search" id="orgQ" aria-label="搜尋機構" placeholder="搜尋機構、國家、筆記"><select id="orgRegion" aria-label="地區"></select><select id="orgKind" aria-label="類型"></select><button class="pick" id="orgStar" type="button">只看 ★</button><form id="orgNew" class="org-new"><input name="title" maxlength="140" required placeholder="自己加一個機構" aria-label="機構名稱"><button class="btn ghost" type="submit">加入</button></form>`;
    document.getElementById("orgRegion").innerHTML = opt(REGION.filter(r => r[0] !== "mine" || watch.length), f.region);
    document.getElementById("orgKind").innerHTML = opt(KIND, f.kind);
    const st = document.getElementById("orgStar"); st.classList.toggle("on", f.star); st.setAttribute("aria-pressed", f.star);
    const cur = all().find(s => s.id === sel);
    document.getElementById("orgBody").innerHTML = xs.length ? `<div class="split"><div class="lcol">${groups.map(([k, g]) => `<h2 class="grp">${GROUP[k]}<span class="n">${g.length}</span></h2><div class="rows">${g.map(row).join("")}</div>`).join("")}</div><aside class="rcol" aria-label="機構資料">${cur ? pane(cur) : ""}</aside></div>`
      : `<div class="empty"><p>沒有符合的機構。</p><button class="btn ghost" type="button" data-org-clear>清除篩選</button></div>`;
  }
  function pick(id) {
    sel = id; const s = all().find(x => x.id === id); if (!s) return;
    document.querySelectorAll("#orgBody [data-org]").forEach(el => el.classList.toggle("sel", el.dataset.org === id));
    if (wide.matches) { const r = document.querySelector("#orgBody .rcol"); r.innerHTML = pane(s); r.scrollTop = 0; }
    else { document.getElementById("detailBody").innerHTML = `<button class="close" data-close aria-label="關閉">×</button>` + pane(s); document.getElementById("detail").showModal(); }
  }
  const save = () => store.set("radarResearch", { cycles: extra.cycles, works: extra.works, pins, notes });
  async function setWatch(next) { watch = next; await store.set("radarOrgWatch", next); }
  // 反查和手動加入共用
  async function add(items) {
    const next = [...watch];
    for (const x of items) {
      const title = String(x.title || "").trim().slice(0, 140); if (!title) continue;
      const known = official.some(s => s.name.toLowerCase() === title.toLowerCase() || (x.url && A.host(s.url) === A.host(x.url)));
      if (known || next.some(w => w.title.toLowerCase() === title.toLowerCase())) continue;
      next.push({ title, url: safeHttpUrl(x.url) || "", from: x.from || "", origin: safeHttpUrl(x.origin) || "" });
    }
    const n = next.length - watch.length; if (n) await setWatch(next); return n;
  }
  document.addEventListener("click", async e => {
    const q = s => e.target.closest?.(s); let x;
    if ((x = q("[data-org-pin]"))) { e.stopImmediatePropagation(); const id = x.dataset.orgPin; pins[id] ? delete pins[id] : pins[id] = true; await save(); draw(); return; }
    if ((x = q("[data-org-drop]"))) { const id = x.dataset.orgDrop; await setWatch(watch.filter(w => watchId(w) !== id)); delete pins[id]; delete notes[id]; await save(); sel = ""; if (document.getElementById("detail").open) document.getElementById("detail").close(); draw(); toast("已移除"); return; }
    if (q("[data-org-clear]")) { Object.assign(f, { q: "", region: "all", kind: "all", star: false }); document.getElementById("orgQ").value = ""; draw(); return; }
    if (q("#orgStar")) { f.star = !f.star; draw(); return; }
    if ((x = q("#orgBody [data-org]"))) pick(x.dataset.org);
  }, true);
  document.addEventListener("keydown", e => {
    if (state.view !== "org" || e.target.closest?.("input,textarea,select")) return;
    if (["Enter", " "].includes(e.key) && e.target.dataset?.org) { e.preventDefault(); pick(e.target.dataset.org); return; }
    if (!["ArrowDown", "ArrowUp"].includes(e.key) || !wide.matches || e.target.closest?.("button,a")) return;
    const rows = [...document.querySelectorAll("#orgBody [data-org]")], i = rows.findIndex(r => r.dataset.org === sel), n = rows[Math.max(0, Math.min(rows.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))];
    if (n) { e.preventDefault(); pick(n.dataset.org); n.scrollIntoView({ block: "nearest" }); }
  });
  document.addEventListener("input", e => {
    if (e.target.id === "orgQ") { f.q = e.target.value; draw(); }
    if (e.target.dataset?.orgNote !== undefined) { const id = e.target.dataset.orgNote, v = e.target.value.slice(0, 4000); v.trim() ? notes[id] = v : delete notes[id]; clearTimeout(timer); timer = setTimeout(save, 400); }
  });
  document.addEventListener("change", e => {
    if (e.target.id === "orgRegion") { f.region = e.target.value; draw(); }
    if (e.target.id === "orgKind") { f.kind = e.target.value; draw(); }
  });
  document.addEventListener("submit", async e => {
    if (e.target.id === "orgNew") {
      e.preventDefault(); const title = new FormData(e.target).get("title").trim();
      const hit = all().find(s => s.name.toLowerCase() === title.toLowerCase());
      if (hit) { toast("這個機構已經有了"); sel = hit.id; } else if (await add([{ title }])) { sel = `w:${title.toLowerCase()}`; Object.assign(f, { region: "all", kind: "all", star: false, q: "" }); document.getElementById("orgQ").value = ""; toast("已加入機構"); }
      e.target.reset(); draw();
    }
    if (e.target.dataset?.orgUrl) {
      e.preventDefault(); const raw = new FormData(e.target).get("url").trim(), url = safeHttpUrl(raw);
      if (raw && !A.watchSources([{ title: "x", url }]).length) { toast("請填 https 開頭的公開網址"); return; }
      await setWatch(watch.map(w => watchId(w) === e.target.dataset.orgUrl ? { ...w, url } : w)); draw(); toast("已儲存");
    }
  });
  async function init() {
    const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
    const saved = obj(await store.get("radarResearch"));
    pins = Object.fromEntries(Object.entries(obj(saved.pins)).filter(x => x[1]));
    notes = Object.fromEntries(Object.entries(obj(saved.notes)).filter(x => typeof x[1] === "string"));
    const ok = xs => (Array.isArray(xs) ? xs : []).filter(x => x && x.id && safeHttpUrl(x.url));
    extra = { cycles: ok(saved.cycles).filter(x => x.series && (x.open || x.close)), works: ok(saved.works).filter(x => x.title && x.artist) };
    const w = await store.get("radarOrgWatch"); watch = (Array.isArray(w) ? w : []).filter(x => typeof x?.title === "string" && x.title.trim());
  }
  return { draw, init, add, sources: () => A.watchSources(watch), hosts: () => new Set([...SOURCES, ...watch].map(s => A.host(s.url)).filter(Boolean)) };
})();
