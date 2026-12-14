import fs from 'node:fs'
import {randomUUID} from 'node:crypto'
import {prepare,format} from './entry.mjs'
export function save(data,buffer){
 const entry=prepare(data),file='src/data/portfolio.ts'
 const src=fs.readFileSync(file,'utf8')
 if(entry.slug&&new RegExp('slug"?\\s*:\\s*"'+entry.slug+'"').test(src))throw Error('Project slug already exists.')
 if(buffer?.length){
 if(buffer.length>800000)throw Error('Use an image under 800 KB.')
 const ext=buffer.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':buffer.subarray(0,3).toString('hex')==='ffd8ff'?'jpg':buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP'?'webp':null
 if(!ext)throw Error('Use a PNG, JPG or WebP image.')
 fs.mkdirSync('public/uploads',{recursive:true})
 entry.image='/uploads/'+randomUUID()+'.'+ext
 fs.writeFileSync('public'+entry.image,buffer,{flag:'wx'})
 }
 const at=src.indexOf('export const categories=')
 if(at<0)throw Error('Cannot locate the archive catalog.')
 fs.writeFileSync(file,src.slice(0,at)+format(data.kind,entry)+'\n'+src.slice(at))
 return file
}
