'use client'
import {useState,useRef} from 'react'
import {filters} from '@/data/portfolio'
import {kinds} from '../../../scripts/entry.mjs'
import {write} from './action'
export default function Editor(){
 const [kind,set]=useState('projects'),[preview,show]=useState<Record<string,string>>({}),[src,image]=useState(''),[msg,report]=useState(''),[busy,wait]=useState(false)
 const ref=useRef<HTMLInputElement>(null)
 function pick(f?:File){if(src)URL.revokeObjectURL(src);image(f?URL.createObjectURL(f):'')}
 return <main className="inner"><h1>Studio</h1><div className="duo">
 <form onChange={e=>show(Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>)} onSubmit={async e=>{e.preventDefault();wait(true);try{report(await write(new FormData(e.currentTarget)))}catch{report('Unable to save. Check the image size and local server.')}finally{wait(false)}}}>
 <label>Type<select name="kind" value={kind} onChange={e=>set(e.target.value)}>{kinds.map(k=><option key={k}>{k}</option>)}</select></label>
 {kind==='projects'&&<label>Category<select name="category">{filters.map(k=><option key={k}>{k}</option>)}</select></label>}
 {['title','summary','year','tags','url',...(kind==='projects'?['field','problem','solution','architecture','live']:kind==='videos'?['duration']:[])].map(k=><label key={k}><input name={k} aria-label={k} placeholder={({tags:'Stack / tags, comma separated',architecture:'Stage one | Stage two',duration:'Duration (m:ss)',url:kind==='videos'?'YouTube URL':'HTTPS link (optional)',live:'Live URL (optional)'} as Record<string,string>)[k]||k}/></label>)}
 <label className="block" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(ref.current){ref.current.files=e.dataTransfer.files;pick(ref.current.files[0])}}}>Drop an image or choose a file (under 800 KB)<input ref={ref} type="file" name="image" accept="image/png,image/jpeg,image/webp" onChange={e=>pick(e.target.files?.[0])}/></label>
 <button disabled={busy} className="btn white">Save entry</button><p role="status">{msg}</p></form>
 <aside className="card self-start">{src&&<img src={src} alt="Upload preview"/>}<small>{kind} {preview.year}</small><h3>{preview.title||'Live preview'}</h3><p>{preview.summary}</p><small>{preview.tags}</small></aside></div></main>
}
