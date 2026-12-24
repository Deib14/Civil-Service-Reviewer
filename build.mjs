import {cpSync,rmSync,writeFileSync,readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const url='https://expaiognwoafaqxpyhoi.supabase.co'
const publishableKey=process.env.SUPABASE_PUBLISHABLE_KEY?.trim()||''
if(publishableKey&&!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey))throw Error('Use only an sb_publishable_ browser key. Never enter a privileged key.')
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
writeFileSync('dist/config.js','window.CIVIL_CLOUD='+JSON.stringify({url,publishableKey}))
const hash=createHash('sha256')
for(const file of readdirSync('dist').sort())hash.update(readFileSync('dist/'+file))
writeFileSync('dist/sw.js',readFileSync('public/sw.js','utf8').replace('9.1',hash.digest('hex').slice(0,16)))
console.log('Static build complete. Cloud sync '+(publishableKey?'configured':'off'))
