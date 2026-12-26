// Türkçe sayfalar kökte, İngilizceleri en/ altında. en/ elle yazılmaz: _araclar/en-uret.py üretir.
const dil=document.documentElement.lang, KOK=dil=="en"?"../":"";
const L=(tr,en)=>dil=="tr"?tr:en, $=i=>document.getElementById(i);
const SAKIN=matchMedia("(prefers-reduced-motion:reduce)").matches;
const karis=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sakla=d=>{try{localStorage.dil=d}catch(e){}};
const diger=L("en","tr");
$("dil").addEventListener("click",()=>sakla(diger));
// Ziyaretçinin dili sayfanınkinden farklıysa diğer sürümü öner. Yönlendirme yok: arama motorları iki sürümü de görsün.
const tercih=(()=>{try{return localStorage.dil}catch(e){}})()||((navigator.language||"").startsWith("tr")?"tr":"en");
if(tercih!=dil){
  const o=document.createElement("div");o.className="oneri";o.lang=diger;
  o.innerHTML=`<a href="${$("dil").getAttribute("href")}">${L("View this page in English","Bu sayfayı Türkçe aç")}</a><button type="button" aria-label="${L("Close","Kapat")}">×</button>`;
  o.querySelector("a").onclick=()=>sakla(diger);
  o.querySelector("button").onclick=()=>{sakla(dil);o.remove()};
  document.body.append(o);
}
