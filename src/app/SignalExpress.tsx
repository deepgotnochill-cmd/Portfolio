import type {RefObject} from 'react'
import './express-portrait.css'

const window_=(x:number,i:number)=><rect key={x} className="win" x={x} y="57" width="11" height="11" rx="2.5" fill="url(#sxGlass)" opacity={[1,.7,.9,.55,.85,1,.65][i%7]}/>

function Car({x,plate}:{x:number,plate:string}){
 return <g transform={`translate(${x})`}>
  <rect y="50" width="118" height="32" rx="6" fill="url(#sxBody)"/>
  <path d="M5 51H113" stroke="#EEF3FA" strokeWidth="1.2" opacity=".85"/>
  <path d="M0 73H118" stroke="#8CC0EC" strokeWidth=".7" opacity=".7"/>
  <rect y="76" width="118" height="6" rx="2" fill="#060B14" opacity=".75"/>
  {[8,23,38,68,83,98].map(window_)}
  <rect x="51" y="55" width="15" height="21" rx="2" fill="#0C1628" stroke="#3A6D9C" strokeWidth=".7"/>
  <text x="58.5" y="74" textAnchor="middle" fontSize="4.6" letterSpacing=".3" fontFamily="monospace" fill="#EEF3FA">{plate}</text>
  {[10,82].map(b=><g key={b}><rect x={b} y="82" width="26" height="5" rx="2.5" fill="#0C1628" stroke="#3A6D9C" strokeWidth=".7"/><path d={`M${b+5} 88.5h16`} stroke="#8CC0EC" strokeWidth="1"/></g>)}
 </g>
}

export default function SignalExpress({train,state}:{train:RefObject<SVGGElement|null>,state:'idle'|'in'|'out'}){
 return <svg className="rail sx" viewBox="0 0 400 105" aria-hidden="true" data-on={state==='in'}>
  <defs>
   <linearGradient id="sxBody" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9BB0CB"/><stop offset=".16" stopColor="#3A6D9C"/><stop offset=".55" stopColor="#152a47"/><stop offset=".72" stopColor="#3A6D9C"/><stop offset="1" stopColor="#060B14"/></linearGradient>
   <linearGradient id="sxGlass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#EEF3FA"/><stop offset="1" stopColor="#8CC0EC"/></linearGradient>
   <linearGradient id="sxBeam"><stop stopColor="#EEF3FA" stopOpacity=".7"/><stop offset="1" stopColor="#8CC0EC" stopOpacity="0"/></linearGradient>
   <linearGradient id="sxNight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#060B14" stopOpacity="0"/><stop offset=".65" stopColor="#060B14" stopOpacity=".92"/></linearGradient>
   <radialGradient id="sxGlow"><stop stopColor="#8CC0EC" stopOpacity=".55"/><stop offset="1" stopColor="#3A6D9C" stopOpacity="0"/></radialGradient>
  </defs>
  <g className="sxTrack">
   <rect width="400" height="105" fill="url(#sxNight)"/>
   <ellipse cx="200" cy="92" rx="230" ry="12" fill="url(#sxGlow)"/>
   <path d="M0 91H400M0 99H400" stroke="#3A6D9C" strokeWidth="1.2"/>
   <path d="M20 91l8 8M96 99l8-8H150M214 91l8 8H262M330 99l8-8" fill="none" stroke="#3A6D9C" strokeWidth=".8"/>
   {[20,104,222,338].map(v=><circle key={v} cx={v} cy="91" r="1.8" fill="#060B14" stroke="#8CC0EC" strokeWidth=".8"/>)}
   <rect className="signal" x="-50" y="98" width="50" height="2" rx="1" fill="#EEF3FA"/>
  </g>
  <g className="train" ref={train}>
   <g transform="translate(12 8.9) scale(.9)">
   <g className="streaks">{[[54,-130,90],[66,-185,140],[78,-120,80],[86,-160,100]].map(([y,x,w])=><rect key={y} x={x} y={y} width={w} height="1.4" rx=".7" fill="#8CC0EC"/>)}</g>
   <path d="M388 73L520 54V98Z" fill="url(#sxBeam)"/>
   <Car x={-50} plate="PID"/><Car x={76} plate="AI"/>
   {[68,194].map(v=><g key={v}><rect x={v} y="54" width="8" height="26" fill="#0C1628"/><path d={`M${v+2} 54v26M${v+4} 54v26M${v+6} 54v26`} stroke="#3A6D9C" strokeWidth=".7"/></g>)}
   <path d="M208 50H292C335 50 370 60 390 73Q396 81 383 82H208Q202 82 202 76V56Q202 50 208 50Z" fill="url(#sxBody)"/>
   <path d="M208 51H292C330 51 360 59 380 68" fill="none" stroke="#EEF3FA" strokeWidth="1.2"/>
   <path d="M202 73H384" stroke="#8CC0EC" strokeWidth=".7"/>
   <path d="M208 76H390Q391 82 383 82H208Z" fill="#060B14" opacity=".75"/>
   <path d="M322 55C340 57 358 63 370 71L338 70Q330 69 322 55Z" fill="#060B14" stroke="#8CC0EC" strokeWidth=".8"/>
   <path d="M330 58C343 61 354 65 361 69" fill="none" stroke="#EEF3FA" strokeWidth=".8" opacity=".8"/>
   {[214,229,244,282,297].map(window_)}
   <text x="268" y="66" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#EEF3FA">ESP32</text>
   <circle cx="386" cy="74" r="2.4" fill="#EEF3FA"/>
   {[220,330].map(b=><g key={b}><rect x={b} y="82" width="32" height="5" rx="2.5" fill="#0C1628" stroke="#3A6D9C" strokeWidth=".7"/><path d={`M${b+6} 88.5h20`} stroke="#8CC0EC" strokeWidth="1"/></g>)}
   </g>
  </g>
 </svg>
}
