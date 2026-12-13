'use client'
import {motion,useScroll,useSpring,useTransform,useVelocity,useAnimationFrame,useMotionValue,useReducedMotion} from 'framer-motion'
import {useRef} from 'react'
export function TrainTrackProgress({index}:{index:number}){
 const {scrollYProgress}=useScroll()
 const smooth=useSpring(scrollYProgress,{stiffness:220,damping:30})
 const scaleX=useReducedMotion()?scrollYProgress:smooth
 const left=useTransform(scaleX,[0,1],['0%','100%'])
 return <div className="track" aria-hidden><motion.div style={{scaleX}}/><motion.b style={{left}}/><small>0{index}</small></div>
}
const words='AI SYSTEMS · FULL-STACK · IIT GUWAHATI · UNIVERSITY OF DELHI · REVLYTH · BAHI ATLAS · AQUANOVA · THE DEEP ARCHIVE · '
export function Marquee(){
 const {scrollY}=useScroll()
 const speed=useSpring(useVelocity(scrollY),{damping:28,stiffness:120})
 const boost=useTransform(speed,[-2500,0,2500],[180,0,180])
 const x=useMotionValue(0),ref=useRef<HTMLDivElement>(null),reduce=useReducedMotion()
 useAnimationFrame((_,dt)=>{
  if(reduce||!ref.current)return
  const size=ref.current.offsetWidth/4
  if(size)x.set((x.get()-(34+boost.get())*Math.min(50,dt)/1000)%size)
 })
 return <div className="ticker" aria-hidden><motion.div ref={ref} style={{x}}>{[0,1,2,3].map(i=><span key={i}>{words}</span>)}</motion.div></div>
}
export function Banner({title}:{title:string}){
 const target=useRef<HTMLDivElement>(null)
 const {scrollYProgress}=useScroll({target,offset:['start end','end center']})
 const x=useTransform(scrollYProgress,[0,1],['-8%','0%']),scale=useTransform(scrollYProgress,[0,1],[.9,1])
 return <div ref={target} className="banner"><motion.div style={useReducedMotion()?{}:{x,scale}}>{title}</motion.div></div>
}
