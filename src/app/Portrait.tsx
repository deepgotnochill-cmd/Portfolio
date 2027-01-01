'use client'
import {useEffect,useRef,useState,type PointerEvent} from 'react'
import {Topology} from './Signature'

export default function Portrait(){
 const [state,set]=useState<'idle'|'in'|'out'>('idle'),[run,replay]=useState(0)
 const ref=useRef<HTMLSpanElement>(null)
const train=useRef<SVGGElement>(null),lastRun=useRef(0)
 /* Starts from wherever the train is now, so interrupting never jumps */
 useEffect(()=>{
  const el=train.current
  if(!el||state==='idle')return
  let from=new DOMMatrix(getComputedStyle(el).transform).m41
  if(state==='in'&&(run!==lastRun.current||from>=419))from=-420
  lastRun.current=run
  el.getAnimations().forEach(a=>a.cancel())
  const to=state==='in'?0:420
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('quiet')
  el.style.transform=`translateX(${to}px)`
  if(!still)el.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:state==='in'?1300:800,easing:state==='in'?'cubic-bezier(.22,1,.36,1)':'cubic-bezier(.6,0,.8,.4)'})
 },[state,run])
 function tilt(e?:PointerEvent){
  const el=ref.current
  if(!el||!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return
  if(!e){el.style.transform='';return}
  if(e.pointerType!=='mouse')return
  const r=e.currentTarget.getBoundingClientRect()
  el.style.transform=`perspective(900px) rotateX(${(.5-(e.clientY-r.top)/r.height)*4}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*4}deg)`
 }
 return <div className="portraitStage" data-train={state}>
  <Topology/>
  <button type="button" className="portraitFrame" aria-label="Summon Deep Express" aria-pressed={state==='in'} onClick={()=>set(state==='in'?'out':'in')} onPointerMove={tilt} onPointerLeave={()=>tilt()}>
   <span className="view" ref={ref}>
    <img src="/avatar.png" alt="Deep Datta Chaudhury’s avatar" width={614} height={614} fetchPriority="high" draggable={false}/>
    <svg className="rail" viewBox="0 0 400 70" aria-hidden="true">
     <path d="M0 56Q200 44 400 56" fill="none" stroke="#8CC0EC" strokeWidth="1.5"/>
     <g className="train" ref={train}>
      {/* A signal express: microchip carriages towing a square wave */}
      <path d="M-6 38h14V24h14v14h14V24h14v14h10" fill="none" stroke="#8CC0EC" strokeWidth="2"/>
      {['PID','AI','ESP32'].map((chip,i)=>{const x=68+i*80;return <g key={chip}>
        <path d={`M${x+8} 20v30M${x+22} 20v30M${x+36} 20v30M${x+50} 20v30M${x+64} 20v30`} stroke="#9BB0CB" strokeWidth="3"/>
        <rect x={x} y="24" width="72" height="22" rx="4" fill="#0C1628" stroke="#8CC0EC"/>
        <circle cx={x+8} cy="30" r="2" fill="#EEF3FA"/>
        <text x={x+38} y="39" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#EEF3FA">{chip}</text>
        <path d={`M${x+72} 35h8`} stroke="#8CC0EC" strokeWidth="2"/>
      </g>})}
      <path d="M308 22h14l22 13-22 13h-14z" fill="#3A6D9C" stroke="#EEF3FA"/>
      <path d="M344 35L400 20V50Z" fill="#8CC0EC" opacity=".22"/>
      <path d="M70 54H330" stroke="#8CC0EC" strokeWidth="3" strokeDasharray="2 10" opacity=".7"/>
    </g>
    </svg>
   </span>
  </button>
  <p className="hint">Click portrait · Summon Deep Express</p>
  <p className="route" role="status">{state==='in'&&<>NDLS → GAU <button type="button" onClick={()=>replay(run+1)}>Replay</button></>}</p>
 </div>
}
