(() => {
"use strict";
const $ = id => document.getElementById(id);
const root = document.createElement("section");
root.id = "completeCourse";
root.hidden = true;
root.innerHTML = `
<div class="panel">
 <h2>పూర్తి తమిళ పాఠ్యక్రమం · Complete Course</h2>
 <p class="info">రోజువారీ పాఠాలు, పదజాలం, వ్యాకరణం, వాక్యాలు, సంభాషణలు, స్థాయి పరీక్షలు ఒకే చోట.</p>
 <label for="courseLevel"><b>మీ స్థాయి ఎంచుకోండి</b></label>
 <select id="courseLevel" style="width:100%;padding:13px;margin-top:8px;border:1px solid #cbd5e1;border-radius:12px;font-size:16px">
  <option value="beginner">Beginner · ప్రాథమికం</option><option value="intermediate">Intermediate · మధ్యస్థం</option><option value="advanced">Advanced · ఉన్నతం</option>
 </select>
 <p id="levelGoal" class="hint"></p>
 <div class="step-tabs" id="courseTabs">
  <button data-view="daily" class="active">రోజువారీ పాఠాలు</button><button data-view="vocab">Vocabulary</button><button data-view="grammar">Grammar</button><button data-view="sentences">Sentences</button><button data-view="conversation">Conversation</button><button data-view="test">Level Test</button>
 </div>
 <div id="courseContent" aria-live="polite"></div>
</div>`;
document.querySelector("main").appendChild(root);
const nav=document.querySelector("main nav");
const btn=document.createElement("button");btn.textContent="Full Course";btn.onclick=()=>showCourse(btn);nav.appendChild(btn);
function showCourse(button){
 document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="completeCourse");
 nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===button));
 root.hidden=false;render();
}
let view="daily",testState=null;
const levelSelect=()=> $("courseLevel").value;
const levelName=id=>TLS_COURSE.levels.find(x=>x.id===id)?.te||"";
function levelItems(list,level){return list.filter(x=>x[3]===level || x[4]===level || x.level===level)}
function speak(text){
 if(!window.speechSynthesis){alert("ఈ బ్రౌజర్‌లో ఆడియో అందుబాటులో లేదు.");return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="ta-IN";speechSynthesis.speak(u);
}
function render(){
 const level=levelSelect(),meta=TLS_COURSE.levels.find(x=>x.id===level);
 $("levelGoal").textContent=meta.goal;
 document.querySelectorAll("#courseTabs button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const host=$("courseContent");
 if(view==="daily")renderDaily(host,level);
 if(view==="vocab")renderVocab(host,level);
 if(view==="grammar")renderGrammar(host,level);
 if(view==="sentences")renderSentences(host,level);
 if(view==="conversation")renderConversation(host,level);
 if(view==="test")renderTest(host,level);
}
function renderDaily(host,level){
 const all=TLS_COURSE.daily;
 const start=level==="beginner"?0:level==="intermediate"?20:30;
 const end=level==="beginner"?20:level==="intermediate"?30:40;
 const lessons=all.slice(start,end);
 host.innerHTML='<h3>'+levelName(level)+' · పాఠాల ప్రణాళిక</h3><p class="hint">ప్రతి పాఠం పూర్తయ్యాక దాని పక్కన ఉన్న గుర్తును నొక్కండి. ఈ గుర్తులు ఈ బ్రౌజర్‌లోనే సేవ్ అవుతాయి.</p>'+
 lessons.map((x,i)=>'<label class="lesson" style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" class="dailyDone" data-key="'+level+'-'+(start+i)+'" style="width:20px;height:20px;margin-top:4px"><span><b>పాఠం '+(i+1)+': '+x[0]+'</b><br>'+x[1]+'</span></label>').join("");
 host.querySelectorAll(".dailyDone").forEach(c=>{c.checked=localStorage.getItem("tls-day-"+c.dataset.key)==="1";c.addEventListener("change",()=>localStorage.setItem("tls-day-"+c.dataset.key,c.checked?"1":"0"))});
}
function renderVocab(host,level){
 const list=TLS_COURSE.vocabulary.filter(x=>x[4]===level);
 host.innerHTML='<p class="hint">'+list.length+' పదాలు · Tamil → తెలుగు ఉచ్చారణ → అర్థం</p><input id="courseSearch" placeholder="పదం లేదా అర్థం వెతకండి" style="width:100%;padding:12px;border:1px solid #cbd5e1;border-radius:10px">'+
 '<div id="vocabResults">'+list.map(x=>'<div class="entry"><h3>'+x[0]+'</h3><p><b>ఉచ్చారణ:</b> '+x[1]+'</p><p><b>అర్థం:</b> '+x[2]+' · <b>వర్గం:</b> '+x[3]+'</p><button data-say="'+x[0]+'">🔊 వినండి</button></div>').join("")+'</div>';
 $("courseSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();$("vocabResults").innerHTML=list.filter(x=>x.join(" ").toLowerCase().includes(q)).map(x=>'<div class="entry"><h3>'+x[0]+'</h3><p><b>ఉచ్చారణ:</b> '+x[1]+'</p><p><b>అర్థం:</b> '+x[2]+' · '+x[3]+'</p><button data-say="'+x[0]+'">🔊 వినండి</button></div>').join("")||"ఫలితాలు లేవు";});
 host.querySelectorAll("button[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
}
function renderGrammar(host,level){
 const count=level==="beginner"?8:level==="intermediate"?8:TLS_COURSE.grammar.length;
 const start=level==="beginner"?0:level==="intermediate"?8:0;
 const list=TLS_COURSE.grammar.slice(start,start+count);
 host.innerHTML='<p class="hint">'+list.length+' వ్యాకరణ అంశాలు · నియమం + ఉదాహరణ</p>'+list.map((g,i)=>'<div class="lesson"><h3>'+(i+1)+'. '+g[0]+'</h3><p>'+g[1]+'</p><p><b>ఉదాహరణ:</b> '+g[2]+'</p></div>').join("");
}
function renderSentences(host,level){
 const list=TLS_COURSE.sentences.filter(x=>x[3]===level);
 host.innerHTML='<p class="hint">'+list.length+' స్థాయికి తగిన వాక్యాలు</p>'+list.map(x=>'<div class="entry"><h3>'+x[0]+'</h3><p><b>ఉచ్చారణ:</b> '+x[1]+'</p><p><b>అర్థం:</b> '+x[2]+'</p><button data-say="'+x[0]+'">🔊 వినండి</button></div>').join("");
 host.querySelectorAll("button[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
}
function renderConversation(host,level){
 const list=TLS_COURSE.conversations.filter(x=>x.level===level);
 host.innerHTML=list.map((d,i)=>'<div class="lesson"><h3>సంభాషణ '+(i+1)+': '+d.title+'</h3>'+d.lines.map(l=>'<div class="entry"><b>'+l[0]+'</b><p>'+l[1]+'</p><p><b>తెలుగు:</b> '+l[2]+'</p><button data-say="'+l[1]+'">🔊 వినండి</button></div>').join("")+'</div>').join("");
 host.querySelectorAll("button[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
}
function renderTest(host,level){
 const words=TLS_COURSE.vocabulary.filter(x=>x[4]===level);
 const grammars=TLS_COURSE.grammar;
 let questions=[];
 const chosen=words.slice(0,Math.min(10,words.length));
 chosen.forEach((w,i)=>{const pool=words.filter(x=>x!==w).slice(0,3);questions.push({q:'“'+w[0]+'” పదానికి సరైన తెలుగు అర్థం ఏది?',a:w[2],opts:[w[2],...pool.map(x=>x[2])]})});
 const gs=level==="beginner"?grammars.slice(0,8):level==="intermediate"?grammars.slice(8,18):grammars.slice(10);
 gs.slice(0,10).forEach((g,i)=>{const others=gs.filter(x=>x!==g).slice(0,3);questions.push({q:'ఈ వ్యాకరణ అంశం ఏది? '+g[1],a:g[0],opts:[g[0],...others.map(x=>x[0])]})});
 questions=questions.slice(0,20);
 testState={level,questions,index:0,score:0,locked:false};
 host.innerHTML='<p class="info">20 ప్రశ్నలు · పదజాలం 10 + వ్యాకరణం 10. అన్ని ప్రశ్నలకు సమాధానం ఇచ్చాక ఫలితం కనిపిస్తుంది.</p><button class="primary" id="startTest">పరీక్ష ప్రారంభించండి</button><div id="testArea"></div>';
 $("startTest").onclick=()=>{testState.index=0;testState.score=0;drawQuestion()};
 function drawQuestion(){
  const t=testState,q=t.questions[t.index];t.locked=false;
  $("testArea").innerHTML='<p><b>ప్రశ్న '+(t.index+1)+' / '+t.questions.length+'</b></p><div class="lesson">'+q.q+'</div><div class="grid" id="testOptions">'+q.opts.sort(()=>Math.random()-.5).map(o=>'<button class="letter" data-answer="'+o.replace(/"/g,"&quot;")+'">'+o+'</button>').join("")+'</div><p id="testFeedback" class="info"></p><button id="testNext" class="primary" disabled>'+(t.index===t.questions.length-1?'ఫలితం చూడండి':'తదుపరి ప్రశ్న')+'</button>';
  $("testOptions").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(t.locked)return;t.locked=true;const ok=b.dataset.answer===q.a;if(ok)t.score++;$("testFeedback").textContent=ok?"సరైన సమాధానం!":"సరైన సమాధానం: "+q.a;$("testNext").disabled=false;});
  $("testNext").onclick=()=>{if(t.index<t.questions.length-1){t.index++;drawQuestion()}else showResult()};
 }
 function showResult(){
  const t=testState,pct=Math.round(t.score/t.questions.length*100),passed=pct>=60;
  const key="tls-level-test-"+t.level;
  const old=JSON.parse(localStorage.getItem(key)||"{}");
  old.lastScore=pct;old.bestScore=Math.max(old.bestScore||0,pct);old.attempts=(old.attempts||0)+1;old.lastDate=new Date().toLocaleString();
  localStorage.setItem(key,JSON.stringify(old));
  $("testArea").innerHTML='<div class="lesson"><h3>పరీక్ష ఫలితం</h3><p><b>స్కోర్:</b> '+t.score+' / '+t.questions.length+' ('+pct+'%)</p><p><b>స్థితి:</b> '+(passed?'పాస్ — అభినందనలు!':'ఇంకా అభ్యాసం అవసరం — మళ్లీ ప్రయత్నించండి.')+'</p><p>ఈ స్థాయిలో మీ ఉత్తమ స్కోర్: '+old.bestScore+'% · ప్రయత్నాలు: '+old.attempts+'</p><button class="primary" id="retryTest">మళ్లీ పరీక్ష రాయండి</button></div>';
  $("retryTest").onclick=()=>{testState.index=0;testState.score=0;drawQuestion()};
 }
}
$("courseLevel").addEventListener("change",()=>{testState=null;render()});
$("courseTabs").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.view;testState=null;render()}));
})();
