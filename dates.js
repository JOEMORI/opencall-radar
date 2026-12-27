// 以使用者電腦的當地日期計算，每次開頁面都重新算
function startOfToday() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}
function parseDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function daysLeft(s) {
  return Math.round((parseDate(s) - startOfToday()) / 86400000);
}
// 主辦方當地的截止時刻，換成這台電腦的時間；官網沒寫幾點的回傳 null
const dueCache = new Map();
function tzOffset(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ms;
}
function dueInstant(o) {
  if (!o.deadline || !o.dueTime || !o.tz) return null;
  const key = `${o.deadline}|${o.dueTime}|${o.tz}`;
  if (dueCache.has(key)) return dueCache.get(key);
  const [y, m, d] = o.deadline.split("-").map(Number);
  const [h, mi] = o.dueTime.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, mi);
  let t = guess - tzOffset(guess, o.tz);
  t = guess - tzOffset(t, o.tz);
  const due = new Date(t);
  dueCache.set(key, due);
  return due;
}
const localDay = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
// 還剩幾天：有截止時刻的，用換算後的當地日期算
function daysTo(o) {
  const t = dueInstant(o);
  return daysLeft(t ? localDay(t) : o.deadline);
}
// 過了沒：有截止時刻的看時刻，沒有的看日期
function isOver(o) {
  const t = dueInstant(o);
  return t ? t.getTime() < Date.now() : daysLeft(o.deadline) < 0;
}

function calendarDay(o) {
  const t = dueInstant(o);
  return t ? localDay(t) : o.deadline;
}
function calendarRange(o) {
  const t=dueInstant(o);
  if(t){
    const utc=d=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z/,"Z");
    return {start:utc(t),end:utc(new Date(+t+60000)),kind:""};
  }
  const n=parseDate(o.deadline); n.setDate(n.getDate()+1);
  return {start:o.deadline.replaceAll("-",""),end:localDay(n).replaceAll("-",""),kind:";VALUE=DATE"};
}

// 補助多輪次依各輪的當地截止時刻切換，背景與前景共用。
function currentRound(f){
  if(f.status==="rolling")return {...f,deadline:null};
  if(!f.rounds)return f;
  const r=f.rounds.find(x=>!isOver({...f,...x}));
  return {...f,...r,deadline:r?.deadline||null,opens:r?.opens||null,starts:r?.starts||null,status:r&&!r.est?"open":"estimated"};
}
