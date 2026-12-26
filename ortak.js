// Dil: sayfa Türkçe yazılı, İngilizcesi data-en içinde. Seçim diğer sayfalarda da hatırlanır.
const kayitli=(()=>{try{return localStorage.dil}catch(e){}})();
let dil=kayitli||((navigator.language||"").startsWith("tr")?"tr":"en");
const L=(tr,en)=>dil=="tr"?tr:en, $=i=>document.getElementById(i);
const SAKIN=matchMedia("(prefers-reduced-motion:reduce)").matches;
const karis=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
document.querySelectorAll("[data-en]").forEach(e=>e.dataset.tr=e.textContent);
const BASLIK=[document.title,document.documentElement.dataset.baslikEn];
function dilYaz(){
  document.documentElement.lang=dil;document.title=L(...BASLIK);
  document.querySelectorAll("[data-en]").forEach(e=>e.textContent=e.dataset[dil]);
  document.querySelectorAll("img[data-dilli]").forEach(e=>e.src=e.dataset.dilli.replace("*",dil));
  document.querySelectorAll("a[href*='play.google.com']").forEach(e=>e.href=e.href.replace(/&hl=\w+|$/,"&hl="+dil));
  const d=$("dil");d.textContent=L("English","Türkçe");d.lang=L("en","tr");
  dispatchEvent(new Event("dil"));
}
$("dil").onclick=()=>{dil=L("en","tr");try{localStorage.dil=dil}catch(e){}dilYaz()};
addEventListener("DOMContentLoaded",dilYaz);
