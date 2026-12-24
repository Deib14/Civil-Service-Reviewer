if(location.hash.includes('access_token='))history.replaceState(null,'',location.pathname+location.search)
// Accept only the known private ZIP. Never execute any script from the archive.
const archiveHash='e3b33e472f3ae95e2108c6e127154b874bde7e2bed1384453603768f5f3b7a77'
const pictureURLs=new Map()
let pageFiles={},archiveError=''
function accessPack(op,record){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('civil-desk-pack',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('files',op==='get'?'readonly':'readwrite'),store=tx.objectStore('files')
   const work=op==='put'?store.put(record,'v8'):op==='delete'?store.delete('v8'):store.get('v8')
   tx.oncomplete=()=>{db.close();resolve(work.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function unpack(file){
 if(file.size!==93312303)throw Error('Choose the original CSE-Practice-v8.zip from Drive without extracting or repacking it.')
 const bytes=await file.arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
 if(hash!==archiveHash)throw Error('This file does not match the original Version 8 archive.')
 const view=new DataView(bytes),files={}
 let at=0,content
 while(at+30<bytes.byteLength&&view.getUint32(at,true)===0x04034b50){
  const size=view.getUint32(at+18,true),length=view.getUint16(at+26,true)
  const name=new TextDecoder().decode(new Uint8Array(bytes,at+30,length))
  const offset=at+30+length+view.getUint16(at+28,true)
  const part=file.slice(offset,offset+size)
  if(name==='CSE-Practice/Start.html'||name.startsWith('CSE-Practice/pages/')){
   const blob=await new Response(part.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()
   if(name.endsWith('.html'))content=JSON.parse((await blob.text()).split('const bank=')[1].split(',sets=bank.sets')[0])
   else files[name.split('/').pop()]=blob.slice(0,blob.size,'image/jpeg')
  }
  at=offset+size
 }
 if(!content||content.sets.length!==288||Object.keys(files).length!==1473)throw Error('Incomplete reviewer pack.')
 return {content,files}
}
async function installPack(input){
 if(!input.files[0])return
 const box=document.getElementById('packstatus')
 input.disabled=true
 box.textContent='Checking the archive and preparing offline pages…'
 try{
  const pack=await unpack(input.files[0])
  await accessPack('put',pack)
  location.reload()
 }catch(e){box.textContent=e.message+' Use a current browser with enough free storage.';input.disabled=false}
}
async function forgetPack(){
 if(!confirm('Remove local reviewer pages and Drive links? Your full-edition progress will remain on this device.'))return
 await accessPack('delete');location.reload()
}
function attachPages(){
 for(const img of document.querySelectorAll('img[data-page]:not([src])')){
  const key=img.dataset.page
  if(!pageFiles[key])continue
  if(!pictureURLs.has(key))pictureURLs.set(key,URL.createObjectURL(pageFiles[key]))
  img.src=pictureURLs.get(key)
 }
}
async function boot(){
 try{
  const record=await accessPack('get')
  if(record){window.privateDesk=record.content;pageFiles=record.files}
 }catch(e){archiveError='Private storage unavailable. Check your browser storage permissions.'}
 new MutationObserver(attachPages).observe(document.getElementById('main'),{childList:true,subtree:true})
 for(const file of ['engine.js','cloud.js','desk.js']){
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src=file;script.onload=resolve;script.onerror=reject;document.body.append(script)
  })
 }
}
boot().catch(()=>document.getElementById('main').textContent='Could not open Civil Desk. Reload once online or extract the complete folder again.')
