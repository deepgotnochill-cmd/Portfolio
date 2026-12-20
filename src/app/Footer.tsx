'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowUp,Copy} from 'lucide-react'
import {profile} from '@/data/portfolio'
const external={target:'_blank',rel:'noopener noreferrer'}
const locations=[
 ['GitHub · @deepgotnochill-cmd',profile.github],
 ['Instagram · @deep.logarithm',profile.instagram],
 ['Spotify · Deepx69',profile.spotify]
]
export function CopyID({id}:{id:string}){
 const [state,set]=useState('Copy')
 const timer=useRef<number>(0)
 useEffect(()=>()=>clearTimeout(timer.current),[])
 async function copy(){
  try{await navigator.clipboard.writeText(id);set('Copied ✓')}
  catch{set('Select ID to copy')}
  clearTimeout(timer.current)
  timer.current=window.setTimeout(()=>set('Copy'),2200)
 }
 return <div className="idBlock"><code>{id}</code>
  <button type="button" onClick={copy} aria-label={'Copy '+id}><Copy/>{state}</button>
  {state!=='Copy'&&<span className="arcToast" role="status">{state==='Copied ✓'?'Credential ID copied':state}</span>}
 </div>
}
export function Footer(){
 function top(){window.scrollTo({top:0,behavior:document.documentElement.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <footer className="arcFoot">
  <div><small>Site</small><Link href="/">Home</Link><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#journey">Journey</Link><Link href="/#now">Now</Link><Link href="/#beyond">Interests</Link></div>
  <div><small>Elsewhere</small>{locations.map(([name,url])=><a key={url} href={url} {...external}>{name} ↗</a>)}</div>
  <div><small>Connect</small><a href={'mailto:'+profile.email}>Email</a><a href={profile.linkedin} {...external}>LinkedIn ↗</a><a href={profile.youtube} {...external}>YouTube ↗</a><button onClick={top}>Back to top <ArrowUp/></button></div>
  <div className="deepWord">DEEP</div><small>© 2026 Deep Datta Chaudhury</small>
 </footer>
}
