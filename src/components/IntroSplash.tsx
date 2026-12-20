'use client'
import {useLayoutEffect,useRef,useState} from 'react'

let hasPlayedIntro = false
const cuts = ['0 0,100% 0,100% 36%,0 64%','0 64%,100% 36%,100% 100%,0 100%']

export default function IntroSplash(){
 const [active,setActive]=useState(true)
 const root=useRef<HTMLDivElement>(null)
 const claimed=useRef(false)
 useLayoutEffect(()=>{
  if(!active)return
  if(hasPlayedIntro&&!claimed.current){setActive(false);return}
  claimed.current=hasPlayedIntro=true
  const el=root.current!,html=document.documentElement
  html.dataset.intro='true'
  const sync=()=>window.dispatchEvent(new Event('intro-scroll'))
  sync()
  function unlock(){
   if(!html.dataset.intro)return
   delete html.dataset.intro
   sync()
  }
  function finish(){unlock();setActive(false)}
  function key(e:KeyboardEvent){
   if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();finish()}
  }
  window.addEventListener('keydown',key,true)
  const fallback=setTimeout(finish,2200)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const release=setTimeout(unlock,reduced?230:1390)
  const animations:Animation[]=[]
  function play(node:Element,frames:Keyframe[],duration:number,delay=0,easing='linear'){
   const a=node.animate(frames,{duration,delay,easing,fill:'both'})
   animations.push(a)
   return a
  }
  if(reduced){
   play(el,[{opacity:1},{opacity:0}],250).onfinish=finish
  }else{
   el.querySelectorAll('.deep-cut').forEach((half,i)=>{
    const word=half.firstElementChild!
    play(word,[{opacity:0,transform:'scale(1.08)'},{opacity:1,transform:'scale(1)'}],420,0,'ease-out')
    Array.from(word.children).forEach((letter,j)=>{
     play(letter,[{transform:'translateX('+((j-1.5)*.06)+'em)'},{transform:'none'}],420,0,'ease-out')
    })
    play(word,[{transform:'none'},{transform:'translate3d(2px,-1px,0)'},{transform:'none'}],90,670).effect?.updateTiming({fill:'forwards'})
    play(half.lastElementChild!,[{opacity:0},{opacity:1,offset:.45},{opacity:1,offset:.74},{opacity:0}],560)
    const dir=i?1:-1
    const exit=play(half,[{transform:'none'},{transform:'translate3d('+dir*18+'vw,'+dir*72+'vh,0)'}],660,760,'cubic-bezier(.77,0,.175,1)')
    if(i)exit.onfinish=finish
   })
   const beam=el.lastElementChild!.firstElementChild!
   play(beam,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],340,420,'cubic-bezier(.65,0,.16,1)')
   play(beam,[{opacity:0},{opacity:.85,offset:.1},{opacity:1,offset:.58},{opacity:0}],540,420)
  }
  return ()=>{
   clearTimeout(fallback);clearTimeout(release)
   window.removeEventListener('keydown',key,true)
   animations.forEach(a=>a.cancel())
   unlock()
  }
 },[active])
 if(!active)return null
 return <div ref={root} className="deep-intro" aria-hidden="true" onClick={()=>setActive(false)}>
  {cuts.map(cut=><div key={cut} className="deep-cut" style={{clipPath:'polygon('+cut+')'}}>
   <div>{Array.from('DEEP',(letter,i)=><span key={i}>{letter}</span>)}</div>
   <div>PORTFOLIO // 2026</div>
  </div>)}
  <div className="deep-line"><div/></div>
 </div>
}
