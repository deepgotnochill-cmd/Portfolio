'use client'
import {useState,useRef} from 'react'
import {motion,useScroll,useTransform,useReducedMotion} from 'framer-motion'
import Link from 'next/link'
import {Github,ArrowUpRight,Copy,Globe,Check,Gamepad2,Activity,Film,Youtube,Languages,Trophy} from 'lucide-react'
import {profile as p,type Project} from '@/data/profile'
export {default as Music} from './Music'
import {certificates,topics} from '@/data/certificates'
import {Preview} from './archive/Artwork'
import {CopyID} from './archive/Archive'

const ext={target:'_blank',rel:'noopener noreferrer'}
export function Showcase({item}:{item:Project}){
 const node=useRef<HTMLDivElement>(null)
 const {scrollYProgress}=useScroll({target:node,offset:['start start','end start']})
 const scale=useTransform(scrollYProgress,[0,.64],[1,.76])
 const opacity=useTransform(scrollYProgress,[0,.45],[1,0])
 const reduce=useReducedMotion()
 return <div ref={node} className="sequence">
  <motion.div className="splashTitle" aria-hidden style={reduce?{}:{scale,opacity}}>{item.slug==='hand-frame-ar-studio'?'Hand Frame AR':item.title}</motion.div>
  <article className="build spotPanel">
   <div className="buildBar">
    {item.url&&<a href={item.url} aria-label={item.title+' GitHub'} {...ext}><Github/></a>}
    {item.live&&<a href={item.live} aria-label={item.title+' live demo'} {...ext}><Globe/></a>}
    <small>{item.year}</small><small>{item.field}</small>
    <Link href={'/projects/'+item.slug} aria-label={item.title+' case study'}><ArrowUpRight/></Link>
   </div>
   <div className="buildBody"><div><h3><Link href={'/projects/'+item.slug}>{item.title}</Link></h3><p>{item.summary} {item.solution}</p>
    <div className="toolset">{item.tags.map(t=><span key={t}>{t}</span>)}</div></div>
    <Preview id={item.slug}/>
   </div>
  </article>
 </div>
}
export function Vault(){
 const [filter,set]=useState('All')
 const shown=certificates.filter(c=>filter==='All'||c.topic===filter)
 return <><div className="filters">{['All',...topics].map(t=><button key={t} aria-pressed={filter===t} onClick={()=>set(t)}>{t}</button>)}<small aria-live="polite">{shown.length} certificates</small></div>
 <div className="vault">{shown.map(c=><article key={c.title} className="spotPanel credential">
  <div className="issuer"><b>{c.summary}</b><small>{c.year}</small></div>
  <h3>{c.title}</h3>
  <div className="toolset">{c.tags.map(t=><span key={t}>{t}</span>)}</div>
  {c.credential&&<CopyID id={c.credential}/>}
  {c.url&&<a className="action" href={c.url} {...ext}>Verify credential <ArrowUpRight/></a>}
 </article>)}</div></>
}
const interests=[
 ['Football','FC Barcelona · Messi',Trophy,'I play football and follow Barça and Lionel Messi.'],
 ['Fitness','Consistency',Activity,'Running and strength training are part of my routine.'],
 ['Gaming','Story & strategy',Gamepad2,'Survival horror led me to build The Mask Within in Unity.'],
 ['Anime','Kimi ni Todoke · Blue Box',Film,'Another favourite is The Fragrant Flower Blooms with Dignity.'],
 ['YouTube','@TheDeepArchive',Youtube,'Programming, robotics and university life, from filming to editing.'],
 ['Languages','BN · EN · HI · JP N5',Languages,'Native Bengali, professional English and Hindi. I’m studying Japanese for JLPT N5.']
] as const
export function Beyond(){
 return <><a className="channelBanner" href={p.youtube} {...ext}><img src="/deep-archive.jpg" loading="lazy" width="1707" height="282" alt="The Deep Archive — watch Deep’s YouTube channel"/></a><div className="interests">{interests.map(([title,tag,Icon,body])=><article className="spotPanel" key={title}>
  <Icon/><h3>{title}</h3><small>{tag}</small><p>{body}</p>
  {title==='YouTube'&&<a id="youtube" href={p.youtube} {...ext}>Watch ↗</a>}
 </article>)}</div></>
}
export function Contact(){
 const [topic,set]=useState('Project'),[status,notify]=useState('')
 const links=[['Email',p.email],['GitHub',p.github],['LinkedIn',p.linkedin]]
 async function copy(label:string,value:string){
  try{await navigator.clipboard.writeText(value);notify(label+' copied')}catch{notify(value)}
  setTimeout(()=>notify(''),2400)
 }
 return <div className="inquiry">
  <div>{links.map(([label,value])=><div className="contactRow spotPanel" key={label}>
   <a href={label==='Email'?'mailto:'+value:value} {...ext}>{label} ↗<small>{value.replace('https://','')}</small></a>
   <button aria-label={'Copy '+label} onClick={()=>copy(label,value)}>{status===label+' copied'?<Check/>:<Copy/>}</button>
  </div>)}<p role="status">{status}</p></div>
  <form onSubmit={e=>{
   e.preventDefault()
   const data=new FormData(e.currentTarget)
   const body=String(data.get('message'))+'\n\n'+data.get('name')+'\n'+data.get('email')
   window.location.href='mailto:'+p.email+'?subject='+encodeURIComponent(topic+' inquiry')+'&body='+encodeURIComponent(body)
  }}>
   <small>What’s on your mind?</small>
   <div className="filters">{['Project','Research','Hackathon','Other'].map(t=><button type="button" aria-pressed={topic===t} key={t} onClick={()=>set(t)}>{t}</button>)}</div>
   <label>Name<input name="name" required autoComplete="name" maxLength={90}/></label>
   <label>Email<input name="email" required autoComplete="email" type="email" maxLength={180}/></label>
   <label>Message<textarea name="message" required rows={4} maxLength={1200}/></label>
   <button className="btn white">SEND MESSAGE →</button><p>Review and send the draft in your email app.</p>
  </form>
 </div>
}
