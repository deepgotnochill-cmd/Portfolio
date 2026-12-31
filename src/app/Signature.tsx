'use client'
import './signature.css'
import {useEffect,useRef,useState,type PointerEvent} from 'react'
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
export function Lab(){
 const [tab,setTab]=useState('Revlyth'),[view,setView]=useState<keyof typeof diff>('Commit A'),[node,setNode]=useState(0),[leak,setLeak]=useState(false)
 const bahi=projects.find(x=>x.slug==='bahi-atlas')!
 const pick=(list:string[],value:string,set:(v:string)=>void)=><div className="labTabs">{list.map(x=><button type="button" key={x} aria-pressed={x===value} onClick={()=>set(x)}>{x}</button>)}</div>
 return <div className="lab">
  {pick(['Revlyth','BahiAtlas','AquaNova'],tab,setTab)}
  <div className="labStage" key={tab}>
   {tab==='Revlyth'&&<>{pick(Object.keys(diff),view,v=>setView(v as keyof typeof diff))}
    <pre>{diff[view].map((line,i)=><code key={view+i} data-changed={i===(view==='AI Explanation'?1:0)&&view!=='Commit A'}>{line}</code>)}</pre><small>Illustrative example, not live repository output.</small></>}
   {tab==='BahiAtlas'&&<>{pick(ledger,ledger[node],v=>setNode(ledger.indexOf(v)))}
    <svg viewBox="0 0 400 70" aria-hidden="true"><path d="M20 35H380" stroke="#9BB0CB"/>{ledger.map((x,i)=><circle key={x} cx={20+i*120} cy="35" r={i===node?13:7} fill={i===node?'#3A6D9C':'#060B14'} stroke="#8CC0EC"/>)}</svg>
    <p>{bahi.architecture[node]}</p></>}
   {tab==='AquaNova'&&<><svg viewBox="0 0 400 110" role="img" aria-label={leak?'Leak detected':'Flow normal'} fill="none">
     <path d="M10 45H390" stroke="#9BB0CB" strokeWidth="14" opacity=".25"/><path className="flow" d={leak?'M10 45H200':'M10 45H390'} stroke="#8CC0EC" strokeWidth="4"/>
     {leak&&<path className="flow" d="M200 45V105" stroke="#3A6D9C" strokeWidth="5"/>}
     {[80,200,320].map(x=><circle key={x} cx={x} cy="45" r="11" fill={leak&&x===200?'#3A6D9C':'#060B14'} stroke="#9BB0CB"/>)}
    </svg>
    <button type="button" className="valve" aria-pressed={leak} onClick={()=>setLeak(!leak)}>{leak?'Close leak valve':'Open leak valve'}</button>
    <p role="status" data-leak={leak}>{leak?'Simulated leak between the upstream and downstream sensors.':'Simulated flow is normal.'}</p></>}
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
