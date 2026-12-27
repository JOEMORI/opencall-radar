// 本機解析，來信和網頁只以字串處理，不建立外部圖片或 iframe。
(function(root){
  "use strict";
  const S=root.OpenCallScanner;
  const src={name:"匯入",tags:["photo","residency","curator","photobook"]};
  const junk=/unsubscribe|manage (?:my )?preferences|privacy policy|opt.?out|取消訂閱|退訂|隱私權|view in browser|[?&](?:token|signature|auth|access_token)=/i;
  function link(raw){
    if(junk.test(raw))return "";
    try{
      const u=new URL(S.cleanClipUrl(raw));
      return u.username||u.password?"":u.href;
    }catch{return "";}
  }
  function bin(raw,cs) {
    const b=Uint8Array.from(raw,c=>c.charCodeAt(0));
    try{return new TextDecoder(cs).decode(b);}catch{return new TextDecoder().decode(b);}
  }
  function email(raw,level=0){
    if(level>6)return "";
    const i=raw.search(/\r?\n\r?\n/);
    if(i<0)return raw;
    const head=raw.slice(0,i).replace(/\r?\n[ \t]+/g," ");
    let body=raw.slice(i).replace(/^\r?\n\r?\n/,"");
    if(/^Content-Disposition:\s*attachment/im.test(head))return "";
    const kind=head.match(/^Content-Type:\s*([^\s;]+)/im)?.[1]?.toLowerCase()||"text/plain";
    const boundary=head.match(/boundary\s*=\s*"?([^";\r\n]+)/i)?.[1];
    if(kind.startsWith("multipart/")&&boundary){
      const parts=body.split("--"+boundary.trim()).slice(1,60).filter(t=>!t.startsWith("--")).map(t=>email(t.trimStart(),level+1)).filter(Boolean);
      return kind==="multipart/alternative"?parts.find(x=>/<a\b|<html\b/i.test(x))||parts[0]||"":parts.join("\n\n");
    }
    if(!/^text\/(plain|html)$/.test(kind))return "";
    const cs=head.match(/charset\s*=\s*"?([\w-]+)/i)?.[1]||"utf-8";
    if(/encoding:\s*base64/i.test(head))body=bin(atob(body.replace(/\s/g,"")),cs);
    if(/encoding:\s*quoted-printable/i.test(head))body=bin(body.replace(/=\r?\n/g,"").replace(/=([a-f\d]{2})/ig,(_,v)=>String.fromCharCode(parseInt(v,16))),cs);
    return body;
  }
  function plain(raw,base=""){
    return raw.replace(/<(script|style|head|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi," ")
      .replace(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,(_,url,t)=>{
        const label=S.stripTags(t);
        if(junk.test(label+" "+url))return "";
        try{return label+" "+link(new URL(url.replace(/&amp;/g,"&"),base||undefined).href)+"\n";}catch{return label;}
      }).replace(/<(?:br\b[^>]*|\/(?:li|tr|h[1-6]|p|div|article|section))>/gi,"\n")
      .split("\n").map(t=>S.stripTags(t)).join("\n").replace(/\n{3,}/g,"\n\n");
  }
  const urlPattern=/https?:\/\/[^\s<>"'，。、；）】」]+/ig;
  const links=s=>[...new Set((s.match(urlPattern)||[]).map(u=>link(u.replace(/[.,;:!)]+$/,""))).filter(Boolean))];
  const call=/open[\s-]?call|call for|submit|fellowship|residen(?:cy|ce|cies)|grant|photo(?:graphy|book)|artist.?in.?residence|portfolio review|award|徵[件選稿]|補助|獎助|徵求|駐[村地留]|攝影|公開招募|摄影|驻留|征集|公募|滞在制作|写真|모집|레지던시|공모/i;
  const org=/foundation|biennal|biennial|festival|museum|gallery|galleries|arts? cent(?:er|re)|photography cent(?:er|re)|institute|residenc[ey]|council|association|studio|darkroom|kunst|kultur|出版社|圖書室|基金會|基金会|藝術村|美術館|博物館|藝術空間|文化局|攝影[節館]|影像[節館]|雙年展|駐村|藝術中心|影像中心|畫廊|大學|文化部|藝術節|写真祭|写真美術館|ギャラリー|レジデンス|芸術祭|문화재단|미술관|사진제|갤러리|레지던시/i;
  function organizations(text){
    const rows=new Map();
    for(const line of text.split(/\n|[；;]/)){
      const url=links(line)[0]||"";
      const fragments=line.replace(urlPattern," ").replace(/\b(?:organised by|organized by|sponsored by|partner[s]?|hosted by|supported by|jurors?)\s*:?\s*|(?:合作單位|主辦單位|贊助單位|評審|協辦單位|進駐機構)[：: ]*/gi,"")
        .split(/[,，、｜|]|\s+[–—•]\s+|[：:]/);
      for(let part of fragments){
        part=part.replace(/^[\s*●•#\d.()／/–—-]+/,"").trim();
        if(!org.test(part)||part.length>105||part.length<3||/@/.test(part))continue;
        const k=part.toLowerCase();
        if(!rows.has(k)||url)rows.set(k,{title:part,url,org:true});
      }
    }
    return [...rows.values()];
  }
  function extract(raw,base="",reverse=false){
    const feed=/<(?:rss|feed|rdf:RDF)\b/i.test(raw);
    if(feed&&!reverse){
      const items=S.parseFeed(raw,base||"https://invalid.local/",src);
      if(items.length)return items.filter(x=>!x.url.includes("//invalid.local/")).map(x=>({...x,note:x.snippet}));
    }
    const text=/<(?:[\w]+)[^>]*>/i.test(raw)?plain(raw,base):raw;
    if(reverse)return organizations(text);
    const lines=text.split(/\r?\n/).map(t=>t.trim()).filter(t=>t&&!junk.test(t));
    const parts=[];let cur=[],hasURL=false;
    const flush=()=>{if(cur.length)parts.push(cur.join("\n"));cur=[];hasURL=false;};
    for(const l of lines){
      const hasCall=call.test(l.replace(urlPattern,""));
      if(cur.length && ((hasCall&&(hasURL||S.findDeadline(cur.slice(-2).join(" ")))&&!/^(?:apply|submit|deadline|截止|申請至|報名至)/i.test(l))||/^[-=]{3,}$/.test(l)))flush();
      if(/^[-=]{3,}$/.test(l))continue;
      cur.push(l);hasURL||=links(l).length>0;
    }
    flush();
    const rows=[];
    for(const part of parts){
      const content=part.replace(urlPattern,"").trim();
      if(parts.length>1&&!call.test(content)&&!S.findDeadline(content)&&!links(part).length)continue;
      const named=content.split("\n").map(l=>l.trim()).filter(l=>l.length>=3&&!S.isGenericTitle(l)&&!/^(?:deadlines?|截止|締切|마감|申請|報名|收件|投件|即日起|submissions?|applications?|apply|submit|fees?|費用|資格)/i.test(l));
      const title=(named.find(l=>call.test(l))||named[0]||content.split("\n")[0]||"待補名稱").slice(0,175);
      const info=S.describeClip(content,title);
      const urls=links(part); if(!urls.length)urls.push(link(base));
      for(const url of urls)rows.push({...info,title,url,note:content.slice(0,650)});
    }
    return rows;
  }
  root.OpportunityIntake={link,plain,email,extract,organizations};
})(self);
