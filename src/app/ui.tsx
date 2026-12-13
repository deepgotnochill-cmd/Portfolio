'use client'
import {useEffect,useRef,useState,createContext,useContext} from 'react'
import GooeyNav,{nav} from './GooeyNav'
import {Music,Showcase,Contact,Vault,Beyond} from './Sections'
import {Cursor} from './archive/Artwork'
import {ArchiveFooter} from './archive/Archive'
import SmoothScrollProvider from './SmoothScrollProvider'
import Portrait from './Portrait'
import Link from 'next/link'
import {motion,MotionConfig} from 'framer-motion'
import {ArrowUpRight,ArrowDown,Github,Linkedin,Youtube,Instagram,Languages,X,Search,Play,Copy} from 'lucide-react'
import {profile as p,socials,filters,skills,Entry,Video} from '@/data/profile'
import {projects} from '@/data/projects'
import {videos} from '@/data/videos'
import {extracurriculars} from '@/data/extracurriculars'
type Mode='menu'|'resume'|Video|null
const Open=createContext<(v:Mode)=>void>(()=>{})
const email=p.email.includes('@')
function Social(){return <div className="social">{socials.map(([name,url])=>{const Icon=({GitHub:Github,LinkedIn:Linkedin,YouTube:Youtube,Instagram:Instagram} as Record<string,typeof Github>)[name]||Languages;return <a href={url} target="_blank" rel="noopener noreferrer" key={name} aria-label={name} title={name}><Icon/></a>})}</div>}
function Education(){return <><h4>IIT Guwahati</h4><p>B.S. in Data Science & Artificial Intelligence</p><h4>University of Delhi</h4><p>B.Sc. (Hons.) Electronics · Deen Dayal Upadhyaya College</p><h4>Jermels Academy, Siliguri</h4><p>Blue House Prefect · Presented an AI-assisted game at the school exhibition.</p></>}
export function Shell({children,portrait}:{children:React.ReactNode,portrait:boolean}){
 const [mode,open]=useState<Mode>(null),[q,query]=useState(''),[toast,tell]=useState('')
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{function key(e:KeyboardEvent){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open(v=>v==='menu'?null:'menu')}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 useEffect(()=>{if(mode){ref.current?.showModal();ref.current?.querySelector('input')?.focus()}else{ref.current?.close();query('')}},[mode])
 async function copy(){try{await navigator.clipboard.writeText(p.email);tell('Email copied')}catch{tell(p.email)}setTimeout(()=>tell(''),3500)}
 const commands=[['Home','/'],['Archive','/archive'],['Arsenal','/#arsenal'],['Spotify',p.spotify],...nav,['Inspect resume','resume'],...(email?[['Copy email','copy']]:[]),...socials,...projects.map(x=>[x.title,'/projects/'+x.slug])].filter(([s])=>s.toLowerCase().includes(q.toLowerCase()))
 return <MotionConfig reducedMotion="user"><Open.Provider value={open}>
 <div id="top"/><SmoothScrollProvider/><Cursor/><GooeyNav resume={()=>open('resume')} menu={()=>open('menu')}/>
 {children}
 <ArchiveFooter/>
 {toast&&<output>{toast}</output>}
 <dialog onKeyDown={e=>{
 if(mode!=='menu'||!['ArrowDown','ArrowUp'].includes(e.key))return
 const items=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('input,.row'))
 const index=items.indexOf(document.activeElement as HTMLElement)
 e.preventDefault()
 items[(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus()
}} ref={ref} aria-label={mode==='menu'?'Search commands':mode==='resume'?'Resume':mode?.title} onCancel={()=>open(null)} onClick={e=>{if(e.target===ref.current)open(null)}}><article><button className="close" aria-label="Close" onClick={()=>open(null)}><X/></button>
 {mode==='menu'?<><label><Search/><input placeholder="Search pages, projects and actions" value={q} onChange={e=>query(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')ref.current?.querySelector<HTMLElement>('.row')?.click()}}/></label>{!commands.length&&<p>No matches</p>}{commands.map(([s,url])=>url==='resume'||url==='copy'?<button className="row" key={s} onClick={()=>{open(url==='resume'?'resume':null);if(url==='copy')copy()}}>{s}</button>:<Link className="row" onClick={()=>open(null)} key={s} href={url}>{s}<ArrowUpRight/></Link>)}</>:mode==='resume'?<>
 {portrait&&<img className="portrait" src="/deep-datta-chaudhury.jpg" alt="Deep Datta Chaudhury — AI Engineer and Developer"/>}<h3>{p.name}</h3><a className="btn white my-5" href="/resume.pdf" download><ArrowDown/>Download PDF</a><Education/><h4>Selected engineering</h4>{projects.slice(0,3).map(x=><p key={x.slug}><b>{x.title}</b> · {x.summary}</p>)}</>:mode&&<><h3>{mode.title}</h3><iframe className="w-full aspect-video mt-6" title={mode.title} allowFullScreen allow="autoplay" src={'https://www.youtube-nocookie.com/embed/'+mode.videoId+'?autoplay=1'}/></>}
 </article></dialog></Open.Provider></MotionConfig>
}
function Card({children,wide=false}:{children:React.ReactNode,wide?:boolean}){return <motion.div initial={false} whileHover={{y:-3}} className={'card '+(wide?'wide':'')} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--spot',(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px')}}>{children}</motion.div>}
function Pulse(){
 const [data,set]=useState<{repos:number,stars:number}|null>(null)
 useEffect(()=>{
 const root='https://api.github.com/users/'+p.github.split('/').pop()
 const get=(s:string)=>fetch(root+s,{signal:AbortSignal.timeout(6000)}).then(r=>r.ok?r.json():null)
 Promise.all([get(''),get('/repos?per_page=100&type=owner')]).then(([user,repos])=>{
 if(user&&Array.isArray(repos)&&repos.length===user.public_repos)set({repos:user.public_repos,stars:repos.reduce((n,r)=>n+r.stargazers_count,0)})
 }).catch(()=>{})},[])
 const stats=data||p.stats
 return <><small><Github/> GitHub · {data?'Live':'Profile snapshot'}</small><h4><a href={p.github}>@deepgotnochill-cmd ↗</a></h4><p>{p.bio}</p><small>{stats.repos} public repos · {stats.stars} stars</small><p>{p.stats.contributions} contributions / year · {p.stats.badge} badge (snapshot)</p></>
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
 return <h1 ref={title} aria-label={p.name}>{['Deep Datta','Chaudhury'].map((line,j)=>
  <span className="nameLine" aria-hidden key={line}>{[...line].map((c,i)=>
   <span key={i} style={{animationDelay:(j*10+i)*24+'ms'}}>{c===' '?'\u00a0':c}</span>)}</span>)}</h1>
}
export function Home(){
 const open=useContext(Open),[f,filter]=useState('All')
 
 return <main>
 <div className="hero" id="hero" data-stop>
 <Portrait/>
 <div className="copy">
 <Name/>
 <div className="introLinks"><a href="#work">Explore work <ArrowDown/></a><Link href="/archive">Archive ↗</Link></div>
 </div>
 <div className="baseline"><small>New Delhi / Siliguri, India<br/>IIT Guwahati × DU</small><small>AI systems · Full-stack · Robotics<br/>@deepgotnochill-cmd</small><Social/></div>
 </div>
 <section id="about" data-stop><Heading n="01 — About" title="About me"/>
 <div className="aboutGrid"><div>
 <p>I’m <b>Deep Datta Chaudhury</b>, an aspiring AI engineer from Siliguri, now based in New Delhi. You’ll find my code on GitHub as <a href={p.github}>@deepgotnochill-cmd</a>.</p>
 <p>I’m pursuing a B.Sc. (Hons.) in Electronics at Deen Dayal Upadhyaya College, University of Delhi, alongside a B.S. in Data Science &amp; Artificial Intelligence at IIT Guwahati.</p>
 <p>I like problems that take me from a circuit to a line of code. With <Link href="/projects/aquanova">AquaNova</Link>, my team used flow and pressure readings to work out where a pipeline might be leaking. That’s the kind of problem I want to keep solving with machine learning and embedded systems.</p>
 <p>I placed AIR {p.rank} in CUET Informatics Practices. These days, I’m working on algorithms, maths and statistics alongside my software projects.</p>
 <button className="btn white" onClick={()=>open('resume')}>Inspect full résumé ↗</button>
 <blockquote>“Just want to be a good person. Live crazy, as much as you can, if your inner conscience says so.”</blockquote>
 </div><div className="highlights">
 <div className="school"><small>Siliguri · West Bengal</small><h3>Jermels Academy</h3>
 <p>As Blue House Prefect, I learned to lead a team. I played football, competed in athletics, danced at cultural events and took part in community service.</p>
 <p>Filmmaking workshops and poster making gave me another way to tell stories. At our school exhibition, I presented an AI-assisted game.</p></div>
 <Link href="/projects/revlyth">Revlyth · AI repo intel ↗</Link><Link href="/projects/bahi-atlas">Bahi Atlas · Ledger ↗</Link>
 <a href={p.youtube} target="_blank" rel="noopener noreferrer">The Deep Archive · YT ↗</a></div></div>
 <Music/></section>
 <section id="work" data-stop><Heading n="02 — Work" title="Projects"/>
 <Filter items={[...filters]} value={f} change={filter}/>
 {projects.map((x,i)=>{
 if(f!=='All'&&x.category!==f&&!(x.slug==='revlyth'&&f==='Full-Stack'))return null
 return i<5?<Showcase item={x} key={x.slug}/>:<Row entry={x} key={x.slug}/>
 })}
 <Link href="/archive" className="btn white my-8">Explore archive ↗</Link>
 <div id="arsenal"><h3>Technical arsenal</h3>{Object.entries(skills).map(([k,v])=><div key={k} className="row"><b>{k}</b><p>{v}</p></div>)}</div>
 <div className="duo mt-10"><Card><Pulse/></Card><Card><small>LinkedIn · Profile snapshot</small><h4>{p.stats.followers} followers · {p.stats.connections} connections</h4><a href={p.linkedin} target="_blank" rel="noopener noreferrer">Connect ↗</a></Card></div></section>
 <section id="credentials" data-stop><Heading n="03 — Credentials" title="Certifications"/><Vault/>
 <h3>Leadership & activities</h3>{extracurriculars.map(x=><Row entry={x} key={x.title}/>)}</section>
 <section id="beyond" data-stop><Heading n="04 — Beyond" title="Beyond"/><Beyond/>{videos.map(v=><Row key={v.videoId} entry={v}/>)}</section>
 <section id="contact" data-stop><Heading n="05 — Contact" title="Let's talk"/><p className="invitation">Working on AI, electronics or software? I’d love to hear from students, researchers and developers about what you’re building.</p><Contact/></section>
 </main>
}
