(function(root){
  "use strict";
  const file=path=>chrome.runtime.getURL("vendor/"+path);
  const languages=["chi_tra","chi_sim","jpn","kor"];
  // 套件讀語言檔會先看 IndexedDB 的 keyval-store，直接放進去。
  // 不要改成把檔案內容傳給 createWorker：tesseract.js 7 會拿錯名稱，結果全部用英文辨識。
  const idb=(mode,run)=>new Promise((ok,no)=>{
    const open=indexedDB.open("keyval-store");
    open.onupgradeneeded=()=>open.result.createObjectStore("keyval");
    open.onerror=()=>no(open.error);
    open.onsuccess=()=>{
      const db=open.result,q=run(db.transaction("keyval",mode).objectStore("keyval"));
      q.onsuccess=()=>{ok(q.result);db.close();};q.onerror=()=>{no(q.error);db.close();};
    };
  });
  const key=lang=>"./"+lang+".traineddata";
  async function loadLang(lang,progress){
    if(!languages.includes(lang))return "eng";
    if(!await idb("readonly",s=>s.get(key(lang)))){
      progress("第一次用這個語言，正在下載語言檔…");
      const resp=await fetch("https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/main/"+lang+".traineddata",{credentials:"omit",signal:AbortSignal.timeout(45000)}).catch(()=>null);
      if(!resp?.ok)throw Error("語言檔下載失敗，可以自己下載後載入。");
      await installLang(lang,new Uint8Array(await resp.arrayBuffer()));
    }
    return lang+"+eng";
  }
  async function installLang(lang,bytes){
    if(!languages.includes(lang)||bytes.length<150000||bytes.length>25e6||bytes[0]!==24)throw Error("檔案不對，要選 tessdata_fast 的 .traineddata");
    await idb("readwrite",s=>s.put(bytes,key(lang)));
  }
  function canvas(w,h){
    const c=document.createElement("canvas");
    c.width=Math.ceil(w);c.height=Math.ceil(h);
    const ctx=c.getContext("2d",{alpha:false});ctx.fillStyle="white";ctx.fillRect(0,0,c.width,c.height);return c;
  }
  async function read(blob,lang,progress,force=false){
    let worker,task,port,lib,at="";
    async function recognize(c){
      if(!worker){
        const langs=await loadLang(lang,progress);
        progress("開始辨識圖片文字…");
        worker=await Tesseract.createWorker(langs,1,{
          workerPath:file("ocr/worker.min.js"),corePath:file("ocr/tesseract-core-lstm.js"),
          langPath:file("ocr"),gzip:false,workerBlobURL:false,cacheMethod:"readOnly",
          errorHandler:()=>{},logger:m=>{if(m.status==="recognizing text")progress(at+" 文字辨識 "+Math.round(m.progress*100)+"%");}
        });
        await worker.setParameters({tessedit_pageseg_mode:"11"});
      }
      // 中日文辨識結果每個字中間會夾空格，拿掉才比對得到日期和名稱
      return (await worker.recognize(c)).data.text.replace(/([\u3040-\u30ff\u3400-\u9fff\uff00-\uffef])[ \t]+(?=[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef])/g,"$1");
    }
    try{
      if(blob.type.startsWith("image/")){
        const img=await createImageBitmap(blob);
        const scale=Math.min(2,3000/Math.max(img.width,img.height));
        const c=canvas(img.width*scale,img.height*scale);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);img.close();
        return await recognize(c);
      }
      lib=await import(file("pdf/pdf.min.mjs"));
      lib.GlobalWorkerOptions.workerSrc=file("pdf/pdf.worker.min.mjs");
      if(typeof Worker!=="undefined"){
        port=new Worker(file("pdf/pdf.worker.min.mjs"),{type:"module"});
        lib.GlobalWorkerOptions.workerPort=port;
      }
      task=lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,
        cMapPacked:true,cMapUrl:file("pdf/cmaps/"),standardFontDataUrl:file("pdf/standard_fonts/"),
        wasmUrl:file("pdf/wasm/"),useWorkerFetch:false,maxImageSize:32000000});
      const doc=await task.promise;
      if(doc.numPages>60)throw Error("PDF 超過 60 頁，把需要的頁另存再選。");
      const pages=[];
      for(let i=1;i<=doc.numPages;i++){
        at="PDF 第 "+i+" / "+doc.numPages+" 頁";progress(at);
        const page=await doc.getPage(i);
        let t=force?"":(await page.getTextContent()).items.map(x=>(x.str||"")+(x.hasEOL?"\n":" ")).join("").trim();
        if(t.length<15){
          const unit=page.getViewport({scale:1});
          const vp=page.getViewport({scale:Math.min(3,2600/Math.max(unit.width,unit.height))});
          const c=canvas(vp.width,vp.height);
          await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
          t=await recognize(c)||t;
        }
        pages.push(t);page.cleanup();
      }
      return pages.join("\n\n");
    }finally{if(worker)await worker.terminate();if(task)await task.destroy();if(port){lib.GlobalWorkerOptions.workerPort=null;port.terminate();}}
  }
  root.RadarMedia={read,installLang};
})(self);
