'use client'
import {createContext,useContext,useEffect,useRef,useState} from 'react'

export const Preferences=createContext(false)
const paths=[
 'M18 0V26L12 32 30 38 4 46 25 52 18 58V90',
 'M18 0V20L7 31V53L18 64V90M7 42H29V27',
 'M18 0V26L6 38V55L18 67V90M18 26L30 38V55L18 67M18 32V60',
 'M18 0V28L5 44 18 60 31 44 18 28V60M5 44H31M18 60V90',
 'M18 0V25H4V58H32V25H18M4 34H32M18 58V90',
 'M18 0V22L6 34V54L18 66 30 54V34L18 22M6 34L30 54M18 66V90',
 'M18 0V21L7 32V59C37 59 37 32 7 32M12 53L24 40M18 60V90'
]
export function Signal(){
 const quiet=useContext(Preferences)
 const rail=useRef<SVGSVGElement>(null)
 useEffect(()=>{
  const root=rail.current!
  const stops=Array.from(document.querySelectorAll('[data-stop]'))
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  let raf=0
  function paint(){
   raf=0
   const i=stops.reduce((prev,n,j)=>n.getBoundingClientRect().top<innerHeight*.55?j:prev,0)
   root.querySelector('path')?.setAttribute('d',paths[Math.min(i,paths.length-1)])
   const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
   root.style.setProperty('--offset',String(-Math.min(1,progress)*100))
  }
  function update(){if(!raf&&!media.matches&&!quiet)raf=requestAnimationFrame(paint)}
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  media.addEventListener('change',update)
  return ()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);media.removeEventListener('change',update)}
 },[quiet])
 return <svg ref={rail} aria-hidden className="trace" viewBox="0 0 36 90" fill="none" stroke="currentColor" strokeWidth="2">
  <path id="wire" pathLength="100" d={paths[0]}/><use href="#wire" stroke="var(--ink)" strokeWidth="3" strokeDasharray="9 91" style={{strokeDashoffset:'var(--offset,0)'}}/>
 </svg>
}

const stops=[
 ['Siliguri','My first audience','At Jermels Academy, I showed an AI-assisted game at our school exhibition. I also played football and took part in dance and filmmaking.'],
 ['New Delhi','Physical signals','At Deen Dayal Upadhyaya College I study electronics. With Team Aqua, I’m using pressure and flow readings to narrow down where a pipe might be leaking.'],
 ['IIT Guwahati','Patterns in data','Alongside electronics, I study data science and AI. In Revlyth, I’m exploring how to show someone exactly which lines of code support an AI explanation.']
]
export function Journey(){
 const [open,show]=useState(false)
 return <section id="journey" data-stop>
  <div className="heading"><small>03 — Journey</small><h2>From signals to intelligence</h2></div>
  <ol className="stations">{stops.map(([place,title,text])=><li key={place}><small>{place}</small><h3>{title}</h3><p>{text}</p></li>)}</ol>
  <button className="origin" aria-expanded={open} onClick={()=>show(!open)}>NJP ↔ DEL {open?'−':'+'}</button>
  {open&&<p>Siliguri, West Bengal · Home before Delhi.</p>}
 </section>
}

export function Ledger(){
 const [travel,set]=useState(false)
 return <div className="sample"><small>Bahi Atlas · Sample day</small>
 <div>Lunch <b>₹80</b></div>
 <button aria-pressed={travel} onClick={()=>set(!travel)}>{travel?'− Remove':'＋ Add'} metro ride <b>₹40</b></button>
 <div aria-live="polite">Daily spend <b>₹{travel?120:80}</b></div></div>
}
