// 頁面與背景共用：優先度計算、地區清單
self.ASIA = ["tw", "ea", "sea", "sa"];
// Creative Europe 參與國（Culture Moves Europe 等用）
self.CE = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "NO", "IS", "LI", "AL", "BA", "ME", "MK", "RS", "GE", "AM", "UA", "XK"];

// me：{ residence, photobook }；mode："all" / "photo" / "curator"
// 預計回台：me.moveMonth = "YYYY-MM"；截止日在回台之後的歐洲、荷蘭居住限定項目就不符合
self.afterMove = function (o, me) {
  if (!me.moveMonth || me.residence === "tw" || !o.deadline) return false;
  return o.deadline >= me.moveMonth + "-01";
};

// 優先度：能不能投、拿到什麼、要付多少，加總後只有前面一小部分標「優先」
// o.gives：money 經費、stay 住宿、travel 旅費、studio 工作室、show 展出、publish 出版
self.fitScore = function (o, me, mode) {
  const roles = mode === "photo" || mode === "curator" ? [mode] : ["photo", "curator"];
  const inEU = (me.residence === "nl" || me.residence === "eu") && !self.afterMove(o, me);
  const g = new Set(o.gives || []);
  let s = 0;
  const why = [], con = [];
  switch (o.twEligible || "yes") {
    case "yes": s += 3; break;
    case "eu": if (inEU) { s += 2; why.push("住歐洲可申請"); } else { s -= 6; con.push("需居住歐洲"); } break;
    case "nl": if (me.residence === "nl" && !self.afterMove(o, me)) { s += 2; why.push("在荷蘭可申請"); } else { s -= 6; con.push("需以荷蘭為基地"); } break;
    case "org": s -= 2; con.push("要找機構提名"); break;
    case "check": con.push("資格待確認"); break;
  }
  if (!o.for.some(f => roles.includes(f))) s -= 4;
  if (o.region === "tw") { s += 2; why.push("台灣"); }
  else if (self.ASIA.includes(o.region)) { s += 2; why.push("亞洲"); }
  if (g.has("money")) { s += 2; why.push("有經費"); }
  if (g.has("stay") && g.has("travel")) { s += 2; why.push("包住宿與旅費"); }
  else if (g.has("stay") || g.has("travel")) { s += 1; why.push(g.has("stay") ? "包住宿" : "補旅費"); }
  if (g.has("publish")) { s += me.photobook ? 2 : 1; why.push("可以出版"); }
  else if (o.type === "photobook" && me.photobook) { s += 1; why.push("攝影書"); }
  if (g.has("show")) { s += 1; why.push("會展出"); }
  if (o.prestige >= 3) { s += 2; why.push("國際知名"); }
  else if (o.prestige === 2) s += 1;
  if (o.selfFunded) { s -= 3; con.push("要自費"); }
  if (o.fee === "paid") {
    const twd = self.FX && self.FX[o.feeCurrency] && o.feeAmount ? o.feeAmount * self.FX[o.feeCurrency] : 0;
    s -= twd > 1500 ? 2 : 1; con.push("要報名費");
  }
  const limit = self.studentCheck(o, me);
  if(limit){con.push(limit[1]);s=Math.min(s,limit[0]==="bad"?5:8);}
  if(["check","org"].includes(o.twEligible))s=Math.min(s,8);
  const level = s >= 9 ? ["hi", "優先"] : s >= 6 ? ["mid", "可以考慮"] : ["lo", "較不適合"];
  return { s, level, why, con };
};

// 補助的資格（相對於使用者）：回傳 [等級, 文字] 或 null（可直接申請）
self.fundElig = function (f, me) {
  const out = [];
  const inEU = me.residence === "nl" || me.residence === "eu";
  const after = self.afterMove(f, me);
  const before = me.moveMonth && me.residence !== "tw";
  switch (f.twEligible || "yes") {
    case "eu": out.push(!inEU ? ["bad", "需居住歐洲・不符合"] : after ? ["bad", "需住歐洲・回台後才截止"] : ["fine", before ? "需住歐洲・回台前可申請" : "需居住歐洲・符合"]); break;
    case "nl": out.push(me.residence !== "nl" ? ["bad", "需以荷蘭為基地・不符合"] : after ? ["bad", "需住荷蘭・回台後才截止"] : ["fine", before ? "需住荷蘭・回台前可申請" : "需以荷蘭為基地・符合"]); break;
    case "org": out.push(["warn", "需機構提名"]); break;
    case "check": out.push(["ask", "資格待確認"]); break;
  }
  if (f.noStudents) out.push(me.student ? ["later", "在學不能申請・畢業後"] : ["fine", "限非在學"]);
  return out;
};

// 只使用簡章已確認的例外。不知道學位時保留待確認。
self.studentCheck = (o,me) => {
  if (!me.student) return null;
  const rule=o.studentRule||(o.noStudents?"none":"");
  if(!rule)return null;
  if(rule==="during")return ["warn","進駐期間不可在學，請核對畢業時間"];
  if(rule==="check")return ["ask","在學資格依組別或身分而異，請查簡章"];
  if(rule==="none")return ["bad","在學者不能申請"];
  const allowed={graduate:["master","phd","candidate"],phd:["phd","candidate"],candidate:["candidate"]};
  const note={graduate:"碩博士除外",phd:"博士生除外",candidate:"博士候選人除外"}[rule];
  if(!note || allowed[rule].includes(me.studentLevel))return null;
  if(!me.studentLevel||me.studentLevel==="unknown")return ["ask","請確認學位，在學限制有例外（"+note+"）"];
  if(/駐村期間不能是在學生/.test(o.eligibility||""))return ["warn","進駐時不可在學（"+note+"），請核對畢業日"];
  return ["bad","目前在學不符（"+note+"）"];
};
