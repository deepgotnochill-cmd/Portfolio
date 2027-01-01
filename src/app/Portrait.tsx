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
      <path d="M322 32L400 18V54Z" fill="#8CC0EC" opacity=".18"/>
      <path d="M70 22H296Q320 26 326 46H70Z" fill="#101E36" stroke="#8CC0EC"/>
      {[84,112,140,168,196,224,252,280].map(x=><rect key={x} x={x} y="29" width="18" height="8" rx="2" fill="#EEF3FA"/>)}
      {[96,130,262,296].map(x=><circle key={x} cx={x} cy="49" r="4" fill="#4D84B5"/>)}
     </g>
    </svg>
   </span>
  </button>
  <p className="hint">Click portrait · Summon Deep Express</p>
  <p className="route" role="status">{state==='in'&&<>NDLS → GAU <button type="button" onClick={()=>replay(run+1)}>Replay</button></>}</p>
 </div>
}
