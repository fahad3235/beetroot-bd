"use strict";
const C=window.BEETROOT;
let lang=localStorage.getItem("beetroot-lang")||"en";
let tab="guide";
const T={
en:{title:"Beetroot BD — বিটরুট",sub:"Offline bilingual guide to beetroot (বিট/বিটরুট, Beta vulgaris) in Bangladesh — rabi sowing window, multigerm seed clusters, BAU/HSTU trial varieties, lal shak/radish/turnip/sugar-beet/chard look-alikes, planners, nutrition, harvest log and quiz. No live prices, no medical claims.",
tabs:{guide:"Guide",types:"Varieties & look-alikes",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",variety:"Trial varieties",lookalike:"Look-alikes (not beetroot)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (trial rates, labelled)",decimal:"Land (decimal / শতক)",calc:"Calculate",
seed:"Seed needed (estimate)",cowDung:"Cow dung at BAU INM trial rate 5 t/ha",tricho:"Trichocompost at HSTU trial rate 1.25 t/ha",
yieldBoltardy:"Yield at Boltardy BAU trial 16.30 t/ha",yieldRedBaby:"Yield at Red Baby BAU trial 24.35 t/ha",
yieldRdf:"Yield at BAU full RDF 25.02 t/ha",yieldHstu:"Yield at HSTU best marketable 28.90 t/ha",
ha:"hectares",estimate:"Seed band 40–60 g/decimal is a labelled estimate derived from ~10–15 kg/ha general guidance. Cow-dung and trichocompost amounts use the BAU/HSTU trial rates shown; yield bands are trial yields under research management, not a guarantee for your field. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal. The only price anywhere in this app is the HSTU trial's BDT 50/kg calculation assumption — not a live price.",
sow:"Sowing date helper",sowDate:"Sowing date",harvestOn:"Typical harvest window (+50 to +70 days)",
inWin:"Inside the window: mid-October to November (rabi). Finish harvesting by February, before March heat toughens roots.",outWin:"Warning: outside the October–November window — beetroot is a rabi winter crop; monsoon-wet soil rots seed clusters and March heat toughens roots. Sow mid-October to November.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 5,000), and the date must be a real date.",
nutT:"Nutrition calculator (raw beetroot, USDA FDC 169145)",grams:"Raw beetroot (grams)",per:"Nutrient",amount:"Amount",
nutNote:"Betalain pigment can harmlessly turn urine/stool red in some people (beeturia). Beetroot contains oxalate — general information for kidney-stone-prone people, not medical advice — and natural dietary nitrate. Nutrient contents only, no disease-cure claims.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future) and kg above 0 are required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Beetroot BD · factory run #730 · works fully offline · facts verified 2026-12-24, sources on every card."},
bn:{title:"বিটরুট BD — Beetroot",sub:"বাংলাদেশে বিটরুটের (বিট, Beta vulgaris) অফলাইন দ্বিভাষিক গাইড — রবি বপনের সময়, বহু-ভ্রূণ বীজগুচ্ছ, BAU/HSTU পরীক্ষার জাত, লাল শাক/মূলা/শালগম/সুগার বিট/চার্ড মিল-ভুল, প্ল্যানার, পুষ্টি, তোলার লগ ও কুইজ। লাইভ দাম নেই, চিকিৎসার দাবি নেই।",
tabs:{guide:"গাইড",types:"জাত ও মিল-ভুল",planner:"প্ল্যানার",nutrition:"পুষ্টি",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",variety:"পরীক্ষার জাত",lookalike:"মিল-ভুল (বিটরুট নয়)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার (পরীক্ষার হার, লেবেলসহ)",decimal:"জমি (শতক / decimal)",calc:"হিসাব করুন",
seed:"বীজ লাগবে (অনুমান)",cowDung:"BAU INM পরীক্ষার হারে গোবর ৫ টন/হেক্টর",tricho:"HSTU পরীক্ষার হারে ট্রাইকোকম্পোস্ট ১.২৫ টন/হেক্টর",
yieldBoltardy:"বোল্টার্ডি BAU পরীক্ষা ১৬.৩০ টন/হেক্টরে ফলন",yieldRedBaby:"রেড বেবি BAU পরীক্ষা ২৪.৩৫ টন/হেক্টরে ফলন",
yieldRdf:"BAU পূর্ণ RDF ২৫.০২ টন/হেক্টরে ফলন",yieldHstu:"HSTU সেরা বাজারযোগ্য ২৮.৯০ টন/হেক্টরে ফলন",
ha:"হেক্টর",estimate:"শতকপ্রতি বীজ ৪০–৬০ গ্রাম হলো হেক্টরে প্রায় ১০–১৫ কেজি সাধারণ নির্দেশিকা থেকে হিসাব করা লেবেলযুক্ত অনুমান। গোবর ও ট্রাইকোকম্পোস্টের পরিমাণে দেখানো BAU/HSTU পরীক্ষার হার ব্যবহার করা হয়েছে; ফলনের ব্যান্ড গবেষণা-ব্যবস্থাপনার পরীক্ষার ফলন, আপনার জমির গ্যারান্টি নয়। ১ শতক = ৪০.৪৬৮৬ বর্গমিটার; ১ হেক্টর = ২৪৭.১০৫ শতক। এই অ্যাপের একমাত্র দাম HSTU পরীক্ষার হিসাবের অনুমান কেজিপ্রতি ৫০ টাকা — লাইভ দাম নয়।",
sow:"বপনের তারিখ সহায়ক",sowDate:"বপনের তারিখ",harvestOn:"সাধারণ তোলার সময় (+৫০ থেকে +৭০ দিন)",
inWin:"সময়ের মধ্যে: অক্টোবরের মাঝামাঝি–নভেম্বর (রবি)। মার্চের গরমে মূল শক্ত হওয়ার আগে ফেব্রুয়ারির মধ্যে তোলা শেষ করুন।",outWin:"সতর্কতা: অক্টোবর–নভেম্বরের বাইরে — বিটরুট রবি শীতের ফসল; বর্ষার ভেজা মাটিতে বীজগুচ্ছ পচে আর মার্চের গরমে মূল শক্ত হয়। অক্টোবরের মাঝামাঝি থেকে নভেম্বরে বপন করুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১,০০,০০০ শতক, গ্রাম সর্বোচ্চ ৫,০০০), তারিখ হতে হবে আসল তারিখ।",
nutT:"পুষ্টি হিসাব (কাঁচা বিটরুট, USDA FDC 169145)",grams:"কাঁচা বিটরুট (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"বেটালেইন রঞ্জকে কারো কারো প্রস্রাব/মল ক্ষতিহীনভাবে লাল হতে পারে (বিটুরিয়া)। বিটরুটে অক্সালেট আছে — কিডনির পাথরের প্রবণতাদের জন্য সাধারণ তথ্য, চিকিৎসা পরামর্শ নয় — আর প্রাকৃতিক খাদ্য-নাইট্রেটও থাকে। শুধু পুষ্টির পরিমাণ, রোগ সারানোর দাবি নয়।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: আসল তারিখ (ভবিষ্যতের নয়) ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Beetroot BD · ফ্যাক্টরি রান #730 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৪, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("beetroot-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="variety">${t.variety}</option><option value="lookalike">${t.lookalike}</option></select>
    <label class="row"><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="fav${favs.includes(x.id)?" on":""}" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("beetroot-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2026-11-01"></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value));
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.seed}: <b>${fmt(r.seedLowG)}–${fmt(r.seedHighG)} g</b><br>
      ${t.cowDung}: <b>${fmt(r.cowDungKg)} kg</b> · ${t.tricho}: <b>${fmt(r.trichoKg)} kg</b><br>
      ${t.yieldBoltardy}: <b>${fmt(r.yieldBoltardyKg)} kg</b><br>
      ${t.yieldRedBaby}: <b>${fmt(r.yieldRedBabyKg)} kg</b><br>
      ${t.yieldRdf}: <b>${fmt(r.yieldRdfKg)} kg</b><br>
      ${t.yieldHstu}: <b>${fmt(r.yieldHstuKg)} kg</b></p>`;};
    $("sBtn").onclick=()=>{const r=C.sowingHelper($("sowDate").value);
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.harvestOn}: <b>${r.harvestWindow.map(d=>num(d)).join(" → ")}</b><br><span class="${r.inWindow?"why good":"why bad"}">${r.inWindow?t.inWin:t.outWin}</span></p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button">${t.calc}</button><div id="nOut" class="out"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.rows.map(x=>`<tr><td>${esc(x[lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("beetroot-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("beetroot-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.count)} ${t.total} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e,today).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="beetroot-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(C.validateImport(arr,today).error)throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("beetroot-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("beetroot-quiz-best")||-1);
      if(score>prev)localStorage.setItem("beetroot-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("beetroot-lang",lang);render();};
render();
