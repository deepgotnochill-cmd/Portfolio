'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {projects} from '@/data/portfolio'
import {RotateCcw,Play,Pause} from 'lucide-react'

export function Cursor(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const el=ref.current!,media=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)')
  let x=0,y=0,tx=0,ty=0,raf=0
  function tick(){
   x+=(tx-x)*.23;y+=(ty-y)*.23
   el.style.transform='translate3d('+x+'px,'+y+'px,0)'
   raf=Math.abs(x-tx)+Math.abs(y-ty)>.2?requestAnimationFrame(tick):0
  }
  function hide(){el.hidden=true;cancelAnimationFrame(raf);raf=0}
  function move(e:PointerEvent){
   if(!media.matches||e.pointerType==='touch'){hide();return}
   const panel=(e.target as Element).closest<HTMLElement>('.folio,.spotPanel')
   if(panel){const r=panel.getBoundingClientRect();panel.style.setProperty('--spot',(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px')}
   const target=(e.target as Element).closest('button,a,input,.folio')
   tx=e.clientX;ty=e.clientY
   if(target){
    const r=target.getBoundingClientRect()
    if(r.width<220){tx+=(r.left+r.width/2-tx)*.12;ty+=(r.top+r.height/2-ty)*.12}
   }
   if(el.hidden){x=tx;y=ty}
   el.hidden=false;el.classList.toggle('over',!!target)
   if(!raf)tick()
  }
  function detach(){
   hide()
   window.removeEventListener('pointermove',move)
   document.documentElement.removeEventListener('pointerleave',hide)
  }
  function sync(){
   detach()
   if(!media.matches)return
   window.addEventListener('pointermove',move,{passive:true})
   document.documentElement.addEventListener('pointerleave',hide)
  }
  sync()
  media.addEventListener('change',sync)
  return ()=>{detach();media.removeEventListener('change',sync)}
 },[])
 return <div hidden ref={ref} className="arcCursor" aria-hidden><i/></div>
}

export function FilesArt(){
 return <svg className="filesArt" aria-hidden viewBox="0 0 440 300" fill="none" stroke="currentColor" strokeWidth="1">
  <defs>
   <pattern id="blueprint" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 2V0H2" stroke="var(--ice)" strokeOpacity=".6"/></pattern>
   <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="var(--ice)" strokeOpacity=".6"/></pattern>
  </defs>
  <rect width="440" height="300" stroke="none" fill="url(#blueprint)"/>
  <path d="M18 35h14m-7-7v14m375 220h14m-7-7v14M20 240L420 40M10 65L430 275" opacity=".38" strokeDasharray="4 4"/>
  {[5,4,3,2,1,0].map(i=><g key={i} transform={'translate(0 '+i*21+')'}>
   <g className="leaf" style={{animationDelay:i*-.26+'s'}}>
    <path d="M65 105L236 19L382 92V99L212 184L65 112Z" fill="var(--bg)"/>
    <path d="M65 105L236 19L382 92L212 177Z" fill={i===2?'var(--rust)':'var(--surface)'}/>
    {i===0?<g transform="matrix(1 -.5 1 .5 65 105)">
     <rect x="7" y="7" width="157" height="132"/>
     <path d="M14 15H75V21H14ZM14 26H48V29H14Z" fill="currentColor"/>
     {Array.from({length:13},(_,j)=><ellipse key={j} cx={68+j*3} cy="75" rx="27" ry="33" transform={'rotate(-30 '+(68+j*3)+' 75)'}/>)}
     <rect x="116" y="116" width="40" height="15" fill="url(#hatch)"/>
     <path d="M14 127H35M145 17h10m-5-5v10"/>
    </g>:<path d="M232 157L363 92L346 83L215 148Z" fill="url(#hatch)"/>}
    <path d="M78 115l18 9m4 2 5 2" strokeWidth="2"/>
   </g>
  </g>)}
 </svg>
}

const labels:Record<string,[string,string]>={
 revlyth:['Commit graph','Revision map'],'bahi-atlas':['Browser edition','PostgreSQL edition'],
 aquanova:['Flow sensors','Pressure sensors'],'hand-frame-ar-studio':['Hand landmarks','Letter frame'],
 'the-mask-within':['Enemy states','Patrol route'],'e-yantra':['Pendulum','Feedback'],youtube:['Channel','Programming · Robotics']
}
function Diagram({id,alt}:{id:string,alt:boolean}){
 if(id==='bahi-atlas')return <div className="ledger"><i>BahiAtlas</i>{['Transactions','Decision ledger',alt?'PostgreSQL':'Browser'].map((s,i)=><div key={s}><span>0{i+1}</span>{s}<b>₹</b></div>)}</div>
 if(id==='youtube')return <div className="screenTitle"><img src="/deep-archive.jpg" loading="lazy" alt="The Deep Archive"/><Play fill="currentColor"/>{alt?'Code & robotics':'The Deep Archive'}<hr/></div>
 return <svg className="diagram" viewBox="0 0 400 205" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden>
 {id==='revlyth'?<>
  <path d="M32 42H368M72 42C120 42 104 112 156 112H268Q320 112 324 42M169 112Q191 170 215 170H320"/>
  {[[42,42],[72,42],[156,112],[230,112],[268,112],[215,170],[320,170],[324,42],[360,42]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===(alt?6:3)?12:6} fill={i===(alt?6:3)?'var(--rust)':'var(--bg)'}/>)}
  <text x="158" y="29">main</text><text x="60" y="134">branch</text><text x="218" y="194">revision</text>
 </>:id==='aquanova'?<>
  {Array.from({length:37},(_,i)=><ellipse key={i} cx={48+i*8.5} cy={104+Math.sin(i*.18)*33} rx="15" ry="41" strokeWidth="1"/>)}
  {[6,18,30].map(i=><g key={i}><path d={'M'+(48+i*8.5)+' 35V'+(104+Math.sin(i*.18)*33)}/><circle cx={48+i*8.5} cy={35} r={i===(alt?30:18)?10:5} fill="var(--rust)"/></g>)}
 </>:id==='e-yantra'?<>
  <ellipse cx="200" cy="163" rx="123" ry="27" strokeDasharray="5 5"/>
  <path d={alt?'M200 163L116 144L130 30':'M200 163L284 144L250 32'} style={{strokeWidth:7}}/>
  <circle cx={alt?130:250} cy={alt?30:32} r="13" fill="var(--rust)"/>
  <circle cx="200" cy="163" r="9" fill="var(--ice)"/>
 </>:id==='the-mask-within'?<>
  <path d="M40 18H360V188H40ZM100 18V122H174V188M258 188V83H326M178 18V68H250"/>
  <path strokeDasharray="6 5" d="M69 151H137V94H211V143H239"/>
  <circle cx={alt?69:239} cy={alt?151:143} r="11" fill="var(--rust)"/>
 </>:<>
  {[0,1].map(n=><g key={n} transform={n?'translate(400 0) scale(-1 1)':''}>
   <path d="M75 184L38 113L50 86L63 101L77 68L92 99L108 33L120 107L155 133L94 177Z M75 184L92 99L63 101L38 113M92 99L120 107"/>
   {[[75,184],[38,113],[50,86],[63,101],[77,68],[92,99],[108,33],[120,107],[155,133]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="var(--ice)"/>)}
  </g>)}
  <rect x="108" y="33" width="184" height="100" strokeDasharray="4 4"/>
  <text x="200" textAnchor="middle" y="92" style={{fontSize:28}}>{alt?'DEEP':'AR'}</text>
 </>}
 </svg>
}
export function Preview({id}:{id:string}){
 const [alt,toggle]=useState(false)
 const app=projects.find(item=>item.slug===id)
 if(app)return <Link className="monitor projectPoster" href={"/projects/"+id} aria-label={"Open "+app.title}><span className="preview"><span className="windowbar">{labels[id][0]} <b>{app.liveUrl?"Live sandbox ↗":"Architecture ↗"}</b></span><span className="viewport"><Diagram id={id} alt={false}/></span></span></Link>
 return <div className="monitor"><button className="preview" aria-label={'Switch preview · '+labels[id][Number(alt)]} aria-pressed={alt} onClick={()=>toggle(!alt)}>
  <span className="windowbar"><span>● ● ●</span>{labels[id][Number(alt)]}<RotateCcw/></span>
  <span className="viewport" key={Number(alt)}><Diagram id={id} alt={alt}/></span>
 </button></div>
}
export function Tape(){
 const [paused,set]=useState(false)
 const copy='REVLYTH  ✳  BAHIATLAS  ✳  AQUANOVA  ✳  HAND FRAME AR STUDIO  ✳  THE MASK WITHIN  ✳  THE DEEP ARCHIVE  ✳  SMART INDIA HACKATHON  ✳  E-YANTRA IIT BOMBAY  ✳  '
 return <div className="tape" data-paused={paused}>
  <div aria-hidden><span>{copy}</span><span>{copy}</span></div>
  <button aria-label={paused?'Play marquee':'Pause marquee'} onClick={()=>set(!paused)}>{paused?<Play/>:<Pause/>}</button>
 </div>
}
