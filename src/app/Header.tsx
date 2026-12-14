'use client'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {motion,useScroll} from 'framer-motion'
import {ArrowUpRight,Command} from 'lucide-react'

export const nav = [
  ['About','/#about'],
  ['Work','/#work'],
  ['Now','/#now'],
  ['Archive','/archive']
] as const

export default function Header({resume,menu}:{resume:()=>void,menu:()=>void}){
  const path=usePathname()
  const [section,setSection]=useState('')
  const {scrollYProgress}=useScroll()
  useEffect(()=>{
    if(path!=='/')return
    const stops=['about','work','now','archive'].map(id=>document.getElementById(id))
    function update(){
      const current=stops.filter(el=>el && el.getBoundingClientRect().top<innerHeight*.4).pop()
      setSection(current?.id||'')
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[path])
  const active=path==='/'?section:path==='/archive'?'archive':'work'
  return <>
    <motion.div aria-hidden className="scrollLine" style={{scaleX:scrollYProgress}}/>
    <header className="mast">
      <Link href="/#top" aria-label="Deep home" className="brand">DEEP<b>.</b></Link>
      <nav aria-label="Portfolio">
        {nav.map(([label,href],i)=><Link href={href} key={href}
          aria-current={active===label.toLowerCase()?'location':undefined}>
          <i>0{i+1}</i>{label}
        </Link>)}
      </nav>
      <div className="quick">
        <button type="button" onClick={menu} aria-label="Open command palette" aria-keyshortcuts="Meta+k Control+k"><Command size={15}/>K</button>
        <button type="button" onClick={resume}>Resume <ArrowUpRight size={16}/></button>
      </div>
    </header>
  </>
}
