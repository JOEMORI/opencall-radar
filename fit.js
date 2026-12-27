// 頁面與背景共用：優先度計算、地區清單
self.ASIA = ["tw", "ea", "sea", "sa"];
// Creative Europe 參與國（Culture Moves Europe 等用）
self.CE = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "NO", "IS", "LI", "AL", "BA", "ME", "MK", "RS", "GE", "AM", "UA", "XK"];

// 優先度：能不能投、拿到什麼、要付多少，加總後只有前面一小部分標「優先」
// o.gives：money 經費、stay 住宿、travel 旅費、studio 工作室、show 展出、publish 出版
self.fitScore = function (o, mode, foreign = false) {
  const roles = mode === "photo" || mode === "curator" ? [mode] : ["photo", "curator"];
  const g = new Set(o.gives || []);
  let s = 0;
  const why = [], con = [];
  switch (o.twEligible || "yes") {
    case "yes": s += 3; break;
    case "eu": s -= 3; con.push("限居住歐洲"); break;
    case "nl": s -= 3; con.push("限以荷蘭為基地"); break;
    case "org": s -= 2; con.push("要找機構提名"); break;
    case "check": con.push("資格待確認"); break;
  }
  if (mode === "photocur" ? !o.photocur : !o.for.some(f => roles.includes(f))) s -= 4;
  if (o.region === "tw") { s += 2; why.push("台灣"); }
  else if (self.ASIA.includes(o.region)) { s += 2; why.push("亞洲"); }
  // 比賽獎金只有得獎才拿得到，加分比補助和酬勞少
  if (g.has("money")) { if (o.type === "award") { s += 1; why.push("有獎金"); } else { s += 2; why.push("有經費"); } }
  if (g.has("stay") && g.has("travel")) { s += 2; why.push("包住宿與旅費"); }
  else if (g.has("stay") || g.has("travel")) { s += 1; why.push(g.has("stay") ? "包住宿" : "補旅費"); }
  if (g.has("publish")) { s += 1; why.push("可以出版"); }
  if (g.has("show")) { s += 1; why.push("會展出"); }
  if (o.prestige >= 3) { s += 2; why.push("國際知名"); }
  else if (o.prestige === 2) s += 1;
  if (o.selfFunded) { s -= 3; con.push("要自費"); }
  if (o.fee === "paid") {
    const twd = self.FX && self.FX[o.feeCurrency] && o.feeAmount ? o.feeAmount * self.FX[o.feeCurrency] : 0;
    s -= twd > 1500 ? 2 : 1; con.push("要報名費");
  }
  if (["eu", "nl", "check", "org"].includes(o.twEligible)) s = Math.min(s, 8);
  if (foreign && ["tw-res", "some", "check"].includes(o.nat)) s = Math.min(s, 8);
  const level = s >= 9 ? ["hi", "優先"] : s >= 6 ? ["mid", "可以考慮"] : ["lo", "較不適合"];
  return { s, level, why, con };
};

// 簡章寫的資格限制：[等級, 文字]，台灣籍能直接申請就是空的
self.fundElig = function (f) {
  const t = { eu: ["warn", "限居住歐洲"], nl: ["warn", "限以荷蘭為基地"], org: ["warn", "需機構提名"], check: ["ask", "資格待確認"] }[f.twEligible];
  return [...(t ? [t] : []), ...(f.noStudents ? [["warn", "在學者不能申請"]] : [])];
};

// 國籍：tw 限台灣籍、tw-res 台灣籍或有居留證、any 不限、some 限部分國籍、check 簡章沒寫清楚
// 設定關掉「限台灣籍的項目」後，限台灣籍的不顯示，其他的標出條件
self.natTag = o => {
  if (o.nat === "tw-res") return ["warn", o.natNote || "外籍要有台灣居留證"];
  if (o.nat === "some") return ["warn", o.natNote];
  if (o.nat === "check") return ["ask", o.natNote || "國籍待確認"];
  return o.nat === "any" && o.natNote ? ["info", o.natNote] : null;
};

// 簡章寫的在學限制
self.studentCheck = o => {
  const t = { none: "在學者不能申請", during: "進駐期間不可在學", graduate: "在學不能申請，碩博士生除外", phd: "在學不能申請，博士生除外", candidate: "在學不能申請，博士候選人除外", check: "在學資格依組別不同，看簡章" }[o.studentRule || (o.noStudents && !o.isFund ? "none" : "")];
  return t ? ["info", t] : null;
};
