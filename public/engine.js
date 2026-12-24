const bank=window.privateDesk||window.starter,sets=bank.sets,el=document.getElementById('main'),lev=document.getElementById('level'),storage=window.privateDesk?'civil-archive-9':'civil-starter-9'
let state={},filter='All',mode='',idx,cur,answers,submitted,review=false,keys=false
try{state=JSON.parse(localStorage.getItem(storage)||'{}');lev.value=state.level||'Both levels'}catch{}
function save(){try{state.level=lev.value;localStorage.setItem(saveKey(),JSON.stringify(state))}catch{document.getElementById('saveState').textContent='Session only • storage unavailable'}}
const allowed=s=>!s.hidden&&(lev.value=='Both levels'||s.subject!=(lev.value=='Professional'?'Clerical':'Analytical'))
const note={},fix={}
if(window.privateDesk){
 for(const s of sets){
  if(s.audit)fix[s.q]=s.audit
  const skip=s.items.filter(x=>!x.scored).map(x=>x.no)
  if(skip.length)note[s.q]='Discussion only • '+skip.join(', ')
 }
}
function link(url,t){return '<a rel="noopener" target="_blank" href="'+url+'">'+t+' ↗</a>'}
function stats(i){let s=sets[i],a=state[i]||{},all=s.items.filter(x=>x.scored),done=all.filter(x=>a.picks?.[x.no]),hit=done.filter(x=>a.picks[x.no]==x.answer);return {n:all.length,done:done.length,hit:hit.length,miss:all.filter(x=>a.picks?.[x.no]!=x.answer)}}
let searchText='',scope='all'
function narrow(){
 let visible=0
 for(let block of el.querySelectorAll('section')){
 let count=0
 for(let card of block.querySelectorAll('article')){
 let i=Number(card.dataset.i),st=state[i]||{}
 let ok=card.textContent.toLowerCase().includes(searchText.toLowerCase().trim())&&(scope=='all'||scope=='new'&&i>=33||scope=='batch5'&&i>=217&&i<282||scope=='batch6'&&i>=282||scope=='core'&&i<33||scope=='miss'&&st.submitted&&stats(i).miss.length||scope=='todo'&&!st.submitted)
 card.hidden=!ok;if(ok){count++;visible++}
 }
 block.hidden=!count
 }
 document.getElementById('shown').textContent=visible+' sets shown'
}
function go(n){let x=cur.items.find(r=>r.no===n);document.getElementById('p'+(keys?(x.keyPage||cur.keyPages[0]):x.page)).scrollIntoView()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...state,edition:storage,run:undefined,days:undefined})],{type:'application/json'}));a.download='CSE-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(file){
 if(!file)return
 try{
 let data=JSON.parse(await file.text()),next={}
 if(!['Professional','Subprofessional','Both levels'].includes(data.level)|| (data.edition?data.edition!==storage:!window.privateDesk))throw 0
 sets.forEach((s,i)=>{if(data[i]){let picks={};for(let x of s.items){let a=data[i].picks[x.no];if(a){if(typeof a!='string'||a.length!=1||!s.options.includes(a))throw 0;picks[x.no]=a}}
 next[i]={picks,submitted:!!data[i].submitted}}})
 next.diag=safe8(data.diag);next.cards=cleanCards(data.cards);next.history=cleanHistory(data.history);next.memory={};for(let r of pool(sets.map((_,i)=>i))){let k=r.join('-'),v=data.memory?.[k];if(v===0||v===1)next.memory[k]=v}if(confirm('Replace regular progress with this backup? Active sessions stay on this device.')){next.run=state.run;next.days=state.days;state=next;lev.value=data.level;home();return true}
 }catch{alert('Choose a backup from this edition. For V8 progress, import the V8 reviewer ZIP first.')}
}
const extra=s=>!!s.original
let timer,run
function shuffle(a){for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a}
function pool(ids,miss=false){
 return ids.flatMap(i=>(miss?(state[i]?.submitted?stats(i).miss:[]):sets[i].items.filter(x=>x.scored)).map(x=>[i,x.no]))
}
function item([i,n]){return sets[i].items.find(x=>x.no==n)}
function weak(ids){
 let rows=[]
 for(let sub of new Set(ids.map(i=>sets[i].subject))){
 let a=ids.filter(i=>sets[i].subject==sub&&state[i]?.submitted)
 let n=a.reduce((v,i)=>v+stats(i).n,0),m=pool(a,true).length
 if(n)rows.push({sub,m,n})}
 return rows.sort((a,b)=>b.m/b.n-a.m/a.n)
}
function dayKey(){return new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Manila'})}
function remember(list,picks){
 state.memory??={}
 list.forEach((r,j)=>{state.memory[r.join('-')]=picks[j]===item(r).answer?1:0})
}
function prior(r){
 let v=state.memory?.[r.join('-')]
 if(v===0||v===1)return v
 let st=state[r[0]]
 return st?.submitted?Number(st.picks[r[1]]===item(r).answer):undefined
}
function dailyPlan(){
 let ids=sets.map((_,i)=>i).filter(i=>allowed(sets[i]))
 let subjects=[...new Set(ids.map(i=>sets[i].subject))]
 let perf={}
 for(let subject of subjects){
 let rows=(state.history||[]).filter(h=>h.by[subject]).slice(-5)
 let vals=rows.map(r=>r.by[subject])
 if(!vals.length)vals=ids.filter(i=>sets[i].subject===subject&&state[i]?.submitted).map(i=>[stats(i).hit,stats(i).n])
 perf[subject]=vals.length?vals.reduce((v,b)=>v+b[0],0)/vals.reduce((v,b)=>v+b[1],0):0.75
 }
 let all=pool(ids).filter(([i,n])=>!window.privateDesk||!['7-10','17-1','16-7','4-1'].includes(i+'-'+n))
 let used=new Set(),list=[]
 function add(r){if(!r||used.has(String(r)))return;used.add(String(r));list.push(r)}
 let misses=shuffle(all.filter(r=>prior(r)===0)).sort((a,b)=>perf[sets[a[0]].subject]-perf[sets[b[0]].subject])
 misses.slice(0,6).forEach(add)
 let available=shuffle(all.filter(r=>prior(r)===undefined&&!state[r[0]]?.picks?.[r[1]])).sort((a,b)=>Number(b[0]>=282)-Number(a[0]>=282))
 let order=subjects.sort((a,b)=>perf[a]-perf[b])
 for(let subject of order)add(available.find(r=>sets[r[0]].subject===subject))
 for(let j=0;j<15&&list.length<15;j++){
 let sub=order[j%2];add(available.find(r=>!used.has(String(r))&&sets[r[0]].subject===sub))
 }
 for(let r of [...available,...misses,...shuffle(all)]){if(list.length>=15)break;add(r)}
 return {name:'Daily review',date:dayKey(),list:shuffle(list),picks:{},flags:{},pos:0,until:0,missed:Math.min(misses.length,6)}
}
function daily(){
 state.days??={}
 if(state.days[lev.value]?.date!==dayKey())state.days[lev.value]=dailyPlan()
 run=state.days[lev.value];renderRun()
}
function todayPanel(){
 let r=state.days?.[lev.value],same=r?.date===dayKey()
 let msg=same?(r.end?'Completed · '+r.list.filter((a,i)=>item(a).answer===r.picks[i]).length+' / 15 correct':Object.values(r.picks).filter(Boolean).length+' / 15 answered'):'15 questions · Untimed'
 return `<div class="guide today"><div class=k>Daily review · Manila · ${dayKey()}</div><h2>${msg}</h2><p>Start with up to six previous misses. The remaining slots cover your subjects and give extra practice to weaker areas using the last five results per subject. New drills get priority among unseen items.</p><button class=primary onclick="daily()">${same?r.end?'Review today’s answers':'Continue today’s review':'Start today’s review'} →</button> <small>Separate from your mock. A fresh set is available each day for each level.</small></div>`
}

function logResult(key,list,choices){remember(list,choices);
 let by={}
 list.forEach(([i,n],j)=>{
 let subject=sets[i].subject,b=by[subject]??=[0,0]
 b[1]++
 if(choices[j]===item([i,n]).answer)b[0]++
 })
 state.history=[...(state.history||[]),{key,by,date:Date.now()}].slice(-500)
}
function cleanHistory(h){
 if(!Array.isArray(h))return []
 return h.slice(-500).filter(r=>r&&Number.isSafeInteger(r.date)&&r.date>0&&r.date<=8640000000000000&&
 (Number.isInteger(r.key)&&sets[r.key]||['Professional','Subprofessional','Professional · Full','Subprofessional · Full','Retry','Daily review'].includes(r.key))&&
 r.by&&Object.keys(r.by).length&&Object.entries(r.by).every(([s,b])=>sets.some(t=>t.subject===s)&&Array.isArray(b)&&b.length===2&&b.every(Number.isInteger)&&b[0]>=0&&b[1]>=1&&b[0]<=b[1]&&b[1]<=150))
}
function pct(r){let p=Object.values(r.by);return Math.round(1000*p.reduce((v,a)=>v+a[0],0)/p.reduce((v,a)=>v+a[1],0))/10}
function label(k){return typeof k=='number'?'Set '+(k+1)+' · '+sets[k].title:k.includes('Full')||k=='Retry'||k=='Daily review'?k:k+' · Mini'}
function historyPanel(){
 let h=[...(state.history||[])].reverse()
 if(!h.length)return '<p>Submit a drill or mock to start your attempt history. Prior scores imported from older versions stay in My sets.</p>'
 return '<details class=guide><summary>Attempt history · '+h.length+' recorded · latest '+pct(h[0])+'%</summary><p>Compared with the prior attempt on the same set or exam type. Randomized questions may differ. Blank answers count as misses. The latest 500 submissions are kept.</p><div style="max-height:430px;overflow:auto">'+h.map((r,j)=>{
 let prev=h.slice(j+1).find(a=>a.key===r.key),diff=prev?Math.round((pct(r)-pct(prev))*10)/10:0
 return '<div style="border-top:1px solid #ddd;padding:12px 0"><b>'+label(r.key)+' · '+pct(r)+'%</b> '+(prev&&r.key!='Retry'&&r.key!='Daily review'?(diff>0?'+':'')+diff+' percentage points':'')+'<br><small>'+new Date(r.date).toLocaleString()+'</small><br>'+Object.entries(r.by).sort(([,a],[,b])=>a[0]/a[1]-b[0]/b[1]).map(([s,b])=>s+' '+b.join('/')).join(' · ')+'</div>'
 }).join('')+'</div></details>'
}

const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const lessons=bank.lessons,forms=bank.formulas
const flipCard=(x,subject,title,num)=>({subject,title,num,front:x.stem||x.extract,options:x.choices,back:x.answer+' · '+x.choices['ABCD'.indexOf(x.answer)],why:x.why})
const deck=[...(window.privateDesk?lessons.flatMap(l=>l.items.map(x=>flipCard(x,l.subject,l.title,l.practice[0]))):[]),...forms.map(f=>({subject:'Numerical',title:f.group,front:'Recall the formula or conversion for '+f.name.toLowerCase()+'.',back:f.rule,why:f.example,num:f.num})),...sets.flatMap((s,i)=>s.original&&!s.lessonSet?s.items.map(x=>flipCard(x,s.subject,s.title,i+1)):[])]
let query7='',kind7='All',page7=0,active7=[],front7=true,cardSub='All',cardMode='Due',cardCount=0
const today7=()=>Math.floor(Date.parse(new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Manila'})+'T00:00:00Z')/86400000)
const exam7=Date.parse(bank.examDate+'T00:00:00Z')/86400000
const date7=n=>new Date(n*86400000).toLocaleDateString('en-PH',{month:'short',day:'numeric',timeZone:'UTC'})
function cleanCards(m){
 let out={}
 deck.forEach((_,i)=>{let r=m?.[i];if(r&&Number.isInteger(r.step)&&r.step>=0&&r.step<=5&&Number.isInteger(r.due)&&r.due>0&&r.due<100000)out[i]={step:r.step,due:r.due}})
 return out
}
function studyPage(html){
 clearInterval(timer);run=null
 el.innerHTML='<div class=study>'+html+'</div>';scrollTo(0,0)
}
function drill7(n){return `<button onclick="openSet(${n-1})">Set ${n} · ${esc(sets[n-1].title)} →</button>`}
function days7(day=today7()){
 let left=exam7-day
 return left>0?left+' days to go':left===0?'Exam day':'Exam date passed'
}
const phases7=[
 [80,60,'Build the basics','Read one lesson and work through its example. Finish the three checks, then try a linked set.'],
 [59,32,'Practise by topic','Complete the daily review. Spend 20 minutes on the subject with the most misses. Explain one mistake in your own words.'],
 [31,11,'Rehearse under time pressure','Take one full mock per week at your level. On other days, review missed items and do a short timed set.'],
 [10,3,'Repair recurring errors','Redo the items you still miss. Use a formula or flashcard to explain each correction.'],
 [2,1,'Keep it light','Review a few familiar cards, confirm your testing details and prepare what you need. Protect your sleep.']
]
function phase7(d){return phases7.find(p=>d<=p[0]&&d>=p[1])}
function ribbon7(){
 let left=exam7-today7()
 return `<div class="guide strip7"><div><div class=k>14 March 2027 · Manila</div><h2>${days7()}</h2><small>${phase7(left)?.[2]||(left>0?'Early preparation':'Study tools remain available')}</small></div><nav><button class=primary onclick="plan7()">Study plan</button><button onclick="library7()">Library</button><button onclick="form7()">Formulas</button><button onclick="cards7()">Flashcards</button></nav></div>`
}
function plan7(){where('Study plan');
 let day=today7(),d=exam7-day,p=phase7(d),all=lessons.map((l,i)=>i).filter(i=>allowed(lessons[i]))
 let i=all[((day%all.length)+all.length)%all.length],l=lessons[i]
 studyPage(`<div class=hero><div class=k>14 March 2027 · ${lev.value}</div><h1>${days7()}</h1><p>${p?.[3]||(d>0?'Choose a topic for a first practice session.':d===0?'Follow your examination instructions.':'The scheduled exam date has passed.')}</p>${link(bank.examSource,'CSC announcement')}</div>
 ${d>0?`<div class=guide><h2>Today · ${date7(day)}</h2><div class=bar><button class=primary onclick="cards7()">Review due cards</button>${d>2?`<button onclick="lesson7(${i})">${esc(l.title)}</button><button onclick="daily()">Daily 15</button>`:''}</div>
 ${p===phases7[2]?`<p>Choose a day this week for a full mock.</p>${['Professional','Subprofessional'].filter(m=>lev.value=='Both levels'||m==lev.value).map(m=>`<button onclick="full('${m}')">${m} mock</button>`).join('')}`:''}</div>`:''}
 <h2>Countdown schedule</h2>${phases7.map(a=>`<div class="guide ${p===a?'now7':''}"><div class=k>${date7(exam7-a[0])} – ${date7(exam7-a[1])} ${p===a?' · Current phase':''}</div><h3>${a[2]}</h3><p>${a[3]}</p></div>`).join('')}`)
}
const index7=[
 ...lessons.map((l,i)=>({kind:'Lessons',title:l.title,subject:l.subject,words:JSON.stringify(l),action:'lesson7('+i+')'})),
 ...forms.map((f,i)=>({kind:'Formulas',title:f.name,subject:'Numerical',words:f.rule+' '+f.example,action:'form7('+i+')'})),
 ...sets.map((s,i)=>({kind:'Practice',title:'Set '+(i+1)+' · '+s.title,subject:s.subject,words:s.items.map(x=>x.extract||'').join(' '),action:'openSet('+i+')',hidden:s.hidden})).filter(r=>!r.hidden),
 ...Object.values(bank.sources).map(x=>({kind:'Drive',title:x.file,words:'',url:x.url}))
]
const norm7=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
for(let r of index7)r.search=norm7([r.kind,r.subject||'',r.title,r.words].join(' '))
function matches7(){
 const terms=norm7(query7).trim().split(/\s+/)
 return index7.filter(r=>(!r.subject||allowed(r))&&(kind7=='All'||kind7==r.kind)&&terms.every(t=>r.search.includes(t)))
}
function library7(){where('Library');
 studyPage(`<h1>Study library</h1><p>Search by topic, formula or question. ${window.privateDesk?'Drive links open online. Scanned pages are indexed by filename only.':'Import your reviewer pack in Settings for the full collection.'}</p><div class=bar><input type=search id=q7 aria-label="Search study library" placeholder="Try fractions, kawikaan or RA 6713" oninput="query7=this.value;results7(0)"><select id=k7 aria-label="Resource type" onchange="kind7=this.value;results7(0)"><option>All</option><option>Lessons</option><option>Formulas</option><option>Practice</option>${window.privateDesk?'<option>Drive</option>':''}</select></div><div id=res7></div>`)
 document.getElementById('q7').value=query7;document.getElementById('k7').value=kind7;results7(page7)
}
function results7(page){
 let rows=matches7();page7=Math.min(Math.max(0,page),Math.max(0,Math.ceil(rows.length/18)-1))
 let start=page7*18
 document.getElementById('res7').innerHTML=`<div class=bar><b>${rows.length?start+1:0}–${Math.min(rows.length,start+18)} of ${rows.length}</b>${page7?'<button onclick="results7(page7-1)">Previous</button>':''}${start+18<rows.length?'<button onclick="results7(page7+1)">Next</button>':''}</div><div class=grid>${rows.slice(start,start+18).map(r=>`<article><div class=k>${r.kind} · ${r.subject||'Online'}</div><h3>${esc(r.title)}</h3>${r.url?link(esc(r.url),'Open in Drive'):`<button onclick="${r.action}">Open →</button>`}</article>`).join('')||'<p>Try a shorter search or select All.</p>'}</div>`
}
function lesson7(i){
 let l=lessons[i]
 studyPage(`<button onclick="library7()">← Library</button><div class=hero><div class=k>${l.subject}</div><h1>${esc(l.title)}</h1></div>${l.rules.map(([t,b])=>`<div class=guide><h3>${esc(t)}</h3><p>${esc(b)}</p></div>`).join('')}
 <div class=guide><div class=k>Worked example</div><h3>${esc(l.worked[0])}</h3><details><summary>Show steps</summary><p>${esc(l.worked[1])}</p></details><div class=band>${esc(l.tip)}</div></div><h2>Check yourself</h2>
 ${l.items.map((x,j)=>`<div class=guide><h3>${j+1}. ${esc(x.stem)}</h3><div class=bar>${x.choices.map((c,k)=>`<button onclick="check7(${i},${j},${k})">${'ABCD'[k]}. ${esc(c)}</button>`).join('')}</div><p role=status id="ans7${j}"></p></div>`).join('')}<h2>Related practice</h2><div class=bar>${l.practice.map(drill7).join('')}</div>`)
}
function check7(i,j,k){let x=lessons[i].items[j];document.getElementById('ans7'+j).textContent=('ABCD'[k]==x.answer?'Correct. ':'Answer '+x.answer+'. ')+x.why}
function form7(i=-1){where('Formulas');
 studyPage(`<div class=bar><button onclick="library7()">← Library</button><button class=primary onclick="window.print()">Print both sheets</button></div>${[...new Set(forms.map(x=>x.group))].map(g=>`<section class=f7><div class=k>CSE · Numerical ability</div><h2>${g}</h2>${forms.map((f,j)=>f.group!==g?'':`<div id="formula${j}" class="line7 ${i==j?'now7':''}"><div><b>${f.name}</b><br>${f.rule}</div><div>${f.example}</div><button onclick="openSet(${f.num-1})">Set ${f.num}</button></div>`).join('')}</section>`).join('')}`)
 if(i>=0)document.getElementById('formula'+i).scrollIntoView()
}
function due7(i){return (state.cards?.[i]?.due||0)<=today7()}
function cardIds7(){
 return deck.map((x,i)=>i).filter(i=>allowed(deck[i])&&(cardSub=='All'||deck[i].subject==cardSub))
}
function cards7(){where('Flashcards');
 let subjects=['All',...new Set(deck.filter(allowed).map(x=>x.subject))]
 if(!subjects.includes(cardSub))cardSub='All'
 let ids=cardIds7(),due=ids.filter(due7)
 studyPage(`<div class=hero><div class=k>Flashcards · ${lev.value}</div><h1>${due.length} due or new</h1><p>${ids.length} cards · ${ids.filter(i=>state.cards?.[i]).length} reviewed at least once</p></div><div class=guide><div class=bar><select aria-label="Flashcard subject" onchange="cardSub=this.value;cards7()">${subjects.map(s=>`<option ${s==cardSub?'selected':''}>${s}</option>`).join('')}</select><button class=primary ${due.length?'':'disabled'} onclick="deal7()">Review up to 10</button><button onclick="deal7(true)">Shuffle all · 10</button></div><p>Try recalling the answer before revealing it. Choose Again to keep it due today. A correct recall schedules the next review in 1, 3, 7, 14 or 30 days. Shuffled reviews also update the schedule.</p><p>Cards use lesson checks, formulas and typed practice questions. Ratings are separate from practice scores.</p></div>`)
}
function deal7(all=false){
 let ids=shuffle(cardIds7().filter(i=>all||due7(i)))
 if(!all)ids.sort((a,b)=>(state.cards?.[a]?.due??Infinity)-(state.cards?.[b]?.due??Infinity))
 active7=ids.slice(0,10);cardCount=active7.length;front7=true;show7()
}
function show7(){
 if(!active7.length){cards7();return}
 let id=active7[0],x=deck[id],n=[1,3,7,14,30][Math.min(4,state.cards?.[id]?.step||0)]
 studyPage(`<button onclick="cards7()">← Decks</button><div class="guide face7"><div class=k>${x.subject} · ${cardCount-active7.length+1} / ${cardCount}</div><small>${esc(x.title)}</small><h2>${esc(x.front)}</h2>${(x.options||[]).map((t,i)=>'<p><b>'+'ABCD'[i]+'.</b> '+esc(t)+'</p>').join('')}
 ${front7?'<button class=primary onclick="front7=false;show7()">Reveal answer</button>':`<div class=hero><b>${esc(x.back)}</b><p>${esc(x.why)}</p></div><div class=bar><button onclick="rate7(false)">Again today</button><button class=primary onclick="rate7(true)">Got it · ${n} day${n==1?'':'s'}</button></div><details><summary>Related practice</summary>${drill7(x.num)}</details>`}</div>`)
}
function rate7(ok){
 if(front7||!active7.length)return
 let id=active7.shift();state.cards??={}
 let step=ok?Math.min(5,(state.cards[id]?.step||0)+1):0
 state.cards[id]={step,due:today7()+[0,1,3,7,14,30][step]}
 save();front7=true;show7()
}

const levels8=['Professional','Subprofessional']
const questions8=l=>bank.diagnostic.filter(x=>x.subject!==(l=='Professional'?'Clerical':'Analytical'))
function safe8(raw){
 let out={}
 for(let l of levels8){
 let r=raw?.[l]
 if(!r||!Array.isArray(r.answers)||r.answers.length!==30||!r.answers.every(a=>Number.isInteger(a)&&a>=-1&&a<4))continue
 out[l]={answers:[...r.answers],pos:Number.isInteger(r.pos)&&r.pos>=0&&r.pos<30?r.pos:0,done:r.done===true}
 }
 return out
}
function report8(l){
 let record=state.diag[l],rows={},hit=0,blank=0
 questions8(l).forEach((x,j)=>{
 let r=rows[x.subject]??={name:x.subject,correct:0,miss:[],blank:0}
 if(record.answers[j]==x.key){hit++;r.correct++}
 else{r.miss.push(x);if(record.answers[j]<0){r.blank++;blank++}}
 })
 return {hit,blank,rows:Object.values(rows).sort((a,b)=>a.correct-b.correct||a.blank-b.blank)}
}
function start8(l,reset=false){where('Exams');
 if(reset&&!confirm('Replace this level’s diagnostic? The same questions will be used.'))return
 state.diag??={}
 if(reset||!state.diag[l])state.diag[l]={answers:Array(30).fill(-1),pos:0,done:false}
 save()
 if(state.diag[l].done)results8(l);else question8(l)
}
function choose8(l,k){
 let r=state.diag[l]
 if(r.done)return
 r.answers[r.pos]=r.answers[r.pos]===k?-1:k
 save();question8(l)
}
function step8(l,n){
 let r=state.diag[l]
 if(r.done||n<0||n>29)return
 r.pos=n;save();question8(l)
}
function question8(l){
 let r=state.diag[l],i=r.pos,x=questions8(l)[i],count=r.answers.filter(k=>k>=0).length
 studyPage(`<div class="exam8"><div class="bar"><button onclick="home()">← Save and leave</button><b>${l} · Diagnostic</b></div><div class="guide"><div class="spread8"><span class=k>${x.subject}</span><b>${count} / 30 answered</b></div><progress max=30 value="${count}"></progress>
 <h2>${i+1}. ${esc(x.text)}</h2>${x.opts.map((opt,k)=>`<button class="choice8 ${r.answers[i]===k?'on':''}" aria-pressed="${r.answers[i]===k}" onclick="choose8('${l}',${k})"><b>${'ABCD'[k]}</b> ${esc(opt)}</button>`).join('')}
 <div class="spread8"><button ${i===0?'disabled':''} onclick="step8('${l}',${i-1})">Previous</button>${i<29?`<button class=primary onclick="step8('${l}',${i+1})">Next →</button>`:`<button class=primary onclick="finish8('${l}')">See results</button>`}</div></div>
 <div class=guide><div class=k>Question map · ${30-count} blank</div><div class=map8>${r.answers.map((a,j)=>`<button class="${a>=0?'on':''} ${j===i?'here8':''}" aria-label="Question ${j+1}, ${a<0?'blank':'answered'}" onclick="step8('${l}',${j})">${j+1}</button>`).join('')}</div><button onclick="finish8('${l}')">Submit diagnostic</button></div></div>`)
}
function finish8(l){
 let r=state.diag[l],n=r.answers.filter(k=>k<0).length
 if(r.done||!confirm(n?'Count '+n+' blank answers as misses and finish?':'Submit all 30 answers and see your study plan?'))return
 r.done=true;save();results8(l)
}
function rec8(r){
 let x=[...r.miss].sort((a,b)=>r.miss.filter(y=>y.lesson===b.lesson).length-r.miss.filter(y=>y.lesson===a.lesson).length)[0]
 if(!x)return ''
 let focus=r.miss.filter(y=>y.lesson===x.lesson).length
 return `<div class="guide"><div class=k>${r.name} · ${r.correct}/6</div><h3>${esc(lessons[x.lesson].title)}</h3><p>${focus} missed or blank in this topic. Read the example, try the three checks, then practise with Set ${x.num}.</p><div class=bar><button class=primary onclick="lesson7(${x.lesson})">Study lesson</button>${drill7(x.num)}</div></div>`
}
function results8(l){
 let {hit,blank,rows}=report8(l),r=state.diag[l],list=questions8(l)
 studyPage(`<div class=exam8><button onclick="home()">← Home</button><div class=hero><div class=k>${l} · Diagnostic</div><h1>${hit} / 30 correct</h1><p>${30-hit-blank} incorrect · ${blank} blank. Six questions per subject give a starting point for study. This score does not predict your CSC rating.</p>${rows.map(b=>`<div class=stat8><b>${b.name}</b><progress max=6 value="${b.correct}"></progress><span>${b.correct}/6</span></div>`).join('')}</div>
 <h2>${hit===30?'Try a timed session':'Your next study sessions'}</h2>${hit===30?`<button onclick="mock('${l}')">20-minute mini-mock</button>`:rows.filter(b=>b.miss.length).slice(0,3).map(rec8).join('')}
 <h2>Answer review</h2><p>Open a question to see the explanation and a related drill.</p>
 ${list.map((x,i)=>`<details class=guide><summary>${i+1} · ${r.answers[i]<0?'Blank':r.answers[i]===x.key?'Correct':'Missed'} · ${esc(x.text)}</summary><p>Your answer · ${r.answers[i]<0?'Blank':esc(x.opts[r.answers[i]])}</p><b>Key · ${esc(x.opts[x.key])}</b><p>${esc(x.why)}</p><div class=bar>${drill7(x.num)} ${x.url?link(x.url,'Source'):''}</div></details>`).join('')}
 <button onclick="start8('${l}',true)">Retake the same questions</button></div>`)
}
function diagTile8(l){
 let r=state.diag?.[l],b=r?.done?report8(l):null,focus=b?.rows.find(row=>row.correct<6)
 return `<div class="tile8"><div class=k>${l}</div><h3>${b?b.hit+' / 30 correct':r?r.answers.filter(a=>a>=0).length+' of 30 answered':'30 questions · Untimed'}</h3><p>${b?focus?'Start with '+focus.name+' · '+focus.correct+'/6':'Ready for a timed mock':l=='Professional'?'Includes analytical reasoning':'Includes filing and spelling'}</p><button class=primary onclick="start8('${l}')">${b?'Review study plan':r?'Continue diagnostic':'Start diagnostic'} →</button></div>`
}
function full(level){
 if(!window.privateDesk){
  const pro=level==='Professional'
  const parts=[['English',40],['Filipino',20],['Numerical',35],[pro?'Analytical':'Clerical',pro?35:30],['General information',20]]
  const list=parts.flatMap(([subject,count])=>{
   const ids=sets.map((s,i)=>i).filter(i=>sets[i].subject===subject)
   // Randomize ties, then exhaust unattempted items before recycling misses and hits.
   const rank=r=>(prior(r)??-1)
   return shuffle(pool(ids)).sort((a,b)=>rank(a)-rank(b)).slice(0,count)
  })
  startRun(level+' · Full',list,true,pro?190:160)
  return
 }
 const pro=level==='Professional'
 let list=[]
 function take(ids,n){
 const choices=pool(ids).filter(([i,j])=>!['7-10','17-1','16-7','4-1'].includes(i+'-'+j))
 if(choices.length<n)throw Error('Insufficient items')
 list.push(...shuffle(choices).slice(0,n).sort((a,b)=>a[0]-b[0]||a[1]-b[1]))
 }
 take([8,9,10],30);take([11,12],10);take([211,212,215,276,277,278,282,283],20)
 take([0,1,2,3,5,6],27);take([7],8)
 if(pro){take([15],12);take([16,17],17);take([18],6)}
 else{take([19,286],15);take([20,287],15)}
 take([213,214,216,279,280,281,284,285],20)
 startRun(level+' · Full',list,true,pro?190:160)
}
function fullPanel(){
 return `<div class="guide"><div class=k>Full-length practice · Test proper</div><h2>Choose your exam level</h2>
 <p>${window.privateDesk?'Use the printed number for each scan. Open all pages for additional context.':'Full mocks prioritize unseen practice items, then previous misses. Topics can recur.'} Flag difficult questions and return through the question map.</p>
 <div class=bar>${lev.value!='Subprofessional'?'<button class=primary onclick="full(\'Professional\')">Professional · 150 items · 3 h 10 min</button>':''}
 ${lev.value!='Professional'?'<button class=primary onclick="full(\'Subprofessional\')">Subprofessional · 145 items · 2 h 40 min</button>':''}</div>
 <small>Based on the ${link('https://csc.gov.ph/images/regional/CARAGA/ESD/Examinees_Guide_July_2026/Examinees_guide_CSE-PPT_2026-07_Prohibited_ActsTB_front_page_readingEN_improper_shading_a.pdf','July 2026 CSC guide')}. The 20-item questionnaire is omitted. Practice mix only · 40 English, 20 Filipino, 35 numerical, 20 general and 35 analytical or 30 clerical. Your raw percentage is unofficial. The timer runs while you are away.</small>
 ${state.run?'<p><button onclick="resume()">'+(state.run.end?'Review latest result':'Resume session')+' · '+state.run.name+'</button></p>':''}</div>`
}
function jumpUnanswered(){
 let j=run.list.findIndex((r,i)=>!run.picks[i])
 if(j>=0){run.pos=j;renderRun()}
}
function mark(){run.flags[run.pos]=!run.flags[run.pos];renderRun(false)}

function mock(level){
 let list=[]
 for(let subj of ['Numerical','English','Filipino','General information',level=='Professional'?'Analytical':'Clerical']){
 let a=sets.map((s,i)=>i).filter(i=>sets[i].subject==subj&&(!window.privateDesk||[0,2,3,5,6,9,10,15,16,19,20,211,212,213,214,215,216,276,277,278,279,280,281,282,283,284,285,286,287].includes(i)))
 list.push(...shuffle(pool(a)).slice(0,4))}
 startRun(level,shuffle(list),true)
}
function startRun(name,list,timed=false,minutes=20){
 if(state.run&&!confirm('Replace the previous practice session and its result?'))return
 state.run={name,list,pos:0,picks:{},flags:{},until:timed?Date.now()+minutes*60000:0};resume()
}
function resume(){run=state.run;renderRun()}
function clock(){
 if(!run||run.end||!run.until)return
 let t=Math.ceil((run.until-Date.now())/1000)
 if(t<=0){finish(true);return true}
 document.getElementById('clock').textContent=Math.floor(t/60)+'∶'+String(t%60).padStart(2,'0')
}
function finish(auto=false){
 if(!auto&&!confirm('Submit this session? Unanswered items count as misses.'))return
 if(run.end)return;logResult(run.name,run.list,run.picks);run.end=true;run.pos=0;renderRun()
}
function choose(a){
 if(run.end||clock())return
 let paper=document.getElementById('scan'),offset=paper?.scrollTop,opened=[...el.querySelectorAll('details')].map(e=>e.open)
 run.picks[run.pos]=run.picks[run.pos]==a?'':a;renderRun(false)
 el.querySelectorAll('details').forEach((e,i)=>e.open=opened[i]);if(paper)document.getElementById('scan').scrollTop=offset
}
function renderRun(top=true){where(run.name=="Daily review"?"Overview":"Exams");
 clearInterval(timer);save()
 let {pos,list,picks,end}=run,[i,n]=list[pos],s=sets[i],x=item(list[pos]),a=picks[pos],p=s.pages.indexOf(x.page)
 let report={}
 list.forEach((r,j)=>{let k=sets[r[0]].subject,b=report[k]??={n:0,h:0};b.n++;if(item(r).answer==picks[j])b.h++})
 let hit=list.filter((r,j)=>item(r).answer==picks[j]).length
 el.innerHTML=`<div class=guide><div class=bar><button onclick="home()">← Home</button><b>${run.name}</b><b id=clock></b></div>
 ${end?`<h2>${hit} / ${list.length} correct · ${(hit/list.length*100).toFixed(1)}%</h2>${Object.entries(report).map(([k,v])=>k+' '+v.h+'/'+v.n).join(' · ')}`:`${Object.values(picks).filter(Boolean).length} / ${list.length} answered`}
 <div class=bar><b>${pos+1} / ${list.length}</b>${end?'':'<button onclick="mark()">'+(run.flags[pos]?'★ Flagged':'☆ Flag')+'</button><button onclick="jumpUnanswered()">First blank</button>'}</div>
 <details><summary>Question map · ${Object.values(run.flags).filter(Boolean).length} flagged · ${list.filter((r,j)=>!picks[j]).length} blank</summary><div class=bar>${list.map((r,j)=>`<button class="${end?item(r).answer==picks[j]?'ok':'bad':picks[j]?'on':''}" onclick="run.pos=${j};renderRun()">${run.flags[j]?'★':''}${j==pos?'▸':''}${j+1}</button>`).join('')}</div></details>
 <div class=k>${s.subject} · Set ${i+1} · Item ${n}</div>
 ${extra(s)?promptHTML(x,true):`<h3>${s.title} · Question ${n} on page ${x.page}</h3>${!window.privateDesk||s.q==552?'':note[s.q]||''}<div id=scan style="max-height:55vh;overflow:auto"><img style="width:100%" data-page="${s.q}-${x.page}.jpg"></div><details><summary>All pages for context</summary>${s.pages.map(y=>`<img loading=lazy style="width:100%" data-page="${s.q}-${y}.jpg">`).join('')}</details>`}
 <div class=bar ${extra(s)?"hidden":""}>${[...s.options].map(l=>`<button ${end?'disabled':''} class="${end&&x.answer==l?'ok':a==l?end?'bad':'on':''}" onclick="choose('${l}')">${l}</button>`).join('')}</div>
 ${end?`<div class=band>You chose ${a||'—'} · Key ${x.answer} · ${extra(s)?reason(s,x):x.why||fix[s.q]||''}</div>${extra(s)?'':`<details><summary>Source solutions</summary>${s.keyPages.map(y=>`<img loading=lazy style="width:100%" data-page="${s.key}-${y}.jpg">`).join('')}</details>`}`:''}
 <div class=bar>${pos?'<button onclick="run.pos--;renderRun()">Previous</button>':''}${pos<list.length-1?'<button class=primary onclick="run.pos++;renderRun()">Next →</button>':''}${end?'<button onclick="home()">Done</button>':'<button onclick="finish()">Submit session</button>'}</div></div>`
 if(top)scrollTo(0,0)
 if(!end&&run.until&&!clock())timer=setInterval(clock,500)
}
function promptHTML(x,questionRun=false){
 const selected=questionRun?run.picks[run.pos]:answers[x.no]
 const locked=questionRun?run.end:submitted
 return '<h3>'+esc(x.extract)+'</h3>'+x.choices.map((v,j)=>{
  const letter='ABCD'[j]
  const active=selected===letter
  const kind=locked&&letter===x.answer?'ok':active?locked?'bad':'on':''
  const handler=questionRun?"choose('"+letter+"')":"pick("+x.no+",'"+letter+"')"
  return `<button class="pickLine ${kind}" data-answer="${letter}" aria-pressed="${active}" ${locked?'disabled':''} onclick="${handler}"><b>${letter}</b> ${esc(v)}${locked&&letter===x.answer?' ✓':''}</button>`
 }).join('')
}
function reason(s,x){return esc(x.why)+(x.source?' '+link(x.source,s.subject=='Filipino'?'Drive source':'Read law'):'')}
function nativeSet(s){
 el.innerHTML=`<div class=bar><button onclick="home()">← Home</button> Original practice · ${s.subject}</div><h1>${s.title}</h1><div class=work><div class=paper>${s.items.map(x=>`<div class=guide id=p${x.no}><b>Question ${x.no}</b>${promptHTML(x)}${keys?`<div class=band>${x.answer} · ${reason(s,x)}</div>`:''}</div>`).join('')}</div><aside id=sheet></aside></div>`;sheet();scrollTo(0,0)
}

function practice(){where('Practice');clearInterval(timer);run=null;save();let shown=sets.filter(allowed),cats=['All',...new Set(shown.map(s=>s.subject))];if(!cats.includes(filter))filter='All'
let ids=shown.map(s=>sets.indexOf(s)),finished=ids.filter(i=>state[i]?.submitted),total=ids.reduce((v,i)=>v+stats(i).n,0),done=finished.reduce((v,i)=>v+stats(i).n,0),hit=finished.reduce((v,i)=>v+stats(i).hit,0)
el.innerHTML=`<div class=k>Question bank · ${total.toLocaleString()} items</div><h2 id=practice8>Practice sets</h2><div class=bar><input id=search placeholder="Search topics or set numbers" oninput="searchText=this.value;narrow()"><select aria-label="Filter sets" id=scope onchange="scope=this.value;narrow()"><option value=all>All sets</option><option value=todo>Unfinished</option><option value=miss>Needs review</option></select><small id=shown></small></div>
<nav>${cats.map(s=>`<button class="${filter==s?'on':''}" onclick="filter='${s}';practice();document.getElementById('practice8').scrollIntoView()">${s}</button>`).join('')}</nav>
${cats.slice(1).filter(s=>filter=='All'||filter==s).map(s=>`<section><h2>${s}</h2><div class=grid>${ids.filter(i=>sets[i].subject==s).map(i=>{let a=state[i]||{},v=stats(i);return `<article data-i="${i}"><div class=k>Set ${String(i+1).padStart(2,'0')} · ${v.n} scored</div><h3>${sets[i].title}</h3><small>${a.submitted?v.hit+' correct · '+v.miss.length+' to review':v.done+' answered'}</small><button onclick="openSet(${i})">${a.submitted?'Review results':v.done?'Continue':'Start set'} →</button></article>`}).join('')}</div></section>`).join('')}<footer>Practice scores are unofficial. Check source notes when reviewing.</footer>`;document.getElementById('search').value=searchText;document.getElementById('scope').value=scope;narrow();scrollTo(0,0)}
function openSet(i){clearInterval(timer);run=null;where("Practice");idx=i;cur=sets[i];let a=state[i]||{};answers=a.picks||{};submitted=a.submitted||false;keys=false;review=false;draw()}
function draw(){if(extra(cur))return nativeSet(cur);let s=cur,id=keys?s.key:s.q,pages=keys?s.keyPages:s.pages
el.innerHTML=`<div class=bar><button onclick="home()">← Home</button><div class=k>${s.subject}</div></div><h1>${s.title}</h1><div class=bar>${link(s.questions,'Drive original')} ${submitted?'<button onclick="keys=!keys;draw()">'+(keys?'Show questions':'Read solutions')+'</button>':''}<button onclick="zoom()">Zoom page</button></div><div class=band>${keys?'Source answer pages. Read any corrections here first.':'Tap a question number to jump to its page. Use printed choices only. Select a letter again to clear it.'} ${s.batch===2?'LearningExpress • '+bank.sources[s.q].file+' • Use only the numbered items in this set. ':''}${s.options==='AB'?'A = first word in parentheses. B = second word. ':''}${note[s.q]||''} ${submitted?fix[s.q]||'':''}</div><div class=work><div class=paper>${pages.map(p=>`<small id="p${p}">Page ${p}</small><img loading=lazy alt="Source page ${p}" data-page="${id}-${p}.jpg">`).join('')}</div><aside id=sheet></aside></div>`;sheet();scrollTo(0,0)}
function zoom(){document.querySelectorAll('.paper img').forEach(i=>i.style.width=i.style.width?'':'145%')}
function pick(n,a){if(submitted)return;answers[n]=answers[n]==a?'':a;state[idx]={picks:answers,submitted};save();sheet()
 if(extra(cur))for(const b of document.getElementById('p'+n).querySelectorAll('[data-answer]')){
  const active=b.dataset.answer===answers[n]
  b.classList.toggle('on',active);b.setAttribute('aria-pressed',String(active))
 }}
function score(){let v=stats(idx);if(v.done<v.n&&!confirm('Count '+(v.n-v.done)+' unanswered items as missed?'))return;if(submitted)return;let pairs=pool([idx]);logResult(idx,pairs,pairs.map(r=>answers[r[1]]));submitted=true;state[idx]={picks:answers,submitted};save();draw()}
function again(){if(confirm('Start a fresh attempt and replace this set’s result?')){delete state[idx];save();openSet(idx)}}
function sheet(){let box=document.getElementById('sheet'),pos=box.scrollTop,v=stats(idx),items=review?v.miss:cur.items
box.innerHTML=`<b>${submitted?v.hit+' / '+v.n+' correct':v.done+' / '+v.n+' answered'}</b> <button class=primary onclick="${submitted?'keys=!keys;draw()':'score()'}">${submitted?keys?'Questions':'Solutions':'Score set'}</button>
${submitted?`<p><button onclick="review=!review;sheet()">${review?'Show all':'Missed ('+v.miss.length+')'}</button> <button onclick="again()">Retake</button></p><small>Green = key · Red = your miss</small>`:''}
${items.map(x=>x.scored?`<div class=ans><button class=jump onclick="go(${x.no})" title="Jump to page">${x.no}</button>${[...cur.options].map(a=>`<button aria-label="Question ${x.no} choice ${a}" class="${submitted&&x.answer==a?'ok':answers[x.no]==a?submitted?'bad':'on':''}" ${submitted?'disabled':''} onclick="pick(${x.no},'${a}')">${a}</button>`).join('')}</div>`:'<p>'+x.no+' · Discussion only</p>').join('')}
${!extra(cur)&&cur.items.some(x=>x.why)&&submitted?'<details open><summary>Answer notes</summary>'+items.map(x=>'<p><b>'+x.no+' · '+(x.answer||'Discussion')+'</b> '+esc(x.why||'See source solution.')+'</p>').join('')+'</details>':''}<details><summary>Repeated wording</summary><small>Other files sharing ten opening tokens. These can include solutions or instructions. This does not predict exam frequency.</small>${items.filter(x=>x.seenIn.length>1).map(x=>'<p>Q'+x.no+' · '+x.seenIn.filter(i=>i!=cur.q).map(i=>link(bank.sources[i].url,'File '+i)).join(' ')+'</p>').join('')||'<p>No additional matches recorded.</p>'}</details><small>Use only letters printed for each question. Some items have fewer choices.</small>`;if(extra(cur))box.innerHTML=box.innerHTML.split('<details>')[0];box.scrollTop=pos}
