'use client'
import {createContext,useContext,useEffect,useRef,useState} from 'react'

export const Preferences=createContext(false)
const stops=[
 ['Siliguri','My first audience','At Jermels Academy, I showed an AI-assisted game at our school exhibition. I also played football and took part in dance and filmmaking.'],
 ['New Delhi','Physical signals','At Deen Dayal Upadhyaya College I study electronics. With Team Aqua, I’m using pressure and flow readings to narrow down where a pipe might be leaking.'],
 ['IIT Guwahati','Patterns in data','Alongside electronics, I study data science and AI. In Revlyth, I’m exploring how to show someone exactly which lines of code support an AI explanation.']
]
export function Journey(){
 const [open,show]=useState(false)
 return <section id="journey" data-stop>
  <div className="heading"><small>03 — Journey</small><h2>From signals to intelligence</h2></div>
  <ol className="stations">{stops.map(([place,title,text])=><li key={place}><small>{place}</small><h3>{title}</h3><p>{text}</p></li>)}</ol>
  <button className="origin" aria-expanded={open} onClick={()=>show(!open)}>NJP ↔ DEL {open?'−':'+'}</button>
  {open&&<p>Siliguri, West Bengal · Home before Delhi.</p>}
 </section>
}

export function Ledger(){
 const [travel,set]=useState(false)
 return <div className="sample"><small>Bahi Atlas · Sample day</small>
 <div>Lunch <b>₹80</b></div>
 <button aria-pressed={travel} onClick={()=>set(!travel)}>{travel?'− Remove':'＋ Add'} metro ride <b>₹40</b></button>
 <div aria-live="polite">Daily spend <b>₹{travel?120:80}</b></div></div>
}
