"use strict";
const D=window.UROGENOMIC_DATA||{genes:[],conditions:[],pathways:[],therapies:[]};
const $=s=>document.querySelector(s), treeEl=$("#tree"), content=$("#content"), searchEl=$("#treeSearch");
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const arr=v=>Array.isArray(v)?v:(v==null||v===""?[]:[v]);
const domainLabels={
 prostate_cancer:"سرطان پروستات",prostate_cancer_research:"ژنومیک سرطان پروستات",renal_cell_carcinoma:"سرطان کلیه",renal_cancer:"تومورهای کلیه",
 urothelial_cancer:"سرطان اوروتلیال و مثانه",bladder_cancer:"سرطان مثانه",testicular_germ_cell_tumor_research:"تومورهای بیضه",
 male_infertility:"ناباروری مردان",sex_development:"تکامل جنسی",reproductive_genetics:"ژنتیک باروری",hereditary_cancer:"سرطان‌های ارثی",
 dna_repair:"ترمیم DNA",cancer_genomics:"ژنومیک سرطان",prostate_biology:"زیست‌شناسی پروستات",urologic_cancers:"سرطان‌های اورولوژیک"
};
const sourceBase={"NCBI Gene":"https://www.ncbi.nlm.nih.gov/gene/","NCBI":"https://www.ncbi.nlm.nih.gov/","ClinVar":"https://www.ncbi.nlm.nih.gov/clinvar/","ClinGen":"https://clinicalgenome.org/","OMIM":"https://omim.org/","Orphanet":"https://www.orpha.net/","Reactome":"https://reactome.org/","ClinicalTrials.gov":"https://clinicaltrials.gov/","FDA Drugs@FDA":"https://www.accessdata.fda.gov/scripts/cder/daf/","EMA EPAR":"https://www.ema.europa.eu/en/medicines","ACMG":"https://www.acmg.net/","HGNC":"https://www.genenames.org/"};
const sourceLinks=list=>arr(list).map(s=>'<a href="'+(sourceBase[s]||("https://www.google.com/search?q="+encodeURIComponent(s)))+'" target="_blank" rel="noopener">'+esc(s)+' ↗</a>').join("");
const geneDomain=g=>arr(g.domains).map(x=>domainLabels[x]||x.replaceAll("_"," "));
const state={expanded:new Set(["diseases","genes","pathways","therapies","fertility"]),selected:null,query:""};
const node=(id,label,icon,children=[],type="group",data=null)=>({id,label,icon,children,type,data});
const byDomain=(items,field)=>{const groups=new Map();items.forEach(item=>arr(item[field]).forEach(d=>{if(!groups.has(d))groups.set(d,[]);if(!groups.get(d).includes(item))groups.get(d).push(item)}));return [...groups.entries()].map(([key,records])=>node("domain:"+key,domainLabels[key]||key.replaceAll("_"," "), "◦",records.map(x=>node((field==="domains"?"gene:":"condition:")+(x.symbol||x.id||x.name),(x.symbol||x.name),"·",[],"record",x))));};
const conditionGroups=byDomain(D.conditions,"domain");
const geneGroups=byDomain(D.genes,"domains");
const roots=[
 node("overview","نمای کلی","⌂",[],"overview"),
 node("diseases","بیماری‌ها و فنوتیپ‌ها","▤",conditionGroups,"group"),
 node("fertility","ناباروری و سلامت باروری","♧",conditionGroups.filter(g=>/باروری|infertility|reproductive/i.test(g.label)||/fertility|reproductive/i.test(g.id)),"group"),
 node("genes","بانک ژن‌ها","⌘",geneGroups,"group"),
 node("pathways","مسیرهای مولکولی","⌬",D.pathways.map(x=>node("pathway:"+x.id,x.name,"·",[],"record",x))),
 node("therapies","درمان‌ها و پژوهش‌ها","✚",D.therapies.map(x=>node("therapy:"+x.id,x.label,"·",[],"record",x))),
 node("resources","منابع و راهنماها","↗",[],"resources")
];
function findNode(id,nodes=roots){for(const n of nodes){if(n.id===id)return n;const f=findNode(id,n.children);if(f)return f;}return null;}
function drawTree(){const q=state.query.toLowerCase();const render=(nodes,depth=0)=>nodes.map(n=>{
 const match=!q||(n.label+" "+(n.data?.name||"")+" "+(n.data?.symbol||"")).toLowerCase().includes(q);
 const childHtml=n.children.length?render(n.children,depth+1):"";
 const childMatches=childHtml.includes("tree-row");
 if(q&&!match&&!childMatches)return "";
 const open=state.expanded.has(n.id)||!!q;
 const active=state.selected?.id===n.id;
 return '<div class="tree-group"><button class="tree-row '+(n.type==="record"?"leaf ":"")+(active?"active":"")+'" data-node="'+esc(n.id)+'" role="treeitem" aria-expanded="'+(n.children.length?open:"false")+'"><span class="twisty">'+(n.children.length?(open?"⌄":"‹"):"")+'</span><span class="node-icon">'+n.icon+'</span><span class="node-label">'+esc(n.label)+'</span>'+(n.children.length?'<span class="node-count">'+n.children.length+'</span>':"")+'</button>'+(n.children.length&&open?'<div class="tree-children">'+childHtml+'</div>':"")+'</div>';
 }).join("");
 treeEl.innerHTML=render(roots)||'<div class="muted">نتیجه‌ای پیدا نشد.</div>';
}
function crumb(n){const chain=[];let walk=(nodes)=>{for(const x of nodes){if(x.id===n.id){chain.push(x.label);return true;}if(walk(x.children)){chain.unshift(x.label);return true;}}return false;};walk(roots);$("#crumbs").innerHTML='<span>خانه</span><i>›</i>'+chain.map((x,i)=>i===chain.length-1?'<b>'+esc(x)+'</b>':'<span>'+esc(x)+'</span>').join('<i>›</i>');}
function metric(value,label){return '<div class="metric"><strong>'+esc(value)+'</strong><span>'+esc(label)+'</span></div>'}
function quick(id,icon,title,desc){return '<button class="quick-card" data-node="'+id+'"><span class="quick-icon">'+icon+'</span><span><b>'+title+'</b><small>'+desc+'</small></span></button>'}
function renderHome(){
 $("#crumbs").innerHTML='<span>خانه</span><i>›</i><b>نمای کلی</b>';
 content.innerHTML='<section class="welcome"><div class="eyebrow">UROGENOMIC KNOWLEDGE EXPLORER</div><h1>اطلس ژنومیک اورولوژی و سلامت باروری</h1><p>یک محیط پژوهشی چندلایه برای حرکت از بیماری و فنوتیپ به ژن، واریانت، مسیر مولکولی و شواهد درمانی. از درخت سمت راست وارد هر شاخه شوید و جزئیات هر رکورد را با کلیک باز کنید.</p></section><div class="metrics">'+metric(D.genes.length,"ژن و ناحیه ژنومی")+metric(D.conditions.length,"گروه بیماری و فنوتیپ")+metric(D.pathways.length,"مسیر مولکولی")+metric(D.therapies.length,"دسته درمان و پژوهش")+'</div><div class="section-head"><h2>ورود سریع به اطلس</h2><p>برای بازکردن زیرشاخه‌ها کلیک کنید</p></div><div class="quick-grid">'+quick("diseases","▤","بیماری‌ها","سرطان‌های اورولوژی، بیماری‌های ارثی و فنوتیپ‌ها")+quick("fertility","♧","ناباروری مردان","آزواسپرمی، اختلال اسپرم‌سازی و ژنتیک باروری")+quick("genes","⌘","بانک ژن‌ها","ژن‌های مرتبط، عملکرد و شواهد")+quick("pathways","⌬","مسیرهای مولکولی","شبکه‌های سیگنالینگ و فرایندهای زیستی")+quick("therapies","✚","درمان و پژوهش","درمان‌های استاندارد، هدفمند و تحقیقاتی")+quick("resources","↗","پایگاه‌های مرجع","دسترسی به منابع معتبر ژنومیک")+'</div><div class="notice">توجه: این نسخه یک اطلس پژوهشی است، نه سامانه تشخیص یا تصمیم‌گیری درمانی. داده‌های فعلی گزیده‌اند و برای استفاده بالینی باید با پایگاه‌های مرجع و راهنماهای به‌روز تطبیق داده شوند.</div>';
}
function recordButton(n){const d=n.data||{};return '<button class="record-button" data-node="'+esc(n.id)+'"><span><b>'+esc(d.symbol||d.name||d.label||n.label)+'</b><small>'+esc(d.name&&d.symbol?d.name:(d.domain||d.evidence_level||d.status||n.label))+'</small></span><span>←</span></button>'}
function renderGroup(n){
 const kids=n.children||[];
 content.innerHTML='<div class="list-toolbar"><div><h1>'+esc(n.label)+'</h1><span>شاخه‌های قابل گسترش اطلس</span></div><span>'+kids.length+' زیرشاخه</span></div><div class="record-list">'+kids.map(k=>'<button class="record-button" data-node="'+esc(k.id)+'"><span><b>'+esc(k.label)+'</b><small>'+(k.children.length?k.children.length+" رکورد": "بازکردن جزئیات")+'</small></span><span>←</span></button>').join("")+'</div>';
}
function info(title,body){return '<div class="info-block"><h3>'+title+'</h3><p>'+body+'</p></div>'}
function chips(items){return '<div class="chip-list">'+arr(items).map(x=>'<span class="chip">'+esc(x)+'</span>').join("")+'</div>'}
function renderRecord(n){
 const d=n.data||{},isGene=!!d.symbol,isPathway=Array.isArray(d.genes)&&!!d.resource,isTherapy=!!d.status||!!d.examples;
 let title=d.symbol||d.name||d.label||n.label,subtitle=d.name&&isGene?d.name:(d.domain||d.resource||"رکورد اطلس ژنومیک");
 let fields="";
 if(isGene){
  fields=info("حوزه‌های مرتبط",chips(geneDomain(d)))+info("مسیرهای مولکولی",chips(d.pathways))+info("سطح شواهد",esc(d.evidence_level||"ثبت نشده"))+info("یادداشت علمی",esc(d.clinical_note||"برای این رکورد توضیح تکمیلی ثبت نشده است."));
  const related=arr(d.pathways).map(p=>D.pathways.find(x=>x.id===p||x.name===p)).filter(Boolean);
  if(related.length)fields+='<div class="info-block"><h3>مسیرهای قابل بازکردن</h3><div class="chip-list">'+related.map(p=>'<button class="chip" data-node="pathway:'+esc(p.id)+'">'+esc(p.name)+' ↗</button>').join("")+'</div></div>';
 }else if(isPathway){
  fields=info("ژن‌های مرتبط",chips(d.genes))+info("منبع مسیر",esc(d.resource||"ثبت نشده"))+info("شناسه",esc(d.id||"—"));
  if(d.url)fields+=info("پیوند مرجع",'<a href="'+esc(d.url)+'" target="_blank" rel="noopener">بازکردن پایگاه مسیر ↗</a>');
 }else if(isTherapy){
  fields=info("نمونه‌ها",chips(d.examples))+info("وضعیت شواهد",esc(d.status||"ثبت نشده"))+info("توضیحات",esc(d.note||""));
 }else{
  fields=info("حوزه",esc(d.domain||"ثبت نشده"))+info("فنوتیپ‌ها",chips(d.phenotypes))+info("موضوعات ژنومی",chips(d.genomic_topics))+info("یادداشت شواهد",esc(d.evidence_note||""));
  const matches=D.genes.filter(g=>arr(g.domains).some(x=>(d.id+" "+d.domain).toLowerCase().includes(x.toLowerCase())||x.toLowerCase().includes(String(d.id||"").toLowerCase()))||arr(g.domains).some(x=>/male_infertility|prostate_cancer|renal_cell_carcinoma|urothelial_cancer/.test(x)&&String(d.name||"").toLowerCase().includes(x.split("_")[0])));
  if(matches.length)fields+='<div class="info-block"><h3>ژن‌های پیشنهادی برای بررسی</h3><div class="chip-list">'+matches.slice(0,12).map(g=>'<button class="chip" data-node="gene:'+esc(g.symbol)+'">'+esc(g.symbol)+' ↗</button>').join("")+'</div></div>';
 }
 const sources=d.sources||[];
 content.innerHTML='<section class="panel-card"><div class="detail-head"><div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div><span class="kind">'+(isGene?"GENE":isPathway?"PATHWAY":isTherapy?"THERAPY":"CONDITION")+'</span></div><div class="detail-grid">'+fields+'</div>'+(sources.length?'<div class="info-block" style="margin-top:13px"><h3>پایگاه‌های مرجع</h3><div class="source-links">'+sourceLinks(sources)+'</div></div>':"")+'<div class="notice">تفسیر ژن، واریانت و ارتباط بیماری باید بر اساس نوع نمونه، فنوتیپ، طبقه‌بندی معتبر و شواهد بالینی به‌روز انجام شود. وجود نام یک ژن در این اطلس به‌تنهایی به معنی کاربرد تشخیصی یا درمانی قطعی نیست.</div></section>';
}
function renderResources(){content.innerHTML='<div class="list-toolbar"><h1>منابع و پایگاه‌های مرجع</h1><span>پیوندهای خارجی</span></div><div class="record-list">'+Object.entries(sourceBase).map(([k,v])=>'<a class="record-button" href="'+v+'" target="_blank" rel="noopener" style="text-decoration:none"><span><b>'+esc(k)+'</b><small>پایگاه داده و شواهد علمی</small></span><span>↗</span></a>').join("")+'</div>'}
function select(id){const n=findNode(id);if(!n)return;state.selected=n;crumb(n);drawTree();if(n.type==="overview")renderHome();else if(n.type==="resources")renderResources();else if(n.type==="record")renderRecord(n);else renderGroup(n);}
treeEl.addEventListener("click",e=>{const b=e.target.closest("[data-node]");if(!b)return;const n=findNode(b.dataset.node);if(!n)return;if(n.children.length){if(state.expanded.has(n.id))state.expanded.delete(n.id);else state.expanded.add(n.id);}select(n.id);});
content.addEventListener("click",e=>{const b=e.target.closest("[data-node]");if(b)select(b.dataset.node);});
searchEl.addEventListener("input",()=>{state.query=searchEl.value.trim();drawTree();});
$("#collapseAll").addEventListener("click",()=>{state.expanded.clear();drawTree();});
$("#homeLink").addEventListener("click",e=>{e.preventDefault();select("overview");});
select("overview");
