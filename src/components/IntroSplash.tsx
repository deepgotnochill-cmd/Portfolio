'use client'
import {useEffect,useState} from 'react'
import './IntroSplash.css'

export default function IntroSplash(){
 const [on,set]=useState(true)
 useEffect(()=>{
  if(!on)return
  const html=document.documentElement
  let seen=false
  try{seen=!!sessionStorage.getItem('intro')}catch{}
  if(seen||matchMedia('(prefers-reduced-motion:reduce)').matches){set(false);return}
  const before=html.style.overflow
  html.style.overflow='hidden';html.dataset.introActive='true'
  const end=()=>{try{sessionStorage.setItem('intro','1')}catch{};set(false)}
  const timer=setTimeout(end,3200)
  addEventListener('keydown',end)
  return()=>{clearTimeout(timer);removeEventListener('keydown',end);html.style.overflow=before;delete html.dataset.introActive}
 },[on])
 if(!on)return null
 return <div className="dci-root" aria-hidden onClick={()=>set(false)}>
  <svg viewBox="0 0 800 100" preserveAspectRatio="none"><path pathLength="1" d="M0 50H250l18-34 22 68 24-52 16 18H800"/></svg>
  <div className="introWord">{[...'DEEP'].map((l,i)=><span key={i} style={{animationDelay:`${i*.22+.35}s`}}>{l}</span>)}</div>
  <i className="introLine"/>
  <small>DEEP DATTA CHAUDHURY</small>
 </div>
}
