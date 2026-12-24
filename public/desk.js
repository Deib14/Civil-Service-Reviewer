const $=id=>document.getElementById(id)
const icons={
 Overview:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 Practice:'M4 20l4-1L21 6l-3-3L5 16zM14 7l3 3M12 21h9',
 Exams:'M9 5H4v16h16V5h-5M9 3h6v4H9zM8 12h8M8 16h5',
 Library:'M3 4v16M7 4v16M11 4v16M15 5l5 15',
 Flashcards:'M3 8h15v12H3zM7 4h14v12M7 12h7M7 16h4',
 Formulas:'M19 4H5l8 8-8 8h14M18 4v3M18 17v3',
 'Study plan':'M3 6h18v15H3zM3 10h18M7 3v5M17 3v5M7 14h2m3 0h2m3 0h1M7 17h2',
 Progress:'M4 4v16h17M8 15v-4m5 4V6m5 9V9',
 Settings:'M3 7h7m4 0h7M3 17h12m4 0h2M10 5h4v4h-4zM15 15h4v4h-4z'
}
const glyph=n=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[n]}"/></svg>`
const navs={Overview:home,Practice:practice,Exams:exams,Progress:progressView,Library:library7,Flashcards:cards7,Formulas:form7,'Study plan':plan7,Settings:settings}
function drawer(on){document.body.classList.toggle('expanded',on);$('hamb').setAttribute('aria-expanded',String(on))}
function where(n){
 if(/^#(login|register|account)$/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)
 drawer(false);$('crumb').textContent=n;document.title=n+' · Civil Desk'
 document.querySelectorAll('#rail [data-view]').forEach(b=>b.setAttribute('aria-current',b.dataset.view===n?'page':'false'))
}
$('menu').innerHTML=Object.keys(navs).slice(0,-1).map((n,i)=>(i===0?'<span>Workspace</span>':i===4?'<span>Study tools</span>':'')+`<button data-view="${n}" onclick="navs[this.dataset.view]()">${glyph(n)}${n}</button>`).join('')
$('account').innerHTML=glyph('Settings')+'Settings & sync';$('account').dataset.view='Settings'
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')drawer(false)
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();library7();$('q7').focus()}
})
const availableLevels=()=>levels8.filter(l=>lev.value==='Both levels'||lev.value===l)
const setIds=()=>sets.map((_,i)=>i).filter(i=>allowed(sets[i]))
function subjectRows(ids){
 return [...new Set(ids.map(i=>sets[i].subject))].map((s,j)=>{
 const sub=ids.filter(i=>sets[i].subject===s)
 let n=0,h=0,v=0
 for(let i of sub){const t=stats(i);v+=t.n;if(state[i]?.submitted){n+=t.n;h+=t.hit}}
 return `<button class="topic" onclick="browseSubject('${s}')"><span class=num>${String(j+1).padStart(2,'0')}</span><b>${s}</b><span>${v.toLocaleString()} items</span><progress aria-label="${s} completion" value="${n}" max="${v}"></progress><strong>${n?Math.round(h/n*100)+'%':'—'}</strong><span>↗</span></button>`
 }).join('')
}
function browseSubject(s){filter=s;searchText='';scope='all';practice()}
function home(){
 clearInterval(timer);run=null;save();where('Overview')
 let ids=setIds(),submittedIds=ids.filter(i=>state[i]?.submitted),all=ids.reduce((a,i)=>a+stats(i).n,0)
 let r=state.days?.[lev.value],today=r?.date===dayKey()
 let d=availableLevels().find(l=>state.diag?.[l]?.done),w=d&&report8(d).rows.find(x=>x.miss.length)
 let cards=deck.filter((x,i)=>allowed(x)&&due7(i)).length
 let recent=state.history?.at(-1)
 el.innerHTML=`<div class="dateline"><span>${new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',timeZone:'Asia/Manila'})}</span><span>${window.privateDesk?'Full collection':'Public collection'} &nbsp; / &nbsp; ${ids.length} sets · ${all.toLocaleString()} items</span></div>
 <div class="cover"><div class=covertext><div class=k>Philippine Civil Service Exam</div>
 <h1>${today&&r.end?'Review your results.':today?'Pick up where<br>you left off.':'Your daily review.'}</h1>
 <p>${today&&r.end?'See the reasoning behind your answers.':today?Object.values(r.picks).filter(Boolean).length+' of 15 answered. Continue at your own pace.':'15 questions, selected from your weaker subjects and past mistakes.'}</p>
 <button onclick="daily()">${today?r.end?'Review answers':'Continue session':'Start review'} &nbsp; →</button></div><div class=caption>14 MAR 2027 &nbsp; / &nbsp; ${days7()}</div></div>
 ${state.run&&!state.run.end?'<div class="resume"><b>'+esc(state.run.name)+' in progress</b><button onclick="resume()">Resume →</button></div>':''}
 <div class=ledger>
 <button onclick="exams()"><span>${glyph('Exams')} Diagnostic</span><b>${d?report8(d).hit+' / 30':'Find your baseline'}</b><small>${d?d+' · View recommendations':'30 questions · Untimed'} ↗</small></button>
 <button onclick="cards7()"><span>${glyph('Flashcards')} Flashcards</span><b>${cards} due or new</b><small>Review ten at a time ↗</small></button>
 <button onclick="progressView()"><span>${glyph('Progress')} Last attempt</span><b>${recent?pct(recent)+'% correct':'No scores yet'}</b><small>${submittedIds.length} of ${ids.length} sets submitted ↗</small></button></div>
 <div class=columns><div><div class=spread8><h2>Subject progress</h2><button class=plain onclick="browseSubject('All')">All sets →</button></div><div class=topics>${subjectRows(ids)}</div><small>Bars show completion. Scores use submitted sets.</small></div>
 <div class=sidebox><div class=k>Study notes</div><h2>${w?esc(w.name):'Up next'}</h2>
 <p>${w?'Your '+d+' diagnostic score was '+w.correct+'/6 here. Start with the lesson for your first miss.':'Try the worked example before looking at the answer.'}</p>
 ${w?`<button onclick="lesson7(${w.miss[0].lesson})">Open lesson →</button>`:'<button onclick="plan7()">Today’s plan →</button>'}
 <hr><button class=plain onclick="form7()">Formula sheets ↗</button>
 ${window.privateDesk?'':'<button class=plain onclick="settings()">Private collection ↗</button>'}</div></div>`
 scrollTo(0,0)
}
function exams(){
 where('Exams')
 studyPage(`<div class=k>Assessment</div><h1>Exam room</h1>
 ${state.run?'<div class=resume><b>'+esc(state.run.name)+'</b><button onclick="resume()">'+(state.run.end?'Review result':'Resume')+' →</button></div>':''}
 <h2>Diagnostic</h2><p>Six questions per subject. Both levels share 24 questions. The public diagnostic samples the public practice pool. Results and recommendations are separate.</p>
 <div class=tiles8>${availableLevels().map(diagTile8).join('')}</div>
 <div class=guide><div class=k>Timed practice</div><h2>20 questions · 20 minutes</h2><p>Four items per subject. The timer keeps running if you leave.</p>
 ${availableLevels().map(l=>`<button onclick="mock('${l}')">${l} →</button>`).join(' ')}</div>
 ${fullPanel()}`)
}
function retryDesk(){startRun('Retry',shuffle(pool(setIds(),true)).slice(0,20))}
function progressView(){
 where('Progress')
 const ids=setIds(),mistakes=pool(ids,true),rows=weak(ids)
 studyPage(`<div class=k>Practice record</div><h1>Progress</h1><div class=guide><h2>${mistakes.length} questions to revisit</h2>${rows.map(x=>`<p><b>${x.sub}</b> · ${x.m} missed out of ${x.n}</p>`).join('')||'<p>Submit a set to see where to focus.</p>'}
 ${mistakes.length?'<button class=primary onclick="retryDesk()">Practise up to 20 misses →</button>':''}</div>
 <h2>Attempt history</h2>${historyPanel()}<h2>Diagnostic reports</h2><div class=tiles8>${availableLevels().map(diagTile8).join('')}</div>`)
}
let installEvent
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;if($('installNow'))$('installNow').hidden=false})
async function installDesk(){if(installEvent){await installEvent.prompt();installEvent=null;$('installNow').hidden=true}}
function settings(){
 where('Settings')
 studyPage(`<div class=k>Workspace</div><h1>Settings &amp; sync</h1>
 <div class=guide><div class=k>On this device</div><h2>${window.privateDesk?'Full reviewer collection':'Add your reviewer collection'}</h2>
 ${window.privateDesk?'<p>288 practice sets and 1,473 pages are available offline on this device.</p><button onclick="forgetPack()">Remove local pack</button>':'<p>Select the original CSE-Practice-v8.zip from your Drive downloads. Keep it zipped. The file stays in this browser. The starter and full collections keep separate progress.</p><input type=file accept=".zip" aria-label="Reviewer ZIP" onchange="installPack(this)"><p role=status id=packstatus>'+esc(archiveError)+'</p>'}</div>
 <div class=guide><h2>Transfer progress</h2><p>${window.privateDesk?'Restore your V8 backup here.':'Import your V8 pack before restoring a V8 backup.'} Backups include regular sets, diagnostic answers, attempt history and card schedules. Active mocks and daily lists are excluded.</p><div class=bar><button onclick="backup()">Export progress</button><label>Restore <input type=file accept=".json" onchange="restore(this.files[0])"></label></div></div>
 <div class=guide>${cloudPane()}</div>
 <div class=guide><h2>Install Civil Desk</h2><p>${location.protocol==='file:'?'Installation requires HTTPS or a localhost server. See the included README.':'In Chrome or Edge use Install app. In Safari use Share → Add to Home Screen. Open online once before working offline.'}</p><button id=installNow ${installEvent?'':'hidden'} onclick="installDesk()">Install app</button><p role=status id=offlineState></p></div>
 <details class=guide><summary>About this edition</summary><p>Unofficial review material. The full collection includes older publisher drills and some overseas examples. Not every answer key has been verified. Check corrections after submission.</p></details>`)
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.ready.then(()=>{if($('offlineState'))$('offlineState').textContent='App shell ready for offline use.'})
}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>$('saveState').textContent='Offline setup unavailable')
function routeDesk(){
 if(/^#(login|register|account)$/.test(location.hash))accountPage(location.hash==='#register')
 else home()
}
window.addEventListener('hashchange',routeDesk)
routeDesk()
