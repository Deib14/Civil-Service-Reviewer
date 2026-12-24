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
 for(let f of ['config','applied','language','civics','starter','engine','cloud','desk'])run(read(f+'.js'))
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
 assert.equal(run('sets.reduce((n,s)=>n+s.items.length,0)'),670)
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

test('Three full public mocks per track without recycled IDs from a fresh profile',()=>{
 for(const level of ['Professional','Subprofessional']){
  const run=setup()
  run(`lev.value='${level}'
   const used=new Set()
   for(let j=0;j<3;j++){
    full(lev.value)
    for(const r of run.list){
     assert(!used.has(String(r)),String(r))
     used.add(String(r))
    }
    finish()
    home()
   }
   assert.equal(used.size,3*(lev.value==='Professional'?150:145))`)
 }
})

test('Check unique content, citations, explanations and independent solutions',()=>{
 const sets=setup()('bank.sets')
 const unique=new Set()
 const key=q=>q.choices['ABCD'.indexOf(q.answer)]
 const check=(q,expected)=>assert.equal(key(q),String(expected),q.extract)
 for(const [i,s] of sets.entries())for(const q of s.items){
  const signature=JSON.stringify([q.extract,[...q.choices].sort()])
  assert(!unique.has(signature),q.extract)
  unique.add(signature)
  assert(q.choices.every(v=>v.trim()&&!/undefined|NaN/.test(v)))
  if(i>=21)assert(q.why.length>=70,q.extract)
  if(s.subject==='General information')assert.match(q.source,/^https:\/\/lawphil\.net\//)
 }
 assert.equal(unique.size,670)
 for(const [i,s] of sets.slice(10,15).entries()){
  const n=7+i,k=4+i,p=15+5*i,q=12+i
  const expected=[p*k,12*q-k*q,20*p-20*p*5*k/100,n*q,n,q+n+q+n,11*60+20-9*60-i-p,5*q-2*q,(k*p+p+k+1)/(k+1),100*n*k/100*2]
  s.items.forEach((x,j)=>check(x,expected[j]))
 }
 for(const s of sets.slice(15,19))for(let j=0;j<10;j+=5){
  const [order,seats,rate,branch,envelope]=s.items.slice(j)
  check(order,order.extract.split(' ')[0])
  check(seats,seats.extract.split('directly left of ')[2].split('.')[0])
  const [done,total]=rate.extract.match(/\d+/g).map(Number)
  check(rate,Math.round(done/total*100)+'%')
  const [before,after,drop]=branch.extract.match(/\d+/g).map(Number)
  check(branch,branch.extract.split('Branch ')[2].split(' ')[0]+' by '+(drop-before+after))
  check(envelope,'It is not '+envelope.extract.split(' ')[1]+'.')
 }
 for(const q of sets[19].items)check(q,[...q.choices].sort()[['first','second','third','fourth'].findIndex(word=>q.extract.includes(word))])
 for(const q of sets[20].items)check(q,q.extract.split(' ').at(-1))
 const digits=q=>q.extract.match(/\d+(?:\.\d+)?/g).map(Number)
 for(const s of sets.slice(21,31)){
  const methods=[
   ([items,size])=>Math.ceil(items/size),
   ([discount,sale])=>Math.round(sale/(1-discount/100)),
   ([a,b,avg])=>avg*3-a-b,
   ([a,b])=>Math.round(1/(1/a+1/b)),
   ([n])=>n/2,
   numbers=>numbers.sort((a,b)=>a-b)[2],
   ([fee,cost,funds])=>Math.floor((funds-fee)/cost),
   ([days,rate,next])=>days*rate/next,
   ([n,a,b,both])=>n-(a+b-both),
   ([meters,cm])=>Math.floor(meters*100/cm)
  ]
  s.items.forEach((q,j)=>check(q,methods[j](digits(q))))
 }
 for(const s of sets.slice(31,41)){
  const q=s.items
  check(q[0],q[0].extract.split('. ')[2].split(' ')[0])
  check(q[1],'It remains uncertain')
  const seq=digits(q[2])
  check(q[2],seq[3]*2-seq[2]+1)
  const alternate=digits(q[3])
  check(q[3],alternate.at(-1)-alternate[1])
  const [a,b,c,d]=digits(q[4])
  assert(a*d>b*c)
  check(q[4],q[4].extract.split(' ')[0])
  check(q[5],q[5].extract.split(' and ')[1].split(' ')[0])
  check(q[6],q[6].extract.split('. ')[1].split(' are ')[0]+' are signed')
  const [north,west,south,east]=digits(q[7])
  assert.equal(west,east)
  check(q[7],north-south+' m north')
  const [total,pos]=digits(q[8])
  check(q[8],total+1-pos)
  const [x,y]=digits(q[9])
  let k=x
  while(k%y)k+=x
  check(q[9],k)
 }
 for(const s of sets.slice(41,51))for(let j=0;j<10;j+=5){
  const [date,valid,code,sum,gap]=s.items.slice(j)
  for(const iso of date.choices)assert.equal(new Date(iso).toISOString().slice(0,10),iso)
  check(date,[...date.choices].sort()[digits(date).at(-1)-1])
  const [start,end]=digits(valid)
  check(valid,end-start+1-2)
  const [prefix,id,suffix]=code.extract.split(' ')[1].split(/[-/]/)
  check(code,[prefix.slice(0,3),id,suffix].join('-'))
  check(sum,[...String(digits(sum)[0])].reduce((v,x)=>(v+Number(x))%10,0))
  const [first,last,...logged]=digits(gap)
  const absent=Array.from({length:last-first+1},(_,i)=>first+i).filter(n=>!logged.includes(n))
  assert.equal(absent.length,1)
  check(gap,absent[0])
 }
})
