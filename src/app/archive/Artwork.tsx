'use client'
import {useEffect,useRef,useState} from 'react'
import Monitor from '../Monitor'
import {projects,profile} from '@/data/portfolio'
import {Play,Pause} from 'lucide-react'

export function Cursor(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const el=ref.current!, root=document.documentElement
  const disc=el.querySelector('i')!, hint=el.querySelector('span')!
  const media=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)')
  let x=0,y=0,tx=0,ty=0,raf=0,last=0
  let portrait:HTMLElement|null=null
  function tick(time:number){
   const ease=1-Math.exp(-Math.min(64,time-last)/55)
   last=time
   x+=(tx-x)*ease
   y+=(ty-y)*ease
   const dx=tx-x,dy=ty-y,distance=Math.hypot(dx,dy)
   const stretch=Math.min(.35,distance/230)
   disc.style.transform=`translate3d(${x}px,${y}px,0) rotate(${Math.atan2(dy,dx)}rad) scale(${1+stretch},${1-stretch*.55})`
   raf=distance>.2?requestAnimationFrame(tick):0
  }
  function resetPortrait(){
   portrait?.style.removeProperty('--lean')
   portrait=null
   hint.hidden=true
  }
  function hide(){
   resetPortrait()
   el.hidden=true
   root.classList.remove('trackingPointer')
   cancelAnimationFrame(raf)
   raf=0
  }
  function move(e:PointerEvent){
   const node=e.target
   if(e.pointerType!=='mouse'||!(node instanceof Element)||node.closest('input,textarea,select,iframe,dialog,[contenteditable=true]')){
    hide()
    return
   }
   tx=e.clientX
   ty=e.clientY
   if(el.hidden){
    x=tx
    y=ty
    el.hidden=false
    root.classList.add('trackingPointer')
   }
   const panel=node.closest<HTMLElement>('.folio,.spotPanel')
   if(panel){
    const r=panel.getBoundingClientRect()
    panel.style.setProperty('--spot',(tx-r.left)+'px '+(ty-r.top)+'px')
   }
   const face=node.closest<HTMLElement>('.scene[data-landscape=false] .persona')
   if(face!==portrait)resetPortrait()
   portrait=face
   if(face){
    const r=face.getBoundingClientRect()
    face.style.setProperty('--lean',((tx-r.left)/r.width-.5)*10+'deg')
    hint.hidden=false
    const left=Math.max(8,Math.min(tx+18,innerWidth-hint.offsetWidth-12))
    hint.style.transform=`translate3d(${left}px,${Math.min(ty+20,innerHeight-44)}px,0)`
   }
   el.classList.toggle('soft',!!face||!!node.closest('.animate-song-marquee button'))
   el.querySelector('b')!.style.transform=`translate3d(${tx}px,${ty}px,0)`
   if(!raf){
    last=performance.now()-16
    tick(performance.now())
   }
  }
  function detach(){
   hide()
   window.removeEventListener('pointermove',move)
   window.removeEventListener('pointerover',move)
   window.removeEventListener('blur',hide)
   root.removeEventListener('pointerleave',hide)
  }
  function sync(){
   detach()
   if(!media.matches)return
   window.addEventListener('pointermove',move,{passive:true})
   window.addEventListener('pointerover',move,{passive:true})
   window.addEventListener('blur',hide)
   root.addEventListener('pointerleave',hide)
  }
  sync()
  media.addEventListener('change',sync)
  return ()=>{detach();media.removeEventListener('change',sync)}
 },[])
 return <div hidden ref={ref} className="inkPointer" aria-hidden><i/><b/><span hidden>Click to reveal the mountain railway</span></div>
}

export function FilesArt(){
 return <svg className="filesArt" aria-hidden viewBox="0 0 440 300" fill="none" stroke="currentColor" strokeWidth="1">
  <defs>
   <pattern id="blueprint" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 2V0H2" stroke="var(--ice)" strokeOpacity=".6"/></pattern>
   <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="var(--ice)" strokeOpacity=".6"/></pattern>
  </defs>
  <rect width="440" height="300" stroke="none" fill="url(#blueprint)"/>
  <path d="M18 35h14m-7-7v14m375 220h14m-7-7v14M20 240L420 40M10 65L430 275" opacity=".38" strokeDasharray="4 4"/>
  {[5,4,3,2,1,0].map(i=><g key={i} transform={'translate(0 '+i*21+')'}>
   <g className="leaf" style={{animationDelay:i*-.26+'s'}}>
    <path d="M65 105L236 19L382 92V99L212 184L65 112Z" fill="var(--bg)"/>
    <path d="M65 105L236 19L382 92L212 177Z" fill={i===2?'var(--rust)':'var(--surface)'}/>
    {i===0?<g transform="matrix(1 -.5 1 .5 65 105)">
     <rect x="7" y="7" width="157" height="132"/>
     <path d="M14 15H75V21H14ZM14 26H48V29H14Z" fill="currentColor"/>
     {Array.from({length:13},(_,j)=><ellipse key={j} cx={68+j*3} cy="75" rx="27" ry="33" transform={'rotate(-30 '+(68+j*3)+' 75)'}/>)}
     <rect x="116" y="116" width="40" height="15" fill="url(#hatch)"/>
     <path d="M14 127H35M145 17h10m-5-5v10"/>
    </g>:<path d="M232 157L363 92L346 83L215 148Z" fill="url(#hatch)"/>}
    <path d="M78 115l18 9m4 2 5 2" strokeWidth="2"/>
   </g>
  </g>)}
 </svg>
}

export function Preview({id}:{id:string}){
 const app=projects.find(item=>item.slug===id)
 if(id==='youtube')return <Monitor title="The Deep Archive">
  <a className="screenPhoto" href={profile.youtube} target="_blank" rel="noopener noreferrer">
   <img src="/deep-archive.jpg" loading="lazy" alt="Watch The Deep Archive on YouTube"/><Play/>
  </a>
 </Monitor>
 if(!app)return null
 return <Monitor title={app.title} url={app.liveUrl} camera={id==='hand-frame-ar-studio'}>
  {app.image&&<a className="screenPhoto" href={app.image} target="_blank" rel="noopener noreferrer">
   <img src={app.image} loading="lazy" decoding="async" alt={id==='e-yantra'?'e-Yantra simulation course in CoppeliaSim':'The Mask Within game artwork'}/>
  </a>}
 </Monitor>
}
export function Tape(){
 const [paused,set]=useState(false)
 const copy='REVLYTH  ✳  BAHIATLAS  ✳  AQUANOVA  ✳  HAND FRAME AR STUDIO  ✳  THE MASK WITHIN  ✳  THE DEEP ARCHIVE  ✳  SMART INDIA HACKATHON  ✳  E-YANTRA IIT BOMBAY  ✳  '
 return <div className="tape" data-paused={paused}>
  <div aria-hidden><span>{copy}</span><span>{copy}</span></div>
  <button aria-label={paused?'Play marquee':'Pause marquee'} onClick={()=>set(!paused)}>{paused?<Play/>:<Pause/>}</button>
 </div>
}
