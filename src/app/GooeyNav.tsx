'use client'
import {useState,useEffect} from 'react'
import {usePathname} from 'next/navigation'
import {motion} from 'framer-motion'
import Link from 'next/link'
import {FileText,Command,Mail} from 'lucide-react'
import {projects} from '@/data/projects'
import {TrainTrackProgress} from './TrainTrackProgress'
export const nav=[['About','/#about'],['Work','/#work'],['Credentials','/#credentials'],['Beyond','/#beyond'],['Contact','/#contact']]
const archiveNav=[['Work','/#work'],['Arsenal','/#arsenal'],['Credentials','/#credentials'],['Beyond','/#beyond'],['Archive','/archive']]
export default function GooeyNav({resume,menu}:{resume:()=>void,menu:()=>void}){
 const path=usePathname()
 const [id,set]=useState('')
 useEffect(()=>{
  set('')
  if(path!=='/')return
  const sections=Array.from(document.querySelectorAll<HTMLElement>('[data-stop]'))
  const obs=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting)set(e.target.id)
  },{rootMargin:'-17% 0px -55% 0px'})
  sections.forEach(s=>obs.observe(s))
  return ()=>obs.disconnect()
 },[path])
 const index=projects.findIndex(x=>path==='/projects/'+x.slug),total=projects.length
 const archive=path==='/archive'
 const active=archive?4:index>=0?2:Math.max(1,nav.findIndex(([,url])=>url==='/#'+id)+1)
 return <><TrainTrackProgress index={active}/>
 {index>=0?<header className="case"><Link href="/#work">← All work</Link><small>{String(index+1).padStart(2,'0')} / {total}</small><div className="flex gap-2"><Link href={'/projects/'+projects[(index+total-1)%total].slug}>← Prev</Link><Link href={'/projects/'+projects[(index+1)%total].slug}>Next →</Link></div></header>:
 <header>{path==='/'?<a href="#contact" aria-label="Contact me" className="btn white inspect"><Mail/>Contact me</a>:<button className="btn white inspect" onClick={resume}><FileText/>Inspect Résumé</button>}
 <nav>{(archive?archiveNav:nav).map(([name,url],i)=>{
  const selected=archive?i===4:active===i+1
  return <Link href={url} key={name} aria-current={selected?'page':undefined}>{selected&&<motion.span layoutId="active-nav" transition={{type:'spring',damping:20,stiffness:290}}/>}{name}</Link>
 })}</nav>
 <div className="wordKey"><Link href="/">Deep Datta Chaudhury</Link><button className="key" aria-label="Command menu" onClick={menu}><Command/> K</button></div></header>}</>
}
