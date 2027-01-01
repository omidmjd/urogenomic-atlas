const fallback={
 genes:[["BRCA1","ترمیم همولوگ DNA","سرطان‌های ارثی"],["BRCA2","ترمیم همولوگ DNA","سرطان پروستات"],["ATM","پاسخ به آسیب DNA","چرخه سلولی"],["HOXB13","تنظیم رونویسی","استعداد سرطان پروستات"],["VHL","پاسخ به هیپوکسی","سرطان کلیه"],["AR","محور آندروژن","زیست‌شناسی پروستات"],["CFTR","انتقال یونی","فقدان مادرزادی وازدفران"],["AZF","کروموزوم Y","نارسایی اسپرم‌سازی"],["TEX11","میوز","آزواسپرمی"],["CATSPER1","حرکت اسپرم","اختلال حرکت اسپرم"]],
 conditions:[["سرطان پروستات","BRCA1, BRCA2, ATM, HOXB13"],["سرطان مثانه","FGFR3, TP53, ERCC2"],["سرطان کلیه","VHL, PBRM1, BAP1, FH"],["سرطان بیضه","KIT, KRAS, 12p"],["ناباروری مردان","AZF, CFTR, TEX11, NR5A1"]],
 pathways:[["ترمیم همولوگ DNA","BRCA1, BRCA2, PALB2, RAD51"],["Mismatch repair","MLH1, MSH2, MSH6, PMS2"],["محور آندروژن","AR, SRD5A2, CYP17A1"],["اسپرم‌سازی و میوز","TEX11, SYCP3, DMC1"],["PI3K–AKT–mTOR","PTEN, PIK3CA, AKT1, TSC1"]],
 therapies:[["مهارکننده PARP","Olaparib / Rucaparib","اندیکاسیون‌محور؛ برچسب جاری بررسی شود"],["مهارکننده FGFR","Erdafitinib","فقط در اندیکاسیون‌های مشخص و منتخب"],["ایمونوتراپی","Pembrolizumab و سایر عوامل","وابسته به نوع سرطان و اندیکاسیون"],["ژن‌درمانی ناباروری","رویکردهای پژوهشی","تحقیقاتی؛ درمان استاندارد تأییدشده نیست"]]
};
let D={...fallback},tab="genes";
const panel=document.querySelector("#panel"),search=document.querySelector("#search");
const labels={genes:"ژن‌ها",conditions:"بیماری‌ها",pathways:"مسیرها",therapies:"درمان‌ها",fertility:"ناباروری",about:"درباره اطلس"};
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function card(title,body,tag=""){return '<article class="item"><h3>'+esc(title)+'</h3>'+body+(tag?'<span class="pill">'+esc(tag)+'</span>':"")+'</article>'}
function render(){
 if(tab==="about"){panel.innerHTML=card("درباره اطلس",'<p>چارچوب پژوهشی ژنوم انسانی با مرجع GRCh38. داده‌های فعلی نمونه و گزیده‌اند و بانک جامع محسوب نمی‌شوند.</p><p>منابع پیشنهادی: Ensembl، NCBI، ClinVar، ClinGen، OMIM، Orphanet، Reactome، KEGG، FDA، EMA و ClinicalTrials.gov.</p><p>هر رکورد باید شناسه منبع، نسخه، تاریخ دریافت، سطح شواهد و وضعیت بازبینی داشته باشد.</p>',"نسخه پژوهشی");return}
 let rows=[];
 if(tab==="genes") rows=(D.genes||[]).map(x=>Array.isArray(x)?x:[x.symbol,x.pathways?.join(" · "),x.clinical_note]);
 if(tab==="conditions") rows=(D.conditions||[]).map(x=>Array.isArray(x)?x:[x.name,(x.genomic_topics||[]).join(", "),x.evidence_note]);
 if(tab==="pathways") rows=(D.pathways||[]).map(x=>Array.isArray(x)?x:[x.name,(x.genes||[]).join(", "),x.resource]);
 if(tab==="therapies") rows=(D.therapies||[]).map(x=>Array.isArray(x)?x:[x.label,(x.examples||[]).join(", "),x.note]);
 if(tab==="fertility") rows=(D.conditions||[]).filter(x=>/reproductive|fertility/i.test((x.domain||"")+" "+x.id)).map(x=>[x.name,(x.genomic_topics||[]).join(", "),x.evidence_note]);
 const q=search.value.trim().toLowerCase();
 rows=rows.filter(r=>r.join(" ").toLowerCase().includes(q));
 panel.innerHTML=rows.length?'<div class="grid">'+rows.map(r=>card(r[0],r.slice(1).map(v=>'<p>'+esc(v)+'</p>').join(""),tab==="therapies"?"سطح مجوز و اندیکاسیون باید جداگانه راستی‌آزمایی شود":"منبع و شواهد نیازمند بازبینی")).join("")+'</div>':'<p class="muted">موردی یافت نشد.</p>';
}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===b));render()}));
search.addEventListener("input",render);
async function loadCatalog(){
 try{
  const [g,d,p,t]=await Promise.all(["genes","diseases","pathways","therapies"].map(n=>fetch("data/"+n+".json").then(r=>{if(!r.ok)throw Error(n);return r.json()})));
  D.genes=g.genes;D.conditions=d.diseases;D.pathways=p.pathways;D.therapies=t.categories;render();
 }catch(e){console.info("Using bundled fallback catalogue (local file mode or data unavailable).",e)}
}
render();loadCatalog();
