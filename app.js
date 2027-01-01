"use strict";
const D=window.UROGENOMIC_DATA||{genes:[],conditions:[],pathways:[],therapies:[]};
let tab="genes";
const panel=document.querySelector("#panel"),search=document.querySelector("#search");
const tabs=[...document.querySelectorAll("[data-tab]")];
const sources={"NCBI Gene":"https://www.ncbi.nlm.nih.gov/gene/","ClinVar":"https://www.ncbi.nlm.nih.gov/clinvar/","ClinGen":"https://clinicalgenome.org/","OMIM":"https://omim.org/","Orphanet":"https://www.orpha.net/","Reactome":"https://reactome.org/","ClinicalTrials.gov":"https://clinicaltrials.gov/","FDA Drugs@FDA":"https://www.accessdata.fda.gov/scripts/cder/daf/","EMA EPAR":"https://www.ema.europa.eu/en/medicines"};
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const arr=x=>Array.isArray(x)?x:[];
function sourceLinks(list){return arr(list).map(s=>'<a target="_blank" rel="noopener noreferrer" href="'+(sources[s]||"https://www.google.com/search?q="+encodeURIComponent(s))+'">'+esc(s)+'</a>').join(" · ");}
function card(title,lines,tag,extra=""){return '<article class="item"><h3>'+esc(title)+'</h3>'+lines.filter(Boolean).map(x=>'<p>'+x+'</p>').join("")+(extra?'<details><summary>جزئیات و منابع</summary>'+extra+'</details>':"")+(tag?'<span class="pill">'+esc(tag)+'</span>':"")+'</article>';}
function render(){
 const q=search.value.trim().toLowerCase(); let rows=[];
 if(tab==="about"){panel.innerHTML=card("درباره UrogenomicAtlas",["نسخه پژوهشی فارسی‌محور با پشتیبانی آفلاین و چارچوب مرجع GRCh38.","این بانک حاشیه‌نویسی کامل ژنوم انسان نیست؛ داده‌های گزیده باید در منابع اصلی بازبینی شوند.","وب و دسکتاپ از کاتالوگ JSON مشترک استفاده می‌کنند و داده‌ها همراه برنامه بسته‌بندی شده‌اند."],"نسخه پژوهشی",'<p>منابع: '+sourceLinks(["NCBI Gene","ClinVar","ClinGen","OMIM","Orphanet","Reactome","ClinicalTrials.gov","FDA Drugs@FDA","EMA EPAR"])+'</p>')+'<p>رکوردها: '+D.genes.length+' ژن، '+D.conditions.length+' گروه بیماری، '+D.pathways.length+' مسیر، '+D.therapies.length+' گروه درمانی.</p>';return;}
 if(tab==="genes") rows=D.genes.map(g=>({title:g.symbol,lines:[esc(g.name),"<b>مسیرها:</b> "+esc(arr(g.pathways).join("، ")),"<b>حوزه:</b> "+esc(arr(g.domains).join("، ")),"<b>یادداشت:</b> "+esc(g.clinical_note)],tag:g.evidence_level,extra:"<p>"+esc(g.clinical_note)+"</p><p><b>منابع:</b> "+sourceLinks(g.sources)+"</p>"}));
 if(tab==="conditions") rows=D.conditions.map(d=>({title:d.name,lines:["<b>حوزه:</b> "+esc(d.domain),"<b>فنوتیپ‌ها:</b> "+esc(arr(d.phenotypes).join("، ")),"<b>موضوعات ژنومی:</b> "+esc(arr(d.genomic_topics).join("، ")),"<b>ملاحظه:</b> "+esc(d.evidence_note)],tag:d.id,extra:"<p>منابع: "+sourceLinks(d.sources)+"</p>"}));
 if(tab==="fertility") rows=D.conditions.filter(d=>/reproductive|fertility/i.test(d.domain+" "+d.id)).map(d=>({title:d.name,lines:["<b>فنوتیپ‌ها:</b> "+esc(arr(d.phenotypes).join("، ")),"<b>ژن‌ها و موضوعات:</b> "+esc(arr(d.genomic_topics).join("، ")),"<b>ملاحظه:</b> "+esc(d.evidence_note)],tag:"سلامت باروری",extra:"<p>"+sourceLinks(d.sources)+"</p>"}));
 if(tab==="pathways") rows=D.pathways.map(p=>({title:p.name,lines:["<b>ژن‌های مرتبط:</b> "+esc(arr(p.genes).join("، ")),"<b>منبع:</b> "+esc(p.resource)],tag:p.id,extra:p.url?'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(p.url)+'">بازکردن منبع مسیر</a></p>':""}));
 if(tab==="therapies") rows=D.therapies.map(t=>({title:t.label,lines:["<b>نمونه‌ها:</b> "+esc(arr(t.examples).join("، ")),"<b>وضعیت شواهد:</b> "+esc(t.status),"<b>توضیح:</b> "+esc(t.note)],tag:t.id,extra:"<p>منابع بررسی: "+sourceLinks(t.sources)+"</p>"}));
 rows=rows.filter(r=>(r.title+" "+r.lines.join(" ")+" "+r.tag+" "+r.extra).toLowerCase().includes(q));
 panel.innerHTML=rows.length?'<div class="grid">'+rows.map(r=>card(r.title,r.lines,r.tag,r.extra)).join("")+'</div>':'<p class="muted">موردی یافت نشد.</p>';
}
tabs.forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;tabs.forEach(x=>x.classList.toggle("active",x===b));render();}));
search.addEventListener("input",render);
render();
