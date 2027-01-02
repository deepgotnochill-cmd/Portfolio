'use client'
import {useEffect,useRef,useState} from 'react'
import Monitor from './Monitor'
import {projects} from '@/data/portfolio'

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
   const action=node.closest('a[href^="/projects/"],.expandArea,button[aria-label^="Copy"]')
   hint.hidden=!face&&!action
   if(face||action){
    hint.textContent=face?'Reveal the mountain railway':action?.matches('button[aria-label^="Copy"]')?'Copy':'View'
    hint.style.transform='translate3d('+Math.max(8,Math.min(tx+18,innerWidth-hint.offsetWidth-12))+'px,'+Math.min(ty+20,innerHeight-44)+'px,0)'
   }
   if(face){
    const r=face.getBoundingClientRect()
    face.style.setProperty('--lean',((tx-r.left)/r.width-.5)*10+'deg')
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

export function Preview({id}:{id:string}){
 const app=projects.find(item=>item.slug===id)
 if(!app)return null
 return <Monitor title={app.title} url={app.liveUrl||app.live} camera={id==='hand-frame-ar-studio'}>
  {app.image&&<a className="screenPhoto" href={app.image} target="_blank" rel="noopener noreferrer">
   <img src={app.image} loading="lazy" decoding="async" alt={id==='e-yantra'?'e-Yantra simulation course in CoppeliaSim':'The Mask Within game artwork'}/>
  </a>}
 </Monitor>
}
