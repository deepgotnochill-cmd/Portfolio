'use client'
import {useEffect,useRef,useState} from 'react'
import {CopyMark} from '../Interaction'
import Link from 'next/link'
import {motion} from 'framer-motion'
import {ArrowUpRight,ArrowUp,LayoutGrid,List,Search,X} from 'lucide-react'
import {profile} from '@/data/portfolio'
import {categories,catalog,normalize,type Kind,type RecordItem} from '@/data/portfolio'
import Music from '../Music'
import {FilesArt,Preview,Tape} from './Artwork'

const external={target:'_blank',rel:'noopener noreferrer'}
const number=(n:number)=>String(n).padStart(2,'0')
const tabs=['All','Projects','Videos','Certificates','Activities'] as const
const locations=[
 ['GitHub · @deepgotnochill-cmd',profile.github],
 ['Instagram · @deep.logarithm',profile.instagram],
 ['Spotify · Deepx69 · 8 public playlists',profile.spotify]
]
function Spotify(){
 return <a className="spotify" href={profile.spotify} {...external}>
  <svg viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="19" fill="currentColor"/>
   <path d="M8 14Q20 10 32 16M10 20Q20 17 30 22M12 26Q20 24 28 28" fill="none" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round"/>
  </svg>
  <span><b>Deepx69</b> · Spotify<small>8 public playlists · 18 followers · 31 following</small></span><ArrowUpRight/>
 </a>
}
export function CopyID({id}:{id:string}){
 const [state,set]=useState('Copy')
 const timer=useRef<number>(0)
 useEffect(()=>()=>clearTimeout(timer.current),[])
 async function copy(){
  try{await navigator.clipboard.writeText(id);set('Copied ✓')}
  catch{set('Select ID to copy')}
  clearTimeout(timer.current)
  timer.current=window.setTimeout(()=>set('Copy'),2200)
 }
 return <div className="idBlock"><code>{id}</code>
  <button type="button" onClick={copy} aria-label={'Copy '+id}><CopyMark done={state.startsWith('Copied')}/>{state}</button>
  {state!=='Copy'&&<span className="arcToast" role="status">{state==='Copied ✓'?'Credential ID copied':state}</span>}
 </div>
}
function Action({item}:{item:RecordItem}){
 if(item.slug)return <><Link className="action" href={'/projects/'+item.slug}>View project <ArrowUpRight/></Link>{item.liveUrl&&<a className="action" href={item.liveUrl} {...external}>Live deployment ↗</a>}{item.repoUrl&&<a className="action" href={item.repoUrl} {...external}>Source code ↗</a>}</>
 if(item.url)return <a className="action" href={item.url} {...external}>{item.kind==='Videos'?'Watch':'Verify'} <ArrowUpRight/></a>
 return null
}
function RecordView({item,index,compact,order}:{item:RecordItem,index:number,compact:boolean,order:number}){
 const classes=compact?'indexRow':item.demo?'folio flagship':'folio tile'
 const body=<div className="recordBody">
  <small>{number(index+1)} &nbsp; / &nbsp; {[item.year,item.field||item.kind].filter(Boolean).join(' · ')}</small>
  <h3>{item.slug?<Link href={'/projects/'+item.slug}>{item.title}</Link>:item.title}</h3><p>{item.summary}</p>
  {!compact&&item.kind!=='Certificates'&&<div className="toolset">{item.tags.map(t=><span key={t}>{t}</span>)}</div>}
  {item.credential&&<CopyID id={item.credential}/>}
  <Action item={item}/>
 </div>
 return <motion.article data-entry={item.title} className={classes} initial={false}
  viewport={{once:true,amount:.05}} whileInView={{y:0,opacity:1}}
  onViewportEnter={el=>el?.target.classList.add('entered')} style={{animationDelay:(order%3)*55+'ms'}}>
  {body}{!compact&&item.demo&&<Preview id={item.demo}/>}
 </motion.article>
}
export function ArchiveFooter(){
 function top(){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <footer className="arcFoot">
  <div><small>Site</small><Link href="/">Home</Link><Link href="/archive">Archive</Link><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#now">Now</Link><Link href="/#beyond">Interests</Link></div>
  <div><small>Elsewhere</small>{locations.map(([name,url])=><a key={url} href={url} {...external}>{name} ↗</a>)}</div>
  <div><small>Connect</small><a href={'mailto:'+profile.email}>Email</a><a href={profile.linkedin} {...external}>LinkedIn ↗</a><a href={profile.youtube} {...external}>The Deep Archive ↗</a><motion.button className="returnTop" whileTap={{scale:.94}} onClick={top}>Back to top <ArrowUp/></motion.button></div>
  <div className="deepWord">DEEP</div><small>© 2026 Deep Datta Chaudhury</small>
 </footer>
}
export default function Archive(){
 const [query,search]=useState(''),[tab,select]=useState<Kind|'All'>('All'),[compact,switchView]=useState(false)
 const panel=useRef<HTMLDivElement>(null)
 const words=normalize(query.trim()).split(/\s+/)
 const results=catalog.filter(r=>(tab==='All'||r.item.kind===tab)&&words.every(word=>r.search.includes(word)))
 function resetPosition(){
  if(panel.current&&panel.current.getBoundingClientRect().top<105)panel.current.parentElement?.scrollIntoView({block:'start',behavior:'instant'})
 }
 return <div className="arc">

  <main>
   <div className="arcHero">
    <div><small><i/>04 — Archive</small><h1>Archive</h1></div>
    <FilesArt/>
   </div>
   <div className="metaLine"><small><b>{catalog.length}</b> indexed entries</small><small>Projects · Certificates · Videos · Activities</small><small>2024 — 2027</small><small>Delhi / IIT Guwahati</small></div>
   <div className="music"><Tape/><Spotify/></div>
   <div className="collection">
    <div ref={panel} data-count={results.length+(results.length===1?" RESULT":" RESULTS")} className="controls">
     <div className="searchLine">
      <Search/><input value={query} aria-label="Search archive" placeholder="Search titles, tools, issuers, or years" onChange={e=>{resetPosition();search(e.target.value)}}/>
      {query&&<button aria-label="Clear search" onClick={()=>{resetPosition();search('')}}><X/></button>}
      <small aria-live="polite">{results.length} {results.length===1?'result':'results'}</small>
     </div>
     <div className="switches">
      <div className="tabSet" role="group" aria-label="Categories">{tabs.map(name=><button key={name} aria-pressed={name===tab} onClick={()=>{resetPosition();select(name)}}>
       {name===tab&&<motion.i layoutId="category-indicator" transition={{type:'spring',stiffness:390,damping:33}}/>}{name}
      </button>)}</div>
      <div className="viewSet" role="group" aria-label="View">
       <button title="Showcase view" aria-label="Showcase view" aria-pressed={!compact} onClick={()=>{resetPosition();switchView(false)}}><LayoutGrid/><span>Showcase</span></button>
       <button title="Compact index view" aria-label="Compact index view" aria-pressed={compact} onClick={()=>{resetPosition();switchView(true)}}><List/><span>Index</span></button>
      </div>
     </div>
    </div>
    {!results.length&&<div className="empty"><h3>No matching entries</h3><button onClick={()=>{select('All');search('')}}>Reset search and filters ↗</button></div>}
    {compact?<div className="ruled">{results.map(({item,index},order)=><RecordView {...{item,index,order,compact}} key={index}/>)}</div>:
     categories.map((kind)=>{
      const group=results.filter(r=>r.item.kind===kind)
      if(!group.length)return null
      const ordered=[...group.filter(r=>r.item.demo),...group.filter(r=>!r.item.demo)]
      return <section className="chapter" key={kind}>
       <div className="splash"><h2>{kind}</h2><small>/{number(group.length)}</small></div>
       <div className="mosaic">{ordered.map(({item,index},order)=><RecordView {...{item,index,order,compact}} key={index}/>)}</div>
      </section>
     })}
   </div>
   <Music/>
  </main>

 </div>
}
