'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,Maximize2,X} from 'lucide-react'

export default function Monitor({url,title,children,camera=false}:{url?:string,title:string,children:React.ReactNode,camera?:boolean}){
 const box=useRef<HTMLDivElement>(null)
 const modal=useRef<HTMLDialogElement>(null)
 const [large,expand]=useState(false)
 const [near,setNear]=useState(false)
 useEffect(()=>{
  if(!url)return
  if(!('IntersectionObserver' in window)){setNear(true);return}
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){setNear(true);observer.disconnect()}
  },{rootMargin:'300px 0px'})
  observer.observe(box.current!)
  return ()=>observer.disconnect()
 },[url])
 const [ready,show]=useState(false)
 useEffect(()=>{
  const screen=box.current!
  const resize=new ResizeObserver(([entry])=>{
   screen.style.setProperty('--ratio',String(entry.contentRect.width/1280))
  })
  resize.observe(screen)
  return ()=>resize.disconnect()
 },[])
 return <div className="machine">
  <div className="bezel">
   <div className="monitor" ref={box}>
    {url?<div className="preview realApp">
     {!ready&&<span className="waiting">{title}</span>}
     {near&&<iframe style={{opacity:ready?1:0}} title={title+' live overview'} src={url} loading="lazy" tabIndex={-1} aria-hidden="true" sandbox="allow-scripts allow-same-origin" onLoad={()=>show(true)}/> }
     <button className="expandArea" type="button" aria-label={'Expand '+title+' live preview'} onClick={()=>{expand(true);modal.current?.showModal()}}><span className="zoom"><Maximize2/> Expand</span></button>
    </div>:children}
   </div>
  </div>
  <div className="stand" aria-hidden="true"/>
  {url&&<>
   <a className="launchSite" href={url} target="_blank" rel="noopener noreferrer">Launch {title} <ArrowUpRight/></a>
   <dialog className="appWindow" ref={modal} onClose={()=>expand(false)} aria-label={title+' live app'}>
    <div><a href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a>
     <button onClick={()=>modal.current?.close()} aria-label="Close app"><X/></button></div>
    {large&&<iframe title={'Use '+title} src={url} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" allow={camera?"fullscreen; camera https://deepgotnochill-cmd.github.io":"fullscreen"}/>}
   </dialog>
  </>}
 </div>
}
