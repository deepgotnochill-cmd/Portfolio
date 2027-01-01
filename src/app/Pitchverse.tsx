'use client'
import {useContext,useEffect,useRef,type CSSProperties} from 'react'
import {profile} from '@/data/portfolio'
import {Preferences} from './Signal'
import './pitchverse.css'

/* Three shots, one push-in: the room, the stage, the speaker */
const shots=[
 {src:'hall',focus:'50% 60%',slate:'26 December 2026 · IIT Guwahati',line:'One screen lit the room.',alt:'A dark auditorium with Deep at the lectern under a screen reading Revlyth'},
 {src:'stage',focus:'43% 65%',slate:'Pitchverse · Team NYIVERSE',line:'On it: Revlyth.',alt:'Deep presenting Revlyth on stage at AI Confluence 2026'},
 {src:'mic',focus:'57% 52%',slate:'AI Confluence 2026',line:'And I had the mic.',alt:'Deep speaking into a microphone at the IIT Guwahati lectern'}
]
export default function Pitchverse(){
 const film=useRef<HTMLDivElement>(null),quiet=useContext(Preferences)
 useEffect(()=>{
  const el=film.current!
  if(quiet||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  el.dataset.live='true'
  let frame=0
  const draw=()=>{frame=0;const r=el.getBoundingClientRect();el.style.setProperty('--p',String(Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))))}
  const ask=()=>{frame||=requestAnimationFrame(draw)}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw()
  return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',ask);removeEventListener('resize',ask);delete el.dataset.live}
 },[quiet])
 return <div className="pitch" id="pitchverse" role="region" aria-label="Pitching Revlyth at Pitchverse">
  <div className="film" ref={film}><div className="reel">
   {shots.map((s,i)=><figure key={s.src} className={'shot shot'+i}>
    <img src={'/pitchverse/'+s.src+'.jpg'} alt={s.alt} loading="lazy" style={{'--focus':s.focus} as CSSProperties}/>
    <figcaption><small>{s.slate}</small><strong>{s.line}</strong></figcaption>
   </figure>)}
   <i className="timeline" aria-hidden/>
  </div></div>
  <div className="after">
   <figure><div><img src="/pitchverse/mentor.jpg" alt="Deep with Prof. Hemant B. Kaushik on the IIT Guwahati campus" loading="lazy"/></div>
    <figcaption>With Prof. Hemant B. Kaushik, Dean, Outreach Education &amp; Skilling.</figcaption></figure>
   <a href={profile.youtube} target="_blank" rel="noopener noreferrer"><div><img src="/pitchverse/thumb.jpg" alt="Video thumbnail: I pitched Revlyth at Pitchverse" loading="lazy"/></div>
    <span>The story on my YouTube channel ↗</span></a>
  </div>
 </div>
}
