/* 掃描頻率與「下次可能什麼時候開始收件」的推算。背景與頁面共用。 */
(function(root){
  "use strict";
  const host=u=>{try{return new URL(u).hostname.replace(/^www\./,"");}catch{return "";}};
  const readable=s=>!!s?.url&&s.readable!==false&&s.scanMethod!=="manual";
  function hours(s){
    if(!readable(s))return 0;
    if(s.news)return 24;
    if(["rss","api"].includes(s.scanMethod))return 6;
    if(s.tier==="core")return 12;
    if(s.kind==="fund"||s.tags?.includes("residency")&&s.kind==="org")return 24;
    if(s.kind==="hub"||s.repost)return 72;
    return 48;
  }
  function interval(s,st={},custom={}){
    const h=hours(s);if(!h)return 0;
    const n=Number(custom[s.id]);if(n===-1)return 0; // 暫停
    const base=[6,12,24,48,72,168,720].includes(n)?n:h;
    return st.failures?Math.min(720,Math.max(base,6*2**Math.min(st.failures,6))):base;
  }
  function due(s,st={},custom={},now=Date.now()){
    const h=interval(s,st,custom);return h>0&&(!Date.parse(st.checkedAt)||Date.parse(st.checkedAt)+h*3600000<=now);
  }
  function predict(rows,today){
    const r=[...new Map(rows.filter(x=>x.open&&x.open<=today).sort((a,b)=>a.open.localeCompare(b.open)).map(x=>[x.open.slice(0,4),x])).values()];
    if(r.length<2)return null;
    const gaps=r.slice(1).map((x,i)=>+x.open.slice(0,4)-Number(r[i].open.slice(0,4)));
    if(new Set(gaps).size!==1||![1,2].includes(gaps[0]))return null;
    const year=+r.at(-1).open.slice(0,4)+gaps[0];
    const days=r.map(x=>Date.parse("2000-"+x.open.slice(5))/86400000);
    const lo=Math.min(...days),hi=Math.max(...days);
    const asDate=n=>year+new Date(n*86400000).toISOString().slice(4,10).replace("02-29",new Date(Date.UTC(year,1,29)).getUTCMonth()===1?"02-29":"02-28");
    const start=asDate(lo),end=asDate(hi);
    return {start,end,step:gaps[0],size:r.length,level:r.length>=3&&hi-lo<=30?"中等":"低",status:today>end?"逾往年窗口":today>=start?"進入觀察期":Date.parse(start)-Date.parse(today)<=30*86400000?"30 天內":"尚待觀察"};
  }
  // 自己加的機構，填了公開 HTTPS 網址就能掃描
  function watchSources(rows){
    return (Array.isArray(rows)?rows:[]).flatMap(w=>{
      const name=String(w?.title||"").trim();
      try{
        const u=new URL(w.url);
        if(!name||u.protocol!=="https:"||u.username||u.port||!u.hostname.includes(".")||/^[\d.]+$|\.(?:local|localhost|internal)$/.test(u.hostname))return [];
        return [{id:"w:"+name.toLowerCase(),name,url:u.href,kind:"org",region:"global",mine:true,monitorPage:true,scanMethod:"official",tags:["photo","photocur","curator","photobook","residency"]}];
      }catch{return [];}
    });
  }
  // 背景掃描、頁面掃描、右鍵存、匯入都會寫線索，排隊寫才不會互相蓋掉
  const lock=fn=>root.navigator?.locks?root.navigator.locks.request("radar-inbox",fn):fn();
  root.RadarIntel={watchSources,lock,host,readable,hours,interval,due,predict};
})(self);
