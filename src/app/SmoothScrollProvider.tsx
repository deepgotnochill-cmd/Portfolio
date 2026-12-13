'use client'
import {useEffect} from 'react'
import Lenis from 'lenis'
import {useReducedMotion} from 'framer-motion'
export default function SmoothScrollProvider(){
 const reduced=useReducedMotion()
 useEffect(()=>{
  if(reduced || matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const instance=new Lenis({autoRaf:false,lerp:0.105,anchors:{offset:-90},prevent:(node:HTMLElement)=>!!node.closest('dialog')})
  let raf=0
  function frame(time:number){instance.raf(time);raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(frame)
  return ()=>{cancelAnimationFrame(raf);instance.destroy()}
 },[reduced])
 return null
}
