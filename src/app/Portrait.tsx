'use client'
import {useEffect,useRef,useState,type PointerEvent} from 'react'
import {Topology} from './Signature'
import SignalExpress from './SignalExpress'

export default function Portrait(){
 const [state,set]=useState<'idle'|'in'|'out'>('idle'),[run,replay]=useState(0)
 const ref=useRef<HTMLSpanElement>(null)
const train=useRef<SVGGElement>(null),lastRun=useRef(0)
 /* Starts from wherever the train is now, so interrupting never jumps */
 useEffect(()=>{
  const el=train.current
  if(!el||state==='idle')return
  const replayed=run!==lastRun.current
  lastRun.current=run
  let from=new DOMMatrix(getComputedStyle(el).transform).m41
  const coming=state==='in',to=coming?0:540
  const fresh=coming&&(replayed||from>=539||from<=-539)
  if(fresh)from=-540
  el.getAnimations().forEach(a=>a.cancel())
  el.style.transform=`translateX(${to}px)`
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('quiet'))return
  const at=(x:number)=>`translateX(${x}px)`
  if(fresh){
   /* headlight creeps in, the train rushes, brakes, settles */
   el.animate([{transform:at(-540),easing:'linear'},{transform:at(-440),offset:.24,easing:'cubic-bezier(.12,.75,.25,1)'},{transform:at(5),offset:.88,easing:'ease-in-out'},{transform:at(0)}],{duration:1900})
  }else if(!coming&&Math.abs(from)<1){
   el.animate([{transform:at(0),easing:'ease-out'},{transform:at(-9),offset:.22,easing:'cubic-bezier(.55,0,.9,.45)'},{transform:at(540)}],{duration:1200})
   el.querySelector('.streaks')?.animate([{opacity:0},{opacity:0,offset:.3},{opacity:.9,offset:.55},{opacity:.9}],{duration:1200})
  }else el.animate([{transform:at(from)},{transform:at(to)}],{duration:900,easing:'cubic-bezier(.4,0,.2,1)'})
 },[state,run])
 /* Loops only run while the card is on screen */
 useEffect(()=>{
  const svg=ref.current?.querySelector('.sx')
  if(!svg)return
  const io=new IntersectionObserver(([e])=>svg.toggleAttribute('data-seen',e.isIntersecting))
  io.observe(svg)
  return ()=>io.disconnect()
 },[])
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
    <img src="/deep.jpg" alt="Deep Datta Chaudhury" width={1000} height={1050} fetchPriority="high" draggable={false}/>
    <i className="grade" aria-hidden="true"/>
    <SignalExpress train={train} state={state}/>
   </span>
  </button>
  <p className="hint">Click portrait · Summon Deep Express</p>
  <p className="route" role="status">{state==='in'&&<>NDLS → GAU <button type="button" onClick={()=>replay(run+1)}>Replay</button></>}</p>
 </div>
}
