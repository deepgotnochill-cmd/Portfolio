'use client'
import {useEffect,useRef,useState} from 'react'
import './nervous.css'

const stops=[['content','Home'],['about','About'],['work','Work'],['journey','Journey'],['now','Now'],['beyond','Beyond'],['contact','Contact']]

/* Content can grow while scrolling past it, so check the landing and correct it */
function travel(id:string){
 const el=document.getElementById(id)
 if(!el)return
 const behavior=matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'
 let tries=3
 const land=()=>{if(tries-->0&&Math.abs(el.getBoundingClientRect().top-100)>40){addEventListener('scrollend',land,{once:true});el.scrollIntoView({behavior})}}
 el.scrollIntoView({behavior});addEventListener('scrollend',land,{once:true})
}

/* The left rail: a spinal column that shows where you are and takes you anywhere */
function Spine(){
 const rail=useRef<HTMLElement>(null),[active,setActive]=useState(0)
 useEffect(()=>{
  let raf=0,was=0,tops:number[]=[],height=1
  const measure=()=>{tops=stops.map(([id])=>{const n=document.getElementById(id);return n?n.getBoundingClientRect().top+scrollY:0});height=document.documentElement.scrollHeight}
  const paint=()=>{
   raf=0
   const el=rail.current!,y=scrollY+innerHeight*.45
   let i=0;tops.forEach((t,k)=>{if(k&&t&&t<=y)i=k})
   const end=tops[i+1]??height,from=i?tops[i]:innerHeight*.45
   const pos=Math.min(1,(i+Math.max(0,Math.min(1,(y-from)/Math.max(1,end-from))))/(stops.length-1))
   el.style.setProperty('--at',String(pos))
   if(i!==was){was=i;setActive(i);dispatchEvent(new CustomEvent('nerve-burst',{detail:i}))}
  }
  let rest:ReturnType<typeof setTimeout>
  const crackle=()=>{const el=rail.current!;el.dataset.moving='true';clearTimeout(rest);rest=setTimeout(()=>{el.dataset.moving='false'},180)}
  addEventListener('scroll',crackle,{passive:true})
  const ask=()=>{raf||=requestAnimationFrame(paint)}
  const grown=new ResizeObserver(()=>{measure();ask()});grown.observe(document.body)
  addEventListener('scroll',ask,{passive:true})
  return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',ask);grown.disconnect();removeEventListener('scroll',crackle);clearTimeout(rest)}
 },[])
 return <nav ref={rail} className="spine" aria-label="Page sections">
  <i className="cord"/><i className="charge"/><i className="head"/>
  {stops.map(([id,label],i)=><button type="button" key={id} style={{top:`${i/(stops.length-1)*100}%`}} aria-current={i===active||undefined} aria-label={label}
   onClick={()=>travel(id)}>
   <span key={i===active?'on':'off'}>{label}</span></button>)}
 </nav>
}

export default function Nervous(){return <Spine/>}
