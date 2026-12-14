'use client'
import {useEffect,useRef,useState} from 'react'
import {X} from 'lucide-react'
import {projects,type Project} from '@/data/portfolio'

function Sandbox({project}:{project:Project}){
 const [mobile,setMobile]=useState(false)
 const [width,measure]=useState(0)
 const stage=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const observer=new ResizeObserver(([entry])=>measure(entry.contentRect.width))
  observer.observe(stage.current!)
  return ()=>observer.disconnect()
 },[])
 const frameWidth=mobile?390:1280
 const scale=Math.min(1,width/frameWidth)
 const height=mobile?844:Math.max(800,Math.round(480/(scale||1)))
 return <>
  <div className="caseActions">
   {['Desktop','Mobile'].map((label,index)=><button key={label} aria-pressed={mobile===!!index} onClick={()=>setMobile(!!index)}>{label}</button>)}
   <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
  </div>
  <p>Use a new tab if embedding or camera access is blocked.</p>
  <div className="frameStage" ref={stage} style={{height:height*scale}}>
   {width>0&&<iframe title={project.title+' live sandbox'} src={project.liveUrl}
    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
    allow={project.slug==='hand-frame-ar-studio'?'camera https://deepgotnochill-cmd.github.io':"camera 'none'"}
    referrerPolicy="no-referrer" style={{width:frameWidth,height,transform:'scale('+scale+')'}}/>}
  </div>
 </>
}

export default function CaseDrawer({closeMenu}:{closeMenu:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 const returnPath=useRef<string|null>(null)
 const [project,select]=useState<Project|null>(null)
 const [live,preview]=useState(false)

 useEffect(()=>{
  function follow(e:MouseEvent){
   if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!(e.target instanceof Element))return
   const anchor=e.target.closest('a')
   if(!anchor||anchor.origin!==location.origin||anchor.target==='_blank')return
   const item=projects.find(x=>anchor.pathname==='/projects/'+x.slug)
   if(!item)return
   e.preventDefault()
   e.stopPropagation()
   closeMenu()
   preview(false)
   returnPath.current=location.pathname+location.search+location.hash
   history.pushState({caseSlug:item.slug},'','/projects/'+item.slug)
   select(item)
  }
  function onPopState(){
   if(dialog.current?.open){
    returnPath.current=null
    dialog.current.close()
   }
  }
  document.addEventListener('click',follow,true)
  window.addEventListener('popstate',onPopState)
  return ()=>{
   document.removeEventListener('click',follow,true)
   window.removeEventListener('popstate',onPopState)
  }
 },[closeMenu])

 useEffect(()=>{
  if(project&&dialog.current){
   dialog.current.showModal()
   dialog.current.scrollTop=0
  }
 },[project])

 function handleClose(){
  if(returnPath.current&&location.pathname.startsWith('/projects/')){
   history.replaceState(null,'',returnPath.current)
  }
  returnPath.current=null
  select(null)
 }

 return <dialog ref={dialog} className="caseDrawer" aria-labelledby="case-title" onClose={handleClose}
  onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
  {project&&<div className="casePaper">
   <div className="caseTop"><small>{project.year} · {project.category}</small>
    <button aria-label="Close case study" onClick={()=>dialog.current?.close()}><X/></button>
   </div>
   <h2 id="case-title">{project.title}</h2>
   <em>{project.subtitle||project.field}</em>
   <div className="caseActions">
    <button aria-pressed={!live} onClick={()=>preview(false)}>Overview & Architecture</button>
    {project.liveUrl&&<button aria-pressed={live} onClick={()=>preview(true)}>Interactive Live Sandbox</button>}
   </div>
   {live&&project.liveUrl?<Sandbox project={project}/>:<>
    <p>{project.summary}</p>
    <h3>Problem</h3><p>{project.problem}</p>
    <h3>Architecture</h3>
    <ol>{project.architecture.map((step,i)=><li key={step}><small>0{i+1}</small>{step}</li>)}</ol>
    <div className="toolset">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <div className="caseActions">
     {project.liveUrl&&<a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Deployment ↗</a>}
     {project.repoUrl&&<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source Code ↗</a>}
     <a href={'/projects/'+project.slug} target="_blank" rel="noopener noreferrer">Full case study ↗</a>
    </div>
   </>}
  </div>}
 </dialog>
}
