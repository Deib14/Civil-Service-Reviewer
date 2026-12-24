import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import vm from 'node:vm'
const read=x=>readFileSync('public/'+x,'utf8')
function setup(pack=null){
 const nodes={},saved={}
 function get(id){
  return nodes[id]??={dataset:{},value:id==='level'?'Both levels':'',innerHTML:'',setAttribute(){},querySelectorAll:()=>[],scrollIntoView(){},focus(){},isConnected:true}
 }
 const ctx=vm.createContext({
  Blob,assert,console,location:{protocol:'file:',hash:''},navigator:{},scrollTo(){},confirm:()=>true,alert(msg){throw Error(msg)},
  document:{body:{classList:{toggle(){}}},getElementById:get,addEventListener(){},querySelectorAll:()=>[]},
  addEventListener(){},clearInterval(){},setInterval(){},privateDesk:pack,
  localStorage:{setItem:(k,v)=>saved[k]=v,getItem:k=>saved[k]}
 })
 ctx.window=ctx
 vm.runInContext(read('pack.js').split('boot().catch')[0],ctx)
 const run=src=>vm.runInContext(src,ctx)
 for(let f of ['config','starter','engine','cloud','desk'])run(read(f+'.js'))
 return run
}
function exercise(run){
 run(`
 for(let fn of Object.values(navs))fn()
 assert(!configured)
 for(let level of levels8){
  lev.value=level;home()
  start8(level);assert.equal(questions8(level).length,30)
  questions8(level).forEach((q,i)=>{step8(level,i);choose8(level,q.key)})
  finish8(level);assert.equal(report8(level).hit,30)
  daily();assert.equal(run.list.length,15);home()
  for(let f of [mock,full]){
   f(level);let n=f===mock?20:level==='Professional'?150:145
   assert.equal(run.list.length,n)
   assert.equal(new Set(run.list.map(String)).size,n)
   assert.equal(new Set(run.list.map(r=>sets[r[0]].subject)).size,5)
   for(let [j,r] of run.list.entries()){assert(allowed(sets[r[0]])&&item(r).scored);run.picks[j]=item(r).answer}
   finish();assert(el.innerHTML.includes(n+' / '+n+' correct'));home()
  }
 }
 lev.value='Both levels'
 for(let [i,s] of sets.entries()){
  openSet(i)
  for(let x of s.items.filter(x=>x.scored))answers[x.no]=x.answer
  score();assert.equal(stats(i).n,stats(i).hit);keys=true;draw()
 }
 for(let x of [...forms,...bank.diagnostic])assert(sets[x.num-1])
 cards7();deal7();assert.equal(active7.length,10);let id9=active7[0];front7=false;rate7(true);assert(!due7(id9))
 for(let i=0;i<lessons.length;i++)lesson7(i)
 form7();progressView();settings()
 `)
}
test('Public guest practice, levels, reports and offline study tools',()=>{
 const run=setup()
 assert.equal(run('sets.reduce((n,s)=>n+s.items.length,0)'),230)
 exercise(run)
 run(`let guestHistory=state.history.length;switchProfile({id:'a',email:'a@example.com'});assert(!state.history);state.level='Professional';switchProfile(null);assert.equal(state.history.length,guestHistory)`)
})
test('Public files contain no Drive URLs or embedded reviewer pages',()=>{
 for(let file of readdirSync('public')){
  assert(!/\.(jpg|pdf|zip)$/.test(file))
  if(!file.endsWith('.png'))assert(!/(drive|docs)\.google\.com|service_role|sb_secret_/.test(read(file)))
 }
})
test('PWA offline assets and private request exclusions',async()=>{
 const handlers={},files=[]
 const script=read('sw.js')
 vm.runInNewContext(script,{URL,self:{location:{origin:'https://example.org'},registration:{scope:'https://example.org/'},addEventListener:(n,f)=>handlers[n]=f},caches:{open:async()=>({addAll:paths=>files.push(...paths)})}})
 let p;handlers.install({waitUntil:v=>p=v});await p
 for(let path of files)assert(existsSync('public/'+path),path)
 for(let url of ['https://example.org/secret','https://example.supabase.co/auth/v1/token']){
  handlers.fetch({request:{url,method:'GET',headers:new Headers()},respondWith:()=>assert.fail('unexpected cache')})
 }
 const manifest=JSON.parse(read('manifest.webmanifest'))
 for(let icon of manifest.icons)assert(files.includes(icon.src))
})
test('Private archive import', {skip:!process.env.REVIEWER_ZIP},async()=>{
 const ctx=vm.createContext({location:{hash:''},crypto,Blob,TextDecoder,Response,DecompressionStream,zip:new Blob([readFileSync(process.env.REVIEWER_ZIP)])})
 const pack=await vm.runInContext(read('pack.js').split('boot().catch')[0]+';unpack(zip)',ctx)
 const run=setup(pack.content)
 assert.equal(run('sets.length'),288)
 assert.equal(run('sets.reduce((n,s,i)=>n+stats(i).n,0)'),5210)
 for(let s of pack.content.sets.filter(s=>!s.original)){
  for(let [id,pages] of [[s.q,s.pages],[s.key,s.keyPages]])for(let p of pages)assert(pack.files[id+'-'+p+'.jpg'])
 }
 exercise(run)
})
test('Mock checkpoint signup, create, revision conflict and sign out',async()=>{
 const run=setup()
 await run(`(async()=>{
 window.CIVIL_CLOUD.publishableKey='sb_publishable_example'
 const replies=[{access_token:'test',user:{id:'test',email:'test@example.org'}},[{revision:1}],[],{}]
 let calls=[]
 globalThis.fetch=async(url,req)=>{calls.push({url,req});return {ok:true,status:200,json:async()=>replies.shift()}}
 ${read('cloud.js')}
 await cloud('signup');assert(account)
 state.run={sample:true};state.days={sample:true}
 await cloud('write')
 assert.equal(revision,1)
 const data=JSON.parse(calls[1].req.body).data
 assert(!data.run&&!data.days&&!data.sets)
 await cloud('write')
 assert(calls[2].url.includes('revision=eq.1'))
 assert($('cloudStatus').textContent.includes('newer checkpoint'))
 await cloud('logout')
 assert(!account)
 })()`)
})
test('All public answers and drill IDs resolve',()=>{
 const run=setup()
 run(`
 for(const s of sets)for(const q of s.items){
  assert('ABCD'.includes(q.answer)&&q.choices['ABCD'.indexOf(q.answer)])
  assert.equal(new Set(q.choices).size,4)
  assert(q.why&&!q.extract.includes('undefined'))
 }
 for(const q of bank.diagnostic){
  assert(q.opts[q.key]);assert.equal(sets[q.num-1].subject,q.subject)
 }
 `)
})

test('Account forms, guest exit and disconnected mode',()=>{
 const run=setup()
 run("accountPage(); assert(el.innerHTML.includes('Device storage'));assert(!el.innerHTML.includes('id=pass'))")
 run(`(()=>{
 window.CIVIL_CLOUD.publishableKey='sb_publishable_example'
 ${read('cloud.js')}
 accountPage()
 assert(el.innerHTML.includes('current-password'))
 accountPage(true)
 assert(el.innerHTML.includes('new-password'))
 assert(el.innerHTML.includes('Continue as guest'))
 home()
 assert.equal($('crumb').textContent,'Overview')
 })()`)
})
