'use client'

import {useEffect,useRef,useState} from 'react'
import {MagneticButton} from './Interaction'
import Link from 'next/link'
import {ArrowLeft,ArrowRight,ArrowUpRight,Github,Pause,Play,TrainFront} from 'lucide-react'
import {highlights as projects,profile} from '@/data/portfolio'

const number=(i:number)=>String(i+1).padStart(2,'0')

function Valley(){
 return <svg className="valley" aria-hidden viewBox="0 0 1440 410" preserveAspectRatio="xMidYMid slice">
  <defs>
   <linearGradient id="dusk" x2="0" y2="1">
    <stop stopColor="#427f87"/><stop offset=".52" stopColor="#ffd3ab"/><stop offset="1" stopColor="#af6250"/>
   </linearGradient>
   <path id="pine" d="M0 0l-7 18h4l-9 16h6l-11 18h15v9h4v-9h15L6 34h6L3 18h4Z"/>
   <g id="mast">
    <path d="M0 0v233M6 0v233M-38 18H55M6 50l43-32M0 50l-32-32" stroke="#102f34" strokeWidth="3"/>
    <path d="M-26 18v12M43 18v12" stroke="#102f34" strokeWidth="6"/>
   </g>
  </defs>
  <path fill="url(#dusk)" d="M0 0h1440v410H0z"/>
  <circle cx="805" cy="128" r="78" fill="#ffca93" opacity=".17"/>
  <circle cx="805" cy="128" r="61" fill="#ffe5ae"/>
  <g fill="#fff0cc" opacity=".54">
   <path d="M440 81h187l-66-3-25-6-16 4-33 1zm300 38h236l-101-4-19-3-37 4zm-98 18h146l-94-5z"/>
  </g>
  <path fill="#849c98" d="M0 175L230 88l110 79 180-71 81 43 58-21 119 62 96-28 105-62 110 65 193-91 158 81v265H0Z"/>
  <path fill="#527d7e" d="M0 80l233 92 73-41 98 12 166 67 104-53 53 31 90 8 172-69 55 23 142-85 254 108v240H0Z"/>
  <path fill="#245960" d="M0 160L145 75l73 39 50-4 221 103 91-23 146 53 166-58 44 6 142-81 48 15 134-48 180 31v306H0Z"/>
  <g fill="#123f44">{Array.from({length:100},(_,i)=>{
   const h=25+(i*47%64)
   return <use key={i} href="#pine" transform={'translate('+i*15+' '+(261-h-Math.abs(48-i)*1.6)+') scale('+h/50+')'}/>
  })}</g>
  <path fill="#123f44" d="M0 189L720 263l720-74v230H0Z"/>
  <path d="M633 81q7-2 12 4 2-7 10-9m-62 21q5-1 9 3 2-5 8-6m71 5q6 0 10 4 4-6 9-6" fill="none" stroke="#143b40" strokeLinecap="round"/>
  <g fill="none" stroke="#102f34">
   {[110,510,910,1310].map(x=><g key={x} transform={'translate('+x+' 124)'}>
    <use href="#mast"/><path d="M-26 30q200 53 400 0M43 30q200 30 400 0"/>
   </g>)}
   <path d="M0 170L84 154M0 164L153 154M0 185H1440"/>
  </g>
 </svg>
}

function Chassis(){
 return <svg className="chassis" viewBox="0 0 340 27" aria-hidden>
  <path d="M0 0h340v6H0zm101 6h138v14H101z" fill="#091c20"/>
  {[35,73,267,305].map(x=><g key={x}>
   <circle cx={x} cy="14" r="12" fill="#07171b" stroke="#6a8382"/>
   <circle className="rim" cx={x} cy="14" r="8" fill="none" stroke="#628083" strokeDasharray="4 8.57"/>
   <circle cx={x} cy="14" r="5" fill="#486468"/>
  </g>)}
  <path d="M28 10h52v6H28zm232 0h52v6h-52z" fill="#2e4b50"/>
 </svg>
}

function Engine(){
 return <div className="engineCar" aria-hidden>
  <svg viewBox="0 0 340 130">
   <path fill="none" stroke="#112e31" style={{strokeWidth:4}} d="M247 32l-43-19 37-11h-20 42M98 25V14h72v11"/>
   <path fill="#132d32" d="M12 117v-36l39-56q6-8 22-8h249l11 18v82z"/>
   <path fill="#b55337" d="M12 108V81l37-53h284v80z"/>
   <path fill="#f2deb4" d="M12 81h80l66-32h175v9H159L93 90H12z"/>
   <path fill="#0a282e" d="M28 70l26-37h30v37zm68-37h25v24L96 69zm166 0h37v64h-37z"/>
   <path fill="#9bcbc8" d="M34 66l22-30h16L48 66zm66-29h16l-16 17zm167 0h26v23h-26z"/>
   <path fill="#203b3d" d="M8 99h326v14H8zm139-30h97v4h-97zm0 9h97v4h-97zm0 9h97v4h-97z"/>
   <path fill="#ffedab" className="headlight" d="M12 79h17v9H12z"/>
   <text x="165" y="44" fontSize="12" fontWeight="700" fill="#fff3d6">DDC  •  026</text>
  </svg>
  <Chassis/>
 </div>
}

export default function ProjectTrain(){
 const root=useRef<HTMLDivElement>(null)
 const start=useRef<number|null>(null)
 const swiped=useRef(false)
 const [index,setIndex]=useState(0)
 const [running,play]=useState(false)
 const [visible,show]=useState(false)
 const [arrived,arrive]=useState(false)
 const [parked,park]=useState(false)
 const [hover,hold]=useState(false)
 const item=projects[index]
 const count=projects.length
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>play(!motion.matches)
  sync()
  motion.addEventListener('change',sync)
  const observer=new IntersectionObserver(([entry])=>{
   show(entry.intersectionRatio>=.25)
   if(entry.intersectionRatio>=.25)arrive(true)
  },{threshold:[0,.25]})
  observer.observe(root.current!)
  return ()=>{observer.disconnect();motion.removeEventListener('change',sync)}
 },[])
 useEffect(()=>{
  if(!visible||!running||hover)return
  const timer=setInterval(()=>setIndex(i=>(i+1)%count),5200)
  return ()=>clearInterval(timer)
 },[count,visible,running,hover])
 function select(i:number){
  park(true)
  play(false)
  setIndex((i+count)%count)
 }
 return <div className="expressLine" ref={root} role="region" aria-label="Project train" aria-roledescription="carousel"
  onKeyDown={e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    const next=(index+(e.key==="ArrowLeft"?-1:1)+count)%count
    select(next)
    if((e.target as HTMLElement).matches(".coach"))root.current?.querySelectorAll<HTMLButtonElement>(".coach")[next].focus({preventScroll:true})
   }
  }}>
  <div className="stationHead">
   <small><TrainFront/> Deep Express</small>
   <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github/> @{profile.githubHandle} <ArrowUpRight/></a>
  </div>
  <div className="panorama" onPointerEnter={e=>{if(e.pointerType==="mouse")hold(true)}} onPointerLeave={()=>hold(false)}
   onClickCapture={e=>{if(swiped.current){e.stopPropagation();swiped.current=false}}}
   onPointerDown={()=>{swiped.current=false}}
   onTouchStart={e=>{start.current=e.touches[0].clientX}}
   onTouchEnd={e=>{
    if(start.current===null)return
    const distance=start.current-e.changedTouches[0].clientX
    if(Math.abs(distance)>45){swiped.current=true;select(index+Math.sign(distance))}
    start.current=null
   }}>
   <Valley/>
   <div className="destination">New Delhi <span>→</span> Guwahati</div>
   <div className="trackBed"/>
   <div className="consist" data-arrived={arrived&&!parked} onAnimationEnd={e=>{if(e.animationName==="enterPlatform")park(true)}} data-running={running} style={{transform:'translate3d(-'+(index*100)+'%,0,0)'}}>
    <Engine/>
    {projects.map((project,i)=><button key={project.slug} className="coach"
     aria-label={'Select '+project.title} aria-pressed={index===i} tabIndex={index===i?0:-1}
     onClick={()=>select(i)} onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))select(i)}}>
     <span className="windows" aria-hidden>{Array.from({length:8},(_,n)=><i key={n}/>)}</span>
     <span className="coachLabel"><b>{number(i)}</b>{project.slug==='e-yantra'?'e-Yantra Robotics':project.title}</span>
     <Chassis/>
    </button>)}
   </div>
  </div>
  <div className="dispatch">
   <div className="stops">{projects.map((project,i)=><button key={project.slug} title={project.title}
    aria-label={'Go to '+project.title} aria-current={index===i?'step':undefined} onClick={()=>select(i)}>{number(i)}</button>)}</div>
   <div className="drive">
    <button aria-label="Previous carriage" onClick={()=>select(index-1)}><ArrowLeft/></button>
    <button aria-label={running?'Pause train':'Play train'} onClick={()=>{park(true);play(!running)}}>{running?<Pause/>:<Play/>}</button>
    <button aria-label="Next carriage" onClick={()=>select(index+1)}><ArrowRight/></button>
   </div>
  </div>
  <div className="boarding" onPointerEnter={e=>{if(e.pointerType==="mouse")hold(true)}} onPointerLeave={()=>hold(false)} onFocus={()=>play(false)}>
   <div aria-live={running?'off':'polite'}>
    <small>Coach {number(index)} / {count} · {item.field}</small>
    <h3>{item.title}</h3>
    <p>{item.summary}</p>
   </div>
   <div className="ticketLinks">
    {item.url&&<MagneticButton><a href={item.url} target="_blank" rel="noopener noreferrer"><Github/> Repository <ArrowUpRight/></a></MagneticButton>}
    {item.live&&<MagneticButton><a href={item.live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a></MagneticButton>}
    <Link href={'/projects/'+item.slug}>Case study <ArrowUpRight/></Link>
   </div>
  </div>
 </div>
}
