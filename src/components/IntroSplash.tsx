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
  const timer=setTimeout(end,2100)
  addEventListener('keydown',end)
  return()=>{clearTimeout(timer);removeEventListener('keydown',end);html.style.overflow=before;delete html.dataset.introActive}
 },[on])
 if(!on)return null
 return <div className="dci-root" aria-hidden onClick={()=>set(false)}>
  <div className="introWord">{[...'DEEP'].map((l,i)=><span key={i} style={{animationDelay:`${i*.16}s`}}>{l}</span>)}</div>
  <i className="introLine"/>
  <small>DEEP DATTA CHAUDHURY</small>
 </div>
}
