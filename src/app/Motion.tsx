'use client'
import './motion.css'
import {useContext,useEffect} from 'react'
import {Preferences} from './Signal'

const ease='cubic-bezier(.16,1,.3,1)'
export default function Motion(){
 const quiet=useContext(Preferences)
 useEffect(()=>{
  const hero=document.querySelector<HTMLElement>('.hero')
  if(!hero||quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const html=document.documentElement,fine=matchMedia('(pointer:fine)').matches
  const ac=new AbortController(),on={signal:ac.signal,passive:true}
  const letters=Array.from(hero.querySelectorAll<HTMLElement>('.cipher'))
  const deep=letters.slice(0,4)
  const stage=hero.querySelector<HTMLElement>('.portraitFrame')
  const copy=hero.querySelector<HTMLElement>('.copy')
  const runs:Animation[]=[]

  /* Entrance, held until the intro splash lifts */
  const enter=()=>{
   pop()
   letters.forEach((l,i)=>runs.push(l.animate(
    [{translate:i<4?`${(i-1.5)*.18}em .7em`:'0 .7em',clipPath:'inset(0 0 100% 0)'},{translate:'0 0',clipPath:'inset(-15% -10% -15% -10%)'}],
    {duration:i<4?1300:900,delay:i<4?i*90:320+i*28,easing:ease,fill:'backwards'})))
   deep.forEach((l,i)=>runs.push(l.animate([{color:'#8CC0EC'},{color:'#8CC0EC',offset:.5},{color:getComputedStyle(l).color}],{duration:1900,delay:i*90,fill:'backwards'})))
   hero.querySelectorAll('.heroStudy,.byline,.introLinks').forEach((n,i)=>runs.push(n.animate(
    [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(-20% -5% -20% 0)'}],{duration:1000,delay:750+i*140,easing:ease,fill:'backwards'})))
  }
  const pop=()=>document.querySelectorAll('header>*,.portraitStage,.hero .baseline').forEach((n,i)=>runs.push(n.animate([{opacity:0,scale:'.86'},{opacity:1,scale:'1'}],{duration:800,delay:250+i*110,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'})))
  let waiting:MutationObserver|undefined
  const first=requestAnimationFrame(()=>{
   if(!html.dataset.introActive)return enter()
   letters.forEach(l=>l.style.opacity='0')
   waiting=new MutationObserver(()=>{if(!html.dataset.introActive){waiting!.disconnect();letters.forEach(l=>l.style.opacity='');enter()}})
   waiting.observe(html,{attributeFilter:['data-intro-active']})
  })

  let px=-999,py=-999
  /* Depth and the DEEP signature answer the pointer; touch gets the tap */
  const point=(e:PointerEvent)=>{
   const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top
   if(!fine)return
   const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
   if(stage)stage.style.translate=`${x*-18}px ${y*-12}px`
   if(copy)copy.style.translate=`${x*8}px ${y*5}px`
   deep.forEach(l=>{const b=l.getBoundingClientRect();const n=Math.max(0,1-Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)/220);l.style.translate=`0 ${-n*14}px`})
  }
  const leave=()=>{px=py=-999;[stage,copy,...deep].forEach(n=>{if(n)n.style.translate=''})}
  hero.addEventListener('pointermove',point,on)
  hero.addEventListener('pointerdown',point,on)
  hero.addEventListener('pointerleave',leave,on)

  /* Hero sinks back as the page moves on */
  const layers=[copy,hero.querySelector<HTMLElement>('.portraitStage')]
  let tick=0
  const sink=()=>{
   tick=0
   const q=Math.min(1,scrollY/(hero.offsetHeight*.85))
   layers.forEach((n,i)=>{if(n){n.style.transform=q?`translate3d(0,${q*(i?60:130)}px,0) scale(${1-q*.08})`:'';n.style.opacity=q?String(1-q*.85):''}})
  }
  addEventListener('scroll',()=>{tick||=requestAnimationFrame(sink)},on);sink()

  /* Deep Express only animates while it can be seen */
  const express=document.querySelector<HTMLElement>('.expressLine')
  const idle=new IntersectionObserver(([e])=>express?.toggleAttribute('data-off',!e.isIntersecting))
  if(express)idle.observe(express)

  return()=>{
   idle.disconnect();express?.removeAttribute('data-off')
   cancelAnimationFrame(tick);layers.forEach(n=>{if(n){n.style.transform='';n.style.opacity=''}})
   ac.abort();leave();waiting?.disconnect();
   cancelAnimationFrame(first);void px;void py
   runs.forEach(a=>a.cancel());letters.forEach(l=>l.style.opacity='')
  }
 },[quiet])
 return null
}
