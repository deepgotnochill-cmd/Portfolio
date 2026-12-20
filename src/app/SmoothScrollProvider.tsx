'use client'
import {useEffect} from 'react'
import Lenis from 'lenis'
import {useReducedMotion} from 'framer-motion'
export default function SmoothScrollProvider(){
 const reduced=useReducedMotion()
 useEffect(()=>{
  if(reduced || matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const options={autoRaf:false,lerp:0.08,smoothWheel:true,wheelMultiplier:0.9,anchors:{offset:-90},prevent:(node:HTMLElement)=>!!node.closest('dialog')}
  const instance=new Lenis(options) as Lenis & {stop():void;start():void}
  function sync(){if(document.documentElement.dataset.intro)instance.stop();else instance.start()}
  window.addEventListener('intro-scroll',sync)
  sync()
  let raf=0
  function frame(time:number){instance.raf(time);raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(frame)
  return ()=>{window.removeEventListener('intro-scroll',sync);cancelAnimationFrame(raf);instance.destroy()}
 },[reduced])
 return null
}
