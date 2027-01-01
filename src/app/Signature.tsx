'use client'
import './signature.css'
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react'
import './bench.css'
import Link from 'next/link'
import {interests,projects,skills} from '@/data/portfolio'

export function Topology(){
 const ref=useRef<HTMLDivElement>(null)
 function tilt(e?:PointerEvent){
  const el=ref.current
  if(!el||!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches||document.documentElement.classList.contains('quiet'))return
  const r=el.getBoundingClientRect()
  el.style.transform=e?`perspective(900px) rotateX(${(.5-(e.clientY-r.top)/r.height)*6}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg)`:''
 }
 return <div className="topology" ref={ref} onPointerMove={tilt} onPointerLeave={()=>tilt()}>
  <svg viewBox="0 0 400 400" role="img" aria-label="Rail topology from New Delhi to Guwahati" fill="none" stroke="#060B14">
   <g className="orbit"><circle cx="200" cy="200" r="168" strokeDasharray="1 10" strokeWidth="7"/></g>
   <ellipse cx="200" cy="200" rx="150" ry="66" transform="rotate(-28 200 200)" opacity=".35"/>
   <ellipse cx="200" cy="200" rx="118" ry="52" transform="rotate(38 200 200)" opacity=".35"/>
   {[0,14,28].map(d=><path key={d} className="flow" d={`M62 ${112+d}C150 ${60+d} 160 ${250+d} 238 ${214+d}S300 ${280+d} 338 ${270+d}`} stroke="#8CC0EC"/>)}
   <g fill="#EEF3FA"><circle cx="62" cy="126" r="6"/><circle cx="338" cy="284" r="6"/></g>
   <circle cx="238" cy="228" r="9" fill="#3A6D9C" stroke="none"/>
   <g fill="#060B14" stroke="none" fontSize="11" fontFamily="monospace"><text x="48" y="106">NDLS</text><text x="325" y="312">GAU</text></g>
  </svg>
 </div>
}

const diff={'Commit A':['const ref = "main"','return explain(repo, ref)'],'Commit B':['const ref = commit.sha','return explain(repo, ref)'],'AI Explanation':['const ref = commit.sha','The explanation now cites one fixed revision.']}
const ledger=['Entry','Integer paise','Storage','Charts']
const acts=[
 {slug:'revlyth',name:'Revlyth',claim:'Every explanation, pinned to a commit.'},
 {slug:'bahi-atlas',name:'BahiAtlas',claim:'Money, counted in whole paise.'},
 {slug:'aquanova',name:'AquaNova',claim:'Find the leak in the flow.'}
]
export function Lab(){
 const [tab,setTab]=useState(0),[view,setView]=useState<keyof typeof diff>('Commit A'),[node,setNode]=useState(0),[leak,setLeak]=useState(false),[seen,setSeen]=useState(false)
 const ref=useRef<HTMLDivElement>(null)
 const act=acts[tab],data=projects.find(x=>x.slug===act.slug)!,bahi=projects.find(x=>x.slug==='bahi-atlas')!
 useEffect(()=>{
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setSeen(true);io.disconnect()}})
  io.observe(ref.current!)
  return ()=>io.disconnect()
 },[])
 return <div className="lab bench" ref={ref} data-in={seen||undefined} data-act={act.slug}>
  <div className="benchTabs" role="group" aria-label="Choose a project">{acts.map((x,i)=><button type="button" key={x.slug} aria-pressed={i===tab} onClick={()=>setTab(i)}>
   <strong>{x.name}</strong><span>{projects.find(p=>p.slug===x.slug)?.field}</span>
  </button>)}</div>
  <div className="benchStage" key={act.slug}>
   <div className="benchHead"><h3>{act.claim}</h3><Link href={'/projects/'+data.slug}>Read the {act.name} case study ↗</Link></div>
   {tab===0&&<div className="editor">
    <div className="commits">{(Object.keys(diff) as (keyof typeof diff)[]).map(x=><button type="button" key={x} aria-pressed={x===view} onClick={()=>setView(x)}>{x}</button>)}</div>
    <pre key={view}>{diff[view].map((line,i)=><code key={line} data-changed={view!=='Commit A'&&i===(view==='AI Explanation'?1:0)}>{line}</code>)}</pre>
    <small>Illustrative example, not live repository output.</small>
   </div>}
   {tab===1&&<div className="ledger">
    <ol style={{'--at':node/(ledger.length-1)} as CSSProperties}>{ledger.map((x,i)=><li key={x} data-done={i<=node}>
     <button type="button" aria-pressed={i===node} onClick={()=>setNode(i)}><i>{i+1}</i>{x}</button></li>)}</ol>
    <p className="readout" key={node} aria-live="polite">{bahi.architecture[node]}</p>
   </div>}
   {tab===2&&<div className="pipeline" data-leak={leak}>
    <svg viewBox="0 0 800 190" role="img" aria-label={leak?'Leak detected':'Flow normal'} fill="none">
     <path className="pipe" d="M0 70H800"/>
     <path className="water" d={leak?'M0 70H400':'M0 70H800'}/>
     {leak&&<><path className="water dim" d="M400 70H800"/><path className="water spill" d="M400 84C400 120 380 140 366 180M400 84V184M400 84C400 120 420 140 434 180"/></>}
     {[150,400,650].map(x=><g key={x} className="sensor" data-hot={leak&&x===400}><circle className="ping" cx={x} cy="70" r="24"/><circle cx={x} cy="70" r="22"/><circle cx={x} cy="70" r="6"/></g>)}
    </svg>
    <div><button type="button" className="valve" aria-pressed={leak} onClick={()=>setLeak(!leak)}>{leak?'Close leak valve':'Open leak valve'}</button>
    <p className="readout" role="status">{leak?'Simulated leak between the upstream and downstream sensors.':'Simulated flow is normal.'}</p></div>
   </div>}
  </div>
 </div>
}

const rows=[['AI and machine learning',skills['AI & vision']],['Full-stack engineering',skills['Frontend & 3D']],['Robotics',skills['Hardware & robotics']],...interests.filter(x=>x[0]!=='Gaming').map(x=>[x[0],`${x[1]}. ${x[3]}`])]
export function Capabilities(){
 const [open,set]=useState('')
 return <ul className="capabilities">{rows.map(([name,body])=><li key={name}><button type="button" aria-expanded={open===name} onClick={()=>set(open===name?'':name)}>{name}</button><p>{body}</p></li>)}</ul>
}

export function Polish(){
 useEffect(()=>{
  const html=document.documentElement
  if(CSS.supports('animation-timeline: view()')||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  html.classList.add('js-scroll')
  const seen=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}}))
  document.querySelectorAll('.heading').forEach(x=>seen.observe(x))
  let frame=0
  const draw=()=>{frame=0;html.style.setProperty('--p',String(scrollY/Math.max(1,html.scrollHeight-innerHeight)))}
  const scroll=()=>{frame||=requestAnimationFrame(draw)}
  addEventListener('scroll',scroll,{passive:true});draw()
  return()=>{removeEventListener('scroll',scroll);cancelAnimationFrame(frame);seen.disconnect();html.classList.remove('js-scroll');html.style.removeProperty('--p')}
 },[])
 useEffect(()=>{
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  const move=(e:globalThis.PointerEvent)=>{
   const card=(e.target as Element).closest<HTMLElement>('.lab,.capabilities li,.current>a,.degrees article')
   if(!card)return
   const r=card.getBoundingClientRect()
   card.style.setProperty('--mx',e.clientX-r.left+'px');card.style.setProperty('--my',e.clientY-r.top+'px')
  }
  addEventListener('pointermove',move,{passive:true})
  return()=>removeEventListener('pointermove',move)
 },[])
 return null
}
