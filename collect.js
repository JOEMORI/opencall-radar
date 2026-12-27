(()=>{
  "use strict";
  const queries=[
    "\"攝影\" \"駐村\" \"徵選\" -名單 -結果",
    "\"攝影書\" \"徵件\" -得獎",
    "\"攝影\" \"策展人\" \"徵件\" -結果",
    "\"写真\" \"キュレーター\" \"公募\"",
    "\"photography\" \"curators\" \"open call\" exhibition proposal",
    "\"photography\" \"curatorial\" fellowship OR grant",
    "\"写真\" \"滞在制作\" \"公募\"",
    "\"写真集\" \"募集\" \"出版\"",
    "\"사진\" \"레지던시\" \"국제\" \"모집\"",
    "\"사진\" \"오픈콜\" \"전시\"",
    "\"摄影\" \"驻留\" \"公开征集\"",
    "\"lens-based\" \"residency\" \"stipend\" Asia",
    "\"photography\" \"open call\" \"production budget\"",
    "\"photobook\" \"dummy\" \"publication grant\"",
    "\"photography commission\" \"open call\" documentary",
    "\"photo essay\" \"call for submissions\" magazine",
    "\"photography mentorship\" \"fully funded\" Asia",
    "\"artist residency\" \"darkroom\" \"accommodation\"",
    "\"photobook\" \"publishing proposal\" submissions",
    "\"攝影\" \"委託創作\" \"徵選\"",
    "\"写真\" \"暗室\" \"滞在制作\"",
    "\"photographie\" \"appel à candidatures\" résidence",
    "\"fotografía\" \"convocatoria\" residencia producción",
    "\"Fotografie\" \"Ausschreibung\" Stipendium",
    "\"fotografie\" \"open oproep\" werkperiode",
    "\"fotografi\" \"residensi\" \"panggilan terbuka\""
];
  const $=id=>document.getElementById(id), I=OpportunityIntake, S=OpenCallScanner;
  const search=q=>"https://www.google.com/search?q="+encodeURIComponent(q);
  const msg=m=>$("takeStatus").textContent=m;
  let channel="貼上文字",mode="",busy=false;
  const group=()=>$("takeMode").selectedOptions[0].textContent;
  const validURL=v=>I.link(v);
  // 匯入：電子報、海報、PDF、網頁變成線索；反查來的機構交給機構頁
  const domain=url=>{try{return new URL(url).hostname.replace(/^www\./,"");}catch{return "";}};
  $("queryList").innerHTML=queries.map((q,i)=>`<div><a target="_blank" rel="noopener noreferrer" href="${esc(search(q))}">${esc(q)}</a><button class="link" data-query="${i}">複製</button></div>`).join("");
  $("queryList").onclick=async e=>{
    const n=e.target.dataset.query;
    if(n!=null)try{await navigator.clipboard.writeText(queries[n]);toast("已複製搜尋詞");}catch{toast("複製失敗，直接選取文字");}
  };
  function reset(){
    $("takeRows").replaceChildren();$("takeActions").hidden=true;msg("");
  }
  const input=(k,name,v="",length=200)=>`<label>${name}<input data-field="${k}" value="${esc(v||"")}" maxlength="${length}"></label>`;
  function preview(){
    reset();mode=$("takeMode").value;
    const reverse=mode!=="call";
    const raw=$("takeText").value.trim();
    if(!raw)return msg("先貼上內容或選檔案。");
    if(raw.length>3000000)return msg("文字太長，分幾次貼。");
    if($("takeUrl").value&&!validURL($("takeUrl").value))return msg("網址不對，或裡面帶有登入資訊，換一個公開網址。");
    const rows=I.extract(raw,validURL($("takeUrl").value),reverse);
    if(!rows.length)return msg(reverse?"沒有抓到機構名稱，可以到「機構」頁自己加。":"沒有抓到徵件，看一下貼上的內容。");
    $("takeRows").innerHTML=rows.slice(0,150).map((x,i)=>{
      const hit=reverse?null:S.matchKnown(x,[...data,...funds,...PICTER],state.inbox);
      const flagged=hit?.known||reverse||x.title==="待補名稱"||(x.deadline&&daysLeft(x.deadline)<0);
      return `<div class="take-card">
        <label><input type="checkbox" data-use ${flagged?"":"checked"}> <b>${reverse?"機構":hit?.known?"雷達或線索裡已經有了":hit?.update?`可能是「${esc(hit.update.title)}」的新一屆或改期`:x.deadline&&daysLeft(x.deadline)<0?"已經截止":x.title==="待補名稱"?"要補名稱":"新的"}</b></label>
        ${input("title",reverse?"機構":"名稱",x.title)}
        ${input("url",reverse?"機構官網（選填）":"網址（選填）",x.url,2000)}
        ${reverse?"":`<div class="intake-bar"><label>分類<select data-field="category">${INBOX_CATEGORIES.map(([v,l])=>`<option value="${v}" ${v===x.category?"selected":""}>${l}</option>`).join("")}</select></label>
        ${input("dates","截止日（多輪用逗號分開）",(x.deadlines||[]).join(", "))}
        </div>${input("note","內容",(x.note||"").replace(/\s*\n+\s*/g,"　"),700)}`}
      </div>`;
    }).join("");
    $("takeActions").hidden=false;
    msg("抓到 "+rows.length+" 筆。"+(rows.length>150?"只列前 150 筆，其餘分批貼。":"")+(reverse?"勾選真的是機構的。":"看一下名稱和截止日，有錯直接改。"));
  }
  $("takeParse").onclick=preview;
  $("takeText").oninput=()=>{reset();channel="貼上文字";};
  $("takeMode").onchange=reset;$("takeUrl").oninput=reset;
  $("takeClear").onclick=()=>{reset();$("takeText").value=$("takeUrl").value="";channel="貼上文字";};
  $("takeToggle").onclick=()=>{
    const all=[...$("takeRows").querySelectorAll("[data-use]")];
    const on=all.some(el=>!el.checked);for(const el of all)el.checked=on;
  };
  async function saveItems(){
    const out=[];
    for(const row of $("takeRows").querySelectorAll(".take-card")){
      if(!row.querySelector("[data-use]").checked)continue;
      const v=Object.fromEntries([...row.querySelectorAll("[data-field]")].map(el=>[el.dataset.field,el.value.trim()]));
      const url=validURL(v.url);
      if(!v.title||(v.url&&!url))return msg("名稱不能空白，網址不確定可以留空。");
      if(mode!=="call"){out.push({title:v.title,url,from:group(),origin:validURL($("takeUrl").value)});continue;}
      const ds=[...new Set(v.dates.split(/[,、，\s]+/).filter(Boolean))].sort();
      if(ds.some(d=>!/^(?:20\d\d|2100)-\d\d-\d\d$/.test(d)||localDay(parseDate(d))!==d))return msg("日期寫成 2027-03-15，不確定就留空。");
      const x={title:v.title,url,deadlines:ds,deadline:ds.find(d=>daysLeft(d)>=0)||ds.at(-1)||""};
      const hit=S.matchKnown(x,[...data,...funds,...PICTER],[...state.inbox,...out]);
      if(hit?.known)continue;
      out.push({...x,rounds:S.roundsFor(v.note,ds),id:"take-"+crypto.randomUUID(),channel,category:v.category,
        createdAt:new Date().toISOString(),localOnly:!url,discoveredBy:"import",sourceId:"user",
        note:v.note,status:"pending",updateOf:hit?.update?.id||"",revised:!!hit?.revised});
    }
    if(!out.length)return msg("沒有勾選，或勾選的都已經有了。");
    let count=out.length;
    if(mode==="call"){
      const next=await RadarIntel.lock(async()=>{
        const now=(await chrome.storage.local.get("radarInbox")).radarInbox,all=[...out,...(Array.isArray(now)?now:state.inbox)].slice(0,2000);
        await chrome.storage.local.set({radarInbox:all});return all;
      });
      state.inbox=next;renderReview();
      $("reviewCount").textContent=next.filter(x=>x.status==="pending").length;
    }else{
      count=await Orgs.add(out);
    }
    const was=mode;reset();msg(was==="call"?`已存 ${count} 筆，在上面的「線索」。`:count?`已加 ${count} 個機構，到「機構」頁看。`:"這些機構都已經有了。");
  }
  $("takeSave").onclick=async()=>{
    $("takeSave").disabled=true;
    try{await saveItems();}catch(e){msg("儲存失敗。"+e.message);}finally{$("takeSave").disabled=false;}
  };
  async function work(fn){
    if(busy)return;
    busy=true;reset();
    const els=[...$("dropHere").querySelectorAll("input,textarea,select,button")];
    els.forEach(x=>x.disabled=true);
    try{await fn();}catch(e){msg("讀不到。"+(/Failed to fetch|NetworkError|aborted|timeout/i.test(e.message)?"這個網站不讓插件讀，":e.message+" ")+"改成複製文字貼上，或存成 PDF、截圖再選檔案。");}
    finally{busy=false;els.forEach(x=>x.disabled=false);}
  }
  async function readFile(f,name=f.name||"",remote=false){
    if(f.size>25e6)throw Error("檔案超過 25 MB。");
    msg("正在讀…");
    const media=/^(?:image\/(?:png|jpeg|webp)|application\/pdf)/i.test(f.type)||/\.pdf$/i.test(name);
    const eml=/\.eml$/i.test(name);
    let raw=media?await RadarMedia.read(f,$("takeLang").value,msg,$("forceOCR").checked):await f.text();
    if(eml)raw=I.email(raw);
    if(!remote)$("takeUrl").value="";
    channel=eml?"電子報":media?(f.type.startsWith("image/")?"海報辨識":"PDF 簡章"):/<(?:rss|feed)\b/i.test(raw)?"RSS / Atom":remote?"公開網頁":"本機文件";
    $("takeText").value=raw;preview();
  }
  function readURL(){
    return work(async()=>{
      const url=validURL($("takeUrl").value);
      if(!url.startsWith("https://")||!domain(url).includes(".")||/^(?:\d+\.){3}\d+$|\.local$|\.localhost$/.test(domain(url)))throw Error("只能讀 https 開頭的公開網址。");
      // 沒有這個網站的授權，瀏覽器會擋下讀取
      if(self.chrome?.permissions?.request&&!await chrome.permissions.request({origins:[new URL(url).origin+"/*"]}))throw Error("沒有授權讀這個網站，請改貼文字。");
      msg("正在讀…");
      const res=await fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(18000)});
      if(!res.ok)throw Error("網站回應 "+res.status);
      if(Number(res.headers.get("content-length"))>25e6)throw Error("檔案超過 25 MB。");
      await readFile(await res.blob(),new URL(url).pathname,true);
    });
  }
  $("readUrl").onclick=readURL;
  $("takeFile").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)work(()=>readFile(f));};
  $("takeModel").onchange=e=>{
    const f=e.target.files[0];e.target.value="";if(!f)return;
    work(async()=>{const lang=f.name.replace(/\.traineddata$/,"");if(f.size>25e6)throw Error("語言檔太大");
      await RadarMedia.installLang(lang,new Uint8Array(await f.arrayBuffer()));$("takeLang").value=lang;msg("已載入 "+lang+"。");});
  };
  const drop=$("dropHere");
  drop.ondragover=e=>{e.preventDefault();drop.classList.add("drag");};
  drop.ondragleave=()=>drop.classList.remove("drag");
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove("drag");const f=e.dataTransfer.files[0];if(f)work(()=>readFile(f));};
  $("takeText").onpaste=e=>{const f=e.clipboardData.files[0];if(f){e.preventDefault();work(()=>readFile(f));}};
})();
