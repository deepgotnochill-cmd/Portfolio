'use client'
import {useEffect,useRef,useState} from 'react'
import './IntroSplash.css'

export default function IntroSplash(){
 const [on,set]=useState(true)
 const root=useRef<HTMLDivElement>(null)
 /* Plays on every full page load. The CSS exit animation is the only clock. */
 useEffect(()=>{
  const el=root.current
  if(!on||!el)return
  const html=document.documentElement,before=html.style.overflow
  let quiet=false,live=true,timer:ReturnType<typeof setTimeout>|undefined
  try{quiet=localStorage.getItem('quiet')==='true'}catch{}
  if(quiet)el.classList.add('short')
  history.scrollRestoration='manual'
  if(!location.hash)scrollTo(0,0)
  html.style.overflow='hidden';html.dataset.introActive='true'
  /* The hero starts entering as the shutter starts opening */
  const open=()=>{delete html.dataset.introActive;html.style.overflow=before}
  const exit=el.getAnimations().find(a=>/intro(Out|Fade)/.test((a as CSSAnimation).animationName))
  if(exit){
   timer=setTimeout(open,Math.max(0,Number(exit.effect?.getTiming().delay)-Number(exit.currentTime)))
   exit.finished.then(()=>{if(live)set(false)}).catch(()=>{})
  }else set(false)
  const skip=()=>set(false)
  addEventListener('keydown',skip)
  return()=>{live=false;clearTimeout(timer);removeEventListener('keydown',skip);open()}
 },[on])
 if(!on)return null
 return <div ref={root} className="dci-root" data-lenis-prevent aria-hidden onClick={()=>set(false)}>
  <svg viewBox="0 0 800 100" preserveAspectRatio="none"><path pathLength="1" d="M0 50H250l18-34 22 68 24-52 16 18H800"/></svg>
  <div className="introWord">{[...'DEEP'].map((l,i)=><span key={i} style={{animationDelay:`${i*.22+.35}s`}}>{l}</span>)}</div>
  <i className="introLine"/>
  <small>DEEP DATTA CHAUDHURY</small>
 </div>
}
