'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,Maximize2,Play,X} from 'lucide-react'

export default function Monitor({url,title,children,camera=false}:{url?:string,title:string,children:React.ReactNode,camera?:boolean}){
 const box=useRef<HTMLDivElement>(null)
 const modal=useRef<HTMLDialogElement>(null)
 const [large,expand]=useState(false)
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
    {url?<div className="preview realApp flex flex-col items-center justify-center bg-[#06181b] p-6 text-center">
     <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#0FA4AF]/30 bg-[#024950]/70 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-[#AFDDE5]">
      <Play className="h-3 w-3"/> Interactive Sandbox
     </div>
     <span className="font-mono text-sm sm:text-base font-semibold tracking-wide text-[#F4FBFC]">{title}</span>
     <span className="mt-1 max-w-[90%] truncate font-mono text-[11px] text-[#AFDDE5]/65">{url.replace('https://','')}</span>
     <button className="expandArea" type="button" aria-label={'Expand '+title+' live preview'} onClick={()=>{expand(true);modal.current?.showModal()}}>
      <span className="zoom"><Maximize2/> Launch Preview</span>
     </button>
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
