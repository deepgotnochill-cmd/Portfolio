'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'

export default function TrainIntroPreloader(){
 const path=usePathname()
 const [on,set]=useState(false)
 useEffect(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  if(reduce.matches)return
  try{
   if(sessionStorage.getItem('express-26'))return
   sessionStorage.setItem('express-26','1')
  }catch{return}
  set(true)
  const finish=()=>set(false)
  const timer=setTimeout(finish,1850)
  reduce.addEventListener('change',finish)
  return ()=>{clearTimeout(timer);reduce.removeEventListener('change',finish);set(false)}
 },[])
 return on?<div className="express" aria-hidden>
  <div className="trainName">DEEP DATTA CHAUDHURY</div>
  <div className="rail"/>
  <svg className="engine" viewBox="0 0 600 80" fill="currentColor">
   <path d="M510 52L600 29V68L510 58Z" fill="var(--rust)"/>
   <path d="M0 32H135M20 42H122M60 60H116M45 70H150" stroke="var(--cyan)" strokeWidth="3"/>
   <path d="M130 18H415Q446 18 476 37L517 61Q520 70 479 70H130Z"/>
   <path d="M128 29H432Q446 29 472 46H128Z" fill="var(--bg)"/>
   <path d="M130 56H495L507 63H130Z" fill="var(--cyan)"/>
   <path d="M145 37H420" stroke="currentColor" strokeWidth="10" strokeDasharray="18 8"/>
   <path d="M233 18V70M342 18V70" stroke="var(--bg)" strokeWidth="4"/>
   <path d="M140 74H478" stroke="currentColor" strokeWidth="6" strokeDasharray="28 60"/>
  </svg>
  <small>Express // New Delhi ↔ Siliguri · {path==='/archive'?'Archive':'Portfolio'} 2026</small>
 </div>:null
}
