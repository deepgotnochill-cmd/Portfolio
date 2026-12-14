import {createInterface} from 'node:readline/promises'
import fs from 'node:fs'
import {save} from './save.mjs'
import {kinds} from './entry.mjs'
const cli=createInterface({input:process.stdin,output:process.stdout})
const ask=async s=>(await cli.question(s+' > ')).trim()
try{
const kind=kinds[Number(await ask('1 Project / 2 Video / 3 Certificate / 4 Extracurricular'))-1]
if(!kind)throw Error('Choose 1–4.')
const data={kind}
for(const key of ['title','summary','year','tags','url',...(kind==='projects'?['category','field','problem','solution','architecture','live']:kind==='videos'?['duration']:[])]){
data[key]=await ask(({category:'Category (AI & ML / Full-Stack / Embedded & IoT / AI & Computer Vision / Robotics / Games & CV / Coursework)',tags:'Stack or tags, comma separated',architecture:'Architecture stages, separated by |',url:'HTTPS link (YouTube URL for videos)',duration:'Duration (m:ss)',live:'Live URL (optional)'})[key]||key)
}
const path=(await ask('Image path (optional)')).replace(/^["']|["']$/g,'')
console.log('Updated',save(data,path?fs.readFileSync(path):undefined))
}catch(e){console.error(e.message);process.exitCode=1}finally{cli.close()}
