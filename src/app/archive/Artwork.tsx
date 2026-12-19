'use client'
import {useEffect,useRef,useState} from 'react'
import Monitor from '../Monitor'
import {projects,profile} from '@/data/portfolio'
import {Play,Pause} from 'lucide-react'

export function Cursor(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const el=ref.current!,media=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)')
  let x=0,y=0,tx=0,ty=0,raf=0
  function tick(){
   x+=(tx-x)*.23;y+=(ty-y)*.23
   el.style.transform='translate3d('+x+'px,'+y+'px,0)'
   raf=Math.abs(x-tx)+Math.abs(y-ty)>.2?requestAnimationFrame(tick):0
  }
  function hide(){el.hidden=true;cancelAnimationFrame(raf);raf=0}
  function move(e:PointerEvent){
   if(!media.matches||e.pointerType==='touch'){hide();return}
   const panel=(e.target as Element).closest<HTMLElement>('.folio,.spotPanel')
   if(panel){const r=panel.getBoundingClientRect();panel.style.setProperty('--mx',(e.clientX-r.left)+'px');panel.style.setProperty('--my',(e.clientY-r.top)+'px')}
   const target=(e.target as Element).closest('button,a,input,.folio')
   tx=e.clientX;ty=e.clientY
   if(target){
    const r=target.getBoundingClientRect()
    if(r.width<220){tx+=(r.left+r.width/2-tx)*.12;ty+=(r.top+r.height/2-ty)*.12}
   }
   if(el.hidden){x=tx;y=ty}
   el.hidden=false;el.classList.toggle('over',!!target)
   if(!raf)tick()
  }
  function detach(){
   hide()
   window.removeEventListener('pointermove',move)
   document.documentElement.removeEventListener('pointerleave',hide)
  }
  function sync(){
   detach()
   if(!media.matches)return
   window.addEventListener('pointermove',move,{passive:true})
   document.documentElement.addEventListener('pointerleave',hide)
  }
  sync()
  media.addEventListener('change',sync)
  return ()=>{detach();media.removeEventListener('change',sync)}
 },[])
 return <div hidden ref={ref} className="arcCursor" aria-hidden><i/></div>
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
