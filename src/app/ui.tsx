'use client'
import {useEffect,useRef,useState,createContext,useContext} from 'react'
import {matches} from './search'
import Header,{nav} from './Header'
import {Journey,Preferences} from './Signal'
import {Music,Showcase,Contact,Vault,Beyond} from './Sections'
import {Cursor} from './Artwork'
import {Footer} from './Footer'
import SmoothScrollProvider from './SmoothScrollProvider'
import Portrait from './Portrait'
import {Lab,Capabilities,Polish} from './Signature'
import CaseDrawer from './CaseDrawer'
import Motion from './Motion'
import Nervous from './Nervous'
import Pitchverse from './Pitchverse'
import ProjectTrain from './ProjectTrain'
import Link from 'next/link'
import {MotionConfig} from 'framer-motion'
import {ArrowUpRight,ArrowDown,Github,Linkedin,Youtube,Instagram,Languages,X,Search,Play} from 'lucide-react'
import {profile as p,socials,filters,skills,featured,projects,videos,extracurriculars,type Entry,type Video} from '@/data/portfolio'
type Mode='menu'|'resume'|Video|null
const Open=createContext<(v:Mode)=>void>(()=>{})
const email=p.email.includes('@')
function Social(){return <div className="social">{socials.map(([name,url])=>{const Icon=({GitHub:Github,LinkedIn:Linkedin,YouTube:Youtube,Instagram:Instagram} as Record<string,typeof Github>)[name]||Languages;return <a href={url} target="_blank" rel="noopener noreferrer" key={name} aria-label={name} title={name}><Icon/></a>})}</div>}
function Degrees(){
 return <div className="degrees">{p.degrees.map(d=><article key={d.school}>
  <h4>{d.title}</h4><p>{d.school}</p><p>{d.focus}</p>
 </article>)}<article className="trajectory"><small>Engineering trajectory</small><h4>{p.goal}</h4><p>Creator of <Link href="/projects/bahi-atlas">BahiAtlas</Link> · Builder of <Link href="/projects/revlyth">Revlyth</Link> · <a href={p.youtube} target="_blank" rel="noopener noreferrer">The Deep Archive</a> · Selected IT Team Member for Kalrav 2027 (DDUC)</p></article></div>
}
function Education(){return <><Degrees/><h4>Jermels Academy, Siliguri</h4><p>Blue House Prefect · Presented an AI-assisted game at the school exhibition.</p></>}
export function Shell({children,portrait}:{children:React.ReactNode,portrait:boolean}){
 const [quiet,setQuiet]=useState(false)
 useEffect(()=>{try{setQuiet(localStorage.getItem('quiet')==='true')}catch{}},[])
 useEffect(()=>{document.documentElement.classList.toggle('quiet',quiet)},[quiet])
 function toggle(){setQuiet(!quiet);try{localStorage.setItem('quiet',String(!quiet))}catch{}}
 const [mode,open]=useState<Mode>(null),[q,query]=useState(''),[toast,tell]=useState('')
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{function key(e:KeyboardEvent){if(e.target instanceof Element&&e.target.closest('input,textarea,select,[contenteditable=true]'))return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector<HTMLDialogElement>('.caseDrawer[open]')?.close();open(v=>v==='menu'?null:'menu')}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 useEffect(()=>{if(mode){ref.current?.showModal();ref.current?.querySelector('input')?.focus()}else{ref.current?.close();query('')}},[mode])
 async function copy(){try{await navigator.clipboard.writeText(p.email);tell('Email copied')}catch{tell(p.email)}setTimeout(()=>tell(''),3500)}
 const commands=[['Return to top','/#top'],[quiet?'Restore motion':'Reduce motion','motion'],['Arsenal','/#arsenal'],['Spotify',p.spotify],...nav,['View résumé','resume'],...(email?[['Copy email','copy']]:[]),...socials.map(([name,url])=>[name,url]),...projects.map(x=>[x.title,'/projects/'+x.slug])].filter(([s])=>matches(s,q))
 return <MotionConfig reducedMotion={quiet?"always":"user"}><Open.Provider value={open}>
 <a className="skip" href="#content">Skip to content</a><CaseDrawer closeMenu={()=>open(null)}/><div id="top"/>{!quiet&&<><SmoothScrollProvider/></>}<Header resume={()=>open('resume')} menu={()=>open('menu')}/>
 <Preferences.Provider value={quiet}>{children}</Preferences.Provider>
 <Footer/>
 {toast&&<output>{toast}</output>}
 <dialog onKeyDown={e=>{
 if(mode!=='menu'||!['ArrowDown','ArrowUp'].includes(e.key))return
 const items=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('input,.row'))
 const index=items.indexOf(document.activeElement as HTMLElement)
 e.preventDefault()
 items[(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus()
}} ref={ref} aria-label={mode==='menu'?'Search commands':mode==='resume'?'Resume':mode?.title} onCancel={()=>open(null)} onClick={e=>{if(e.target===ref.current)open(null)}}><article><button className="close" aria-label="Close" onClick={()=>open(null)}><X/></button>
 {mode==='menu'?<><label><Search/><input aria-label="Find a command" placeholder="Search pages, projects and actions" value={q} onChange={e=>query(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing){e.preventDefault();ref.current?.querySelector<HTMLElement>('.row')?.click()}}}/></label><span role="status" className={commands.length?"sr-only":""}>{commands.length?commands.length+" matches":"No matches"}</span>{commands.map(([s,url])=>url==='resume'||url==='copy'||url==='motion'?<button className="row" key={s} onClick={()=>{open(url==='resume'?'resume':null);if(url==='copy')copy();if(url==='motion')toggle()}}>{s}</button>:<Link className="row" onClick={()=>open(null)} key={s} href={url} target={url.startsWith("https:")?"_blank":undefined} rel="noopener noreferrer">{s}<ArrowUpRight/></Link>)}</>:mode==='resume'?<>
 {portrait&&<img className="portrait" src="/deep-datta-chaudhury.jpg" alt="Deep Datta Chaudhury — AI Engineer and Developer"/>}<h3>{p.name}</h3><a className="btn white my-5" href="/resume.pdf" download><ArrowDown/>Download PDF</a><Education/><h4>Selected engineering</h4>{projects.slice(0,3).map(x=><p key={x.slug}><b>{x.title}</b> · {x.summary}</p>)}</>:mode&&<><h3>{mode.title}</h3><iframe className="w-full aspect-video mt-6" title={mode.title} allowFullScreen allow="autoplay" src={'https://www.youtube-nocookie.com/embed/'+mode.videoId+'?autoplay=1'}/></>}
 </article></dialog></Open.Provider></MotionConfig>
}
function Heading({n,title}:{n:string,title:string}){return <div className="heading"><small>{n}</small><h2>{title}</h2></div>}
function Filter({items,value,change}:{items:string[],value:string,change:(s:string)=>void}){return <div className="filters">{['All',...items].map(s=><button aria-pressed={value===s} key={s} onClick={()=>change(s)}>{s}</button>)}</div>}
function Row({entry:x}:{entry:Entry}){
 const open=useContext(Open)
 const inside=<>{x.image&&<img src={x.image} alt=""/>}<span>{x.title}<p>{x.summary}</p></span><small>{x.year}</small></>
 if('videoId'in x)return <button className="row" onClick={()=>open(x as Video)}>{inside}<Play/></button>
 const url='slug'in x?'/projects/'+x.slug:x.url
 return url?<Link className="row" href={url}>{inside}<ArrowUpRight/></Link>:<div className="row">{inside}</div>
}
function Name(){
 const title=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{
  const box=title.current!
  const lines=Array.from(box.querySelectorAll<HTMLElement>('.nameLine'))
  const fit=()=>{
   const longest=Math.max(...lines.map(line=>line.offsetWidth))
   box.style.setProperty('--fit',String(Math.min(1,box.clientWidth/Math.max(1,longest))))
  }
  const observer=new ResizeObserver(fit)
  observer.observe(box)
  lines.forEach(line=>observer.observe(line))
  fit()
  return ()=>observer.disconnect()
 },[])
 return <h1 ref={title} aria-label={p.name}>{['Deep Datta','Chaudhury'].map(line=>
  <span className="nameLine" aria-hidden key={line}>{Array.from(line,(letter,i)=>
   letter===' '?' ':<span className="cipher" key={i} data-symbol={'8#G$%@7&? '[i%9]}>{letter}</span>
  )}</span>)}</h1>
}
export function Home(){
 const open=useContext(Open),[f,filter]=useState('All')
 const [index,setIndex]=useState(false)
 useEffect(()=>{try{setIndex(localStorage.getItem('workView')==='Index')}catch{}},[])
 
 return <main id="content"><Nervous/><Polish/><Motion/>
 <div className="hero" id="hero" data-stop>
 <Portrait/>
 <div className="copy">
 <div className="signals">
   <div>{[0,1,2,3].map(i=><span key={i} aria-hidden={i>0}>{p.telemetry}</span>)}</div>
 </div>
 <Name/>
 <p className="heroStudy">B.Sc. (Hons.) Electronics · University of Delhi<br/>B.Sc. (Hons.) Data Science & AI · IIT Guwahati</p>
 <div className="byline">I build software <em>that makes sense of signals.</em></div>
 <div className="introLinks"><a href="#work">Selected work <ArrowDown/></a><a href="#contact">Get in touch <ArrowUpRight/></a></div>
 </div>
 <div className="baseline"><a className="availability" href="#contact">{p.status}</a><Social/></div>
 </div>
 <section id="about" data-stop><Heading n="01 — About" title="About"/>
 <div className="aboutGrid"><div>
 <p>I’m <b>{p.name}</b>, {p.age} years old. I grew up in Siliguri and now live in {p.location}. I publish my work as <a href={p.github}>@{p.githubHandle}</a>.</p>
 <Degrees/>
 <p>I like problems that take me from a circuit to a line of code. With <Link href="/projects/aquanova">AquaNova</Link>, my team used flow and pressure readings to work out where a pipeline might be leaking. That’s the kind of problem I want to keep solving with machine learning and full-stack engineering.</p>
 <button className="btn white" onClick={()=>open('resume')}>View résumé ↗</button>
 </div><div className="highlights">
 <div className="school"><small>Siliguri · West Bengal</small><h3>Jermels Academy</h3>
 <p>As Blue House Prefect, I learned to lead a team. I played football, competed in athletics, danced at cultural events and took part in community service.</p>
 <p>Filmmaking workshops and poster making gave me another way to tell stories. At our school exhibition, I presented an AI-assisted game.</p></div>
 <Link href="/projects/revlyth">Revlyth · AI repo intel ↗</Link><Link href="/projects/bahi-atlas">Bahi Atlas · Ledger ↗</Link>
 <a href={p.youtube} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></div>
 <Capabilities/>
 <Music/></section>
 <section id="work" data-stop><Heading n="02 — Work" title="Selected work"/>
 <div className="switchView" role="group" aria-label="Project view">{['Showcase','Index'].map(v=><button key={v} aria-pressed={index===(v==='Index')} onClick={()=>{setIndex(v==='Index');try{localStorage.setItem('workView',v)}catch{}}}>{v}</button>)}</div>
 <Lab/>
 {!index&&<ProjectTrain/>}
 <Filter items={[...filters]} value={f} change={filter}/>
 <div className="results" key={f+String(index)}>
 {projects.map(x=>{
 if(f!=='All'&&x.category!==f&&!(x.slug==='revlyth'&&f==='Full-Stack'))return null
 return !index&&featured.includes(x.slug)?<Showcase item={x} key={x.slug}/>:<Row entry={x} key={x.slug}/>
 })}
 </div>
 <div id="arsenal"><h3>Technical arsenal</h3>{Object.entries(skills).map(([k,v])=><div key={k} className="row"><b>{k}</b><p>{v}</p></div>)}</div>
 </section>
 <Pitchverse/>
 <Journey/>
 <section id="now" data-stop>
   <Heading n="04 — Now" title="Now"/>
   <div className="current">{p.focus.map(({title,body,slug})=>
    <Link key={slug} href={'/projects/'+slug}><small>{projects.find(project=>project.slug===slug)?.title} <ArrowUpRight/></small>
      <h3>{title}</h3><p>{body}</p>
    </Link>)}</div>
   <div className="goal"><small>Next goal</small><em>{p.goal}</em></div>
   
 <h3>Leadership & activities</h3>{extracurriculars.map(x=><Row entry={x} key={x.title}/>)}</section>
 <section id="beyond" data-stop><Heading n="Off the clock" title="Beyond code"/><Beyond/>{videos.map(v=><Row key={v.videoId} entry={v}/>)}</section>
 <section id="contact" data-stop><Heading n="Contact" title="Let's talk"/><p className="invitation">Working on AI, electronics or software? I’d love to hear from students, researchers and developers about what you’re building.</p><Contact/></section>
 </main>
}

