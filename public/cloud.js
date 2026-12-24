// Manual checkpoint sync. Expiring access token is kept only in this tab's memory.
const cfg=window.CIVIL_CLOUD
const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url)&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(cfg.publishableKey)
let account=null,revision=null,cloudBusy=false
function saveKey(){return account?storage+'-'+account.id:storage}
function switchProfile(user){
 save();account=user;revision=null;state={}
 try{state=JSON.parse(localStorage.getItem(saveKey())||'{}')}catch{}
 lev.value=state.level||'Both levels'
 query7='';kind7='All';filter='All';searchText='';scope='all';active7=[]
 run=null;cur=null;answers=null
 save();settings()
}
function cloudPane(){
 if(!configured)return '<div class=k>Supabase · Disconnected</div><h2>Device storage</h2><p>Progress stays in this browser. Use a backup file to move it to another device.</p>'
 return '<div class=k>Supabase · Manual sync</div><h2>Progress backup</h2><p>Only your progress is transferred. Reviewer pages and active sessions stay here. Sign out before leaving a shared device. Guest and account progress stay separate in this browser. Save or load your cloud copy manually. Export your guest progress before signing in to transfer it.</p>'+
 (account?`<p>Signed in as ${esc(account.email)}</p><div class=bar><button onclick="cloud('read')">Load cloud progress</button><button onclick="cloud('write')">Save to cloud</button><button onclick="cloud('logout')">Sign out</button></div>`:
 '<form onsubmit="event.preventDefault();cloud(event.submitter.value)"><label>Email <input id=mail type=email autocomplete=email required></label> <label>Password <input id=pass type=password autocomplete=current-password required></label> <button value=login class=primary>Sign in</button> <button value=signup>Create account</button></form><small>New users may need to confirm their email before signing in.</small>')+'<p role=status id=cloudStatus></p>'
}
async function remote(path,method='GET',body){
 const headers={apikey:cfg.publishableKey,'Content-Type':'application/json'}
 if(account)headers.Authorization='Bearer '+account.access_token
 if(path.startsWith('/rest/'))headers.Prefer='return=representation'
 const r=await fetch(cfg.url+path,{method,headers,cache:'no-store',body:body?JSON.stringify(body):undefined})
 if(!r.ok)throw Error(r.status===409?'A saved copy already exists. Load it first.':r.status===401?'Your session expired. Sign in again.':'Request failed. Check your connection, account and project settings.')
 return r.status===204?null:r.json()
}
async function cloud(op){
 if(!configured||cloudBusy)return
 cloudBusy=true
 const status=document.getElementById('cloudStatus')
 status.textContent='Working…'
 try{
  if(op==='login'||op==='signup'){
   const password=document.getElementById('pass').value
   document.getElementById('pass').value=''
   const s=await remote(op==='signup'?'/auth/v1/signup':'/auth/v1/token?grant_type=password','POST',{email:document.getElementById('mail').value.trim(),password})
   if(!status.isConnected)return
   if(!s.access_token){status.textContent='Check your email to confirm your account, then sign in.';return}
   switchProfile({access_token:s.access_token,email:s.user.email,id:s.user.id});return
  }
  if(op==='logout'){try{await remote('/auth/v1/logout?scope=local','POST')}finally{switchProfile(null)}return}
  if(!account)return
  const path='/rest/v1/civil_progress',query='?edition=eq.'+storage
  if(op==='read'){
   const [row]=await remote(path+query+'&select=data,revision')
   if(!row){revision=0;status.textContent='No checkpoint for this edition yet.';return}
   if(!status.isConnected)return
   if(await restore(new Blob([JSON.stringify(row.data)]))){revision=row.revision;alert('Loaded saved progress.')}
   else status.textContent='Local progress kept.'
  }
  if(op==='write'){
   const data=JSON.parse(JSON.stringify({...state,edition:storage,run:undefined,days:undefined}))
   const [row]=revision?await remote(path+query+'&revision=eq.'+revision,'PATCH',{data,revision:revision+1,updated_at:new Date().toISOString()}):await remote(path,'POST',{edition:storage,data})
   if(!row)throw Error('A newer checkpoint exists. Export your progress before loading it.')
   revision=row.revision;status.textContent='Checkpoint saved.'
  }
 }catch(e){status.textContent=e.message}finally{cloudBusy=false}
}
