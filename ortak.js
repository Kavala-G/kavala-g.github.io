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
// Ekran görüntüsüne tıklayınca büyüğü açılır; oklarla gezilir, Esc ya da boşluğa tıklamak kapatır.
const kareler=[...document.querySelectorAll(".kaydir button")];
if(kareler.length){
  const p=document.createElement("dialog"),ok=y=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${y}"/></svg>`;let no=0;
  p.className="buyuk";p.setAttribute("aria-label",document.querySelector(".kaydir").getAttribute("aria-label"));
  p.innerHTML=`<button type="button" class="geri" aria-label="${L("Önceki","Previous")}">${ok("M15 5l-7 7 7 7")}</button><img width="540" height="960" alt=""><button type="button" class="ileri" aria-label="${L("Sonraki","Next")}">${ok("M9 5l7 7-7 7")}</button><button type="button" class="kapat" aria-label="${L("Kapat","Close")}">${ok("M6 6l12 12M18 6L6 18")}</button>`;
  document.body.append(p);
  const goster=n=>{no=(n+kareler.length)%kareler.length;const k=kareler[no].firstElementChild,b=p.querySelector("img");b.src=k.src;b.alt=k.alt};
  kareler.forEach((k,i)=>k.onclick=()=>{goster(i);p.showModal()});
  p.onclick=e=>{const b=e.target.closest("button");if(!b){if(e.target==p)p.close()}else if(b.className=="kapat")p.close();else goster(no+(b.className=="ileri"?1:-1))};
  p.onkeydown=e=>{const y={ArrowRight:1,ArrowLeft:-1}[e.key];if(y)goster(no+y)};
  p.onclose=()=>kareler[no].focus();
}
