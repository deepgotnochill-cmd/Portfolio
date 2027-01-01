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
 const root=useRef<HTMLDivElement>(null),quiet=useContext(Preferences)
 /* Each pinned scene gets its own 0–1 scroll progress as --p */
 useEffect(()=>{
  if(quiet||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const scenes=Array.from(root.current!.querySelectorAll<HTMLElement>('.film,.honour'))
  scenes.forEach(el=>el.dataset.live='true')
  let frame=0
  const draw=()=>{frame=0;scenes.forEach(el=>{const r=el.getBoundingClientRect();el.style.setProperty('--p',String(Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))))})}
  const ask=()=>{frame||=requestAnimationFrame(draw)}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw()
  return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',ask);removeEventListener('resize',ask);scenes.forEach(el=>delete el.dataset.live)}
 },[quiet])
 return <div ref={root} className="pitch" id="pitchverse" role="region" aria-label="Pitching Revlyth at Pitchverse">
  <div className="film"><div className="reel">
   {shots.map((s,i)=><figure key={s.src} className={'shot shot'+i}>
    <img src={'/pitchverse/'+s.src+'.jpg'} alt={s.alt} loading="lazy" style={{'--focus':s.focus} as CSSProperties}/>
    <figcaption><small>{s.slate}</small><strong>{s.line}</strong></figcaption>
   </figure>)}
   <i className="timeline" aria-hidden/>
  </div></div>
  <div className="honour"><div className="podium">
   <b className="drift" aria-hidden>IIT GUWAHATI · IIT GUWAHATI</b>
   <div className="frame"><img src="/pitchverse/mentor.jpg" width={1200} height={1600} loading="lazy" alt="Deep with Prof. Hemant B. Kaushik on the IIT Guwahati campus"/></div>
   <div className="words">
    <small>AI Confluence 2026 · IIT Guwahati</small>
    <h3><span>Prof.</span><span>Hemant B.</span><span>Kaushik</span></h3>
    <p>Dean, Outreach Education &amp; Skilling.<br/>A moment I’ll keep.</p>
   </div>
  </div></div>
  <div className="after">
   <a href={profile.youtube} target="_blank" rel="noopener noreferrer"><div><img src="/pitchverse/thumb.jpg" alt="Video thumbnail: I pitched Revlyth at Pitchverse" loading="lazy"/></div>
    <span>The story on my YouTube channel ↗</span></a>
  </div>
 </div>
}
