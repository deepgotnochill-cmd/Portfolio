'use client'
import {useContext,useEffect,useRef,useState} from 'react'
import {Preferences} from './Signal'
import './nervous.css'

type Pt=[number,number]
const stops=[['content','Home'],['about','About'],['work','Work'],['journey','Journey'],['now','Now'],['beyond','Beyond'],['contact','Contact']]

/* The nerves are painted once. Only the travelling impulses redraw. */
function Nerves(){
 const base=useRef<HTMLCanvasElement>(null),live=useRef<HTMLCanvasElement>(null),quiet=useContext(Preferences)
 useEffect(()=>{
  /* Two side strips, not a full-screen layer: less than half the pixels to composite */
  const sides=[base.current!,live.current!],ctx=sides.map(c=>c.getContext('2d')!)
  const paper=document.createElement('canvas'),bx=paper.getContext('2d')!
  let span:[number,number][]=[]
  const still=quiet||matchMedia('(prefers-reduced-motion:reduce)').matches
  const sprite=document.createElement('canvas');sprite.width=sprite.height=28
  const sx=sprite.getContext('2d')!,g=sx.createRadialGradient(14,14,0,14,14,14)
  g.addColorStop(0,'#EEF3FA');g.addColorStop(.18,'#8CC0EC');g.addColorStop(1,'#3A6D9C00');sx.fillStyle=g;sx.fillRect(0,0,28,28)
  let W=0,H=0,routes:Pt[][]=[],pulses:{r:number,i:number,v:number}[]=[],dirty:Pt[]=[]
  const strength=(x:number)=>.17+.55*Math.pow(Math.abs(x/W-.5)*2,2)

  const build=()=>{
   W=innerWidth;H=innerHeight
   paper.width=W;paper.height=H
   const lw=Math.round(W<900?W*.3:Math.min(620,W*.3)),rw=Math.round(W<900?W*.22:Math.min(460,W*.22))
   span=[[0,lw],[W-rw,rw]]
   sides.forEach((c,i)=>{c.width=span[i][1];c.height=H;c.style.left=span[i][0]+'px';c.style.width=span[i][1]+'px'})
   let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
   routes=[];pulses=[];dirty=[]
   const grow=(x:number,y:number,a:number,len:number,depth:number,path:Pt[])=>{
    const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len,bend=(rnd()-.5)*len*.5
    const cx=(x+ex)/2-Math.sin(a)*bend,cy=(y+ey)/2+Math.cos(a)*bend
    const pts:Pt[]=Array.from({length:13},(_,i)=>{const t=i/12,u=1-t;return [u*u*x+2*u*t*cx+t*t*ex,u*u*y+2*u*t*cy+t*t*ey]})
    bx.globalAlpha=strength((x+ex)/2);bx.lineWidth=.4+depth*.4
    bx.beginPath();pts.forEach(([px,py],i)=>i?bx.lineTo(px,py):bx.moveTo(px,py));bx.stroke()
    bx.beginPath();bx.arc(ex,ey,1+depth*.5,0,7);bx.fill()
    const next=path.concat(pts)
    if(!depth){routes.push(next);return}
    for(const side of [-1,1])grow(ex,ey,a+side*(.22+rnd()*.5),len*(.68+rnd()*.2),depth-1,next)
   }
   bx.clearRect(0,0,W,H);bx.strokeStyle='#5d9bd0';bx.fillStyle='#8CC0EC';bx.lineCap='round'
   const small=W<900,roots=small?3:5,x0=small?6:30
   for(let i=0;i<roots;i++){const y=H*(i+.5)/roots;grow(x0,y,(rnd()-.5)*.8,W*(small?.17:.11),small?3:4,[])}
   for(let i=0;i<(small?2:4);i++){const y=H*(i+.7)/(small?2.4:4.4);grow(W,y,Math.PI+(rnd()-.5),W*.1,3,[])}
   /* fade each strip out towards the reading column, then show it */
   span.forEach(([x,w],i)=>{ctx[i].drawImage(paper,x,0,w,H,0,0,w,H);const m=ctx[i].createLinearGradient(0,0,w,0)
    m.addColorStop(i?0:1,'#0000');m.addColorStop(.5,'#000');ctx[i].globalCompositeOperation='destination-in';ctx[i].fillStyle=m;ctx[i].fillRect(0,0,w,H);ctx[i].globalCompositeOperation='source-over'})
   bx.clearRect(0,0,W,H);span.forEach(([x],i)=>bx.drawImage(sides[i],x,0))
  }
  build()
  const side=(x:number)=>x<span[0][1]?0:x>=span[1][0]?1:-1
  const restore=(x:number,y:number)=>{const i=side(x);if(i<0)return;const lx=x-span[i][0]
   ctx[i].clearRect(lx-15,y-15,30,30);ctx[i].drawImage(paper,x-15,y-15,30,30,lx-15,y-15,30,30)}

  const fire=(r:number,v=1.1)=>{if(!still&&pulses.length<36)pulses.push({r,i:0,v})}
  const near=(x:number,y:number,reach:number,max:number)=>{
   let n=0
   for(let r=0;r<routes.length&&n<max;r++){const e=routes[r][routes[r].length-1];if(Math.hypot(e[0]-x,e[1]-y)<reach){fire(r,1.8);n++}}
  }
  let raf=0,last=0,beat=0,py=scrollY,boost=1,touched=0
  const frame=(t:number)=>{
   raf=requestAnimationFrame(frame)
   if(t-last<32)return
   last=t
   /* hold still while the page is moving: scrolling gets the whole frame budget */
   if(Math.abs(scrollY-py)>4){py=scrollY;boost=2.2;return}
   boost+=(1-boost)*.1;py=scrollY
   for(const [x,y] of dirty)restore(x,y)
   dirty=[]
   /* a slow heartbeat, plus the odd stray signal */
   if(t-beat>3600){beat=t;for(let k=0;k<7;k++)fire((k*17+(t|0))%routes.length)}
   if(pulses.length<8&&Math.random()<.2)fire(Math.random()*routes.length|0,.8)
   pulses=pulses.filter(p=>{
    p.i+=p.v*boost
    const path=routes[p.r]
    if(p.i>=path.length+8)return false
    for(let k=0;k<4;k++){
     const q=path[Math.floor(p.i-k*2)]
     if(!q)continue
     const size=22-k*4
     const n=side(q[0])
     if(n<0)continue
     ctx[n].globalAlpha=Math.min(.72,strength(q[0])*1.3)*(1-k*.22)
     ctx[n].drawImage(sprite,q[0]-span[n][0]-size/2,q[1]-size/2,size,size);ctx[n].globalAlpha=1;dirty.push(q)
    }
    return true
   })
  }
  if(!still)raf=requestAnimationFrame(frame)

  const ac=new AbortController(),on={signal:ac.signal,passive:true}
  let timer:ReturnType<typeof setTimeout>
  addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(build,200)},on)
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.timeStamp-touched>160){touched=e.timeStamp;near(e.clientX,e.clientY,80,2)}},on)
  addEventListener('pointerdown',e=>near(e.clientX,e.clientY,240,8),on)
  addEventListener('nerve-burst',()=>{for(let k=0;k<14;k++)fire((k*7)%routes.length,2.2)},on)
  return()=>{ac.abort();clearTimeout(timer);cancelAnimationFrame(raf)}
 },[quiet])
 return <><canvas ref={base} className="nerves" aria-hidden="true"/><canvas ref={live} className="nerves" aria-hidden="true"/></>
}

/* Content can grow while scrolling past it, so check the landing and correct it */
function travel(id:string){
 const el=document.getElementById(id)
 if(!el)return
 const behavior=matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'
 let tries=3
 const land=()=>{if(tries-->0&&Math.abs(el.getBoundingClientRect().top-100)>40){addEventListener('scrollend',land,{once:true});el.scrollIntoView({behavior})}}
 el.scrollIntoView({behavior});addEventListener('scrollend',land,{once:true})
}

/* The left rail: a spinal column that shows where you are and takes you anywhere */
function Spine(){
 const rail=useRef<HTMLElement>(null),[active,setActive]=useState(0)
 useEffect(()=>{
  let raf=0,was=0,tops:number[]=[],height=1
  const measure=()=>{tops=stops.map(([id])=>{const n=document.getElementById(id);return n?n.getBoundingClientRect().top+scrollY:0});height=document.documentElement.scrollHeight}
  const paint=()=>{
   raf=0
   const el=rail.current!,y=scrollY+innerHeight*.45
   let i=0;tops.forEach((t,k)=>{if(k&&t&&t<=y)i=k})
   const end=tops[i+1]??height,from=i?tops[i]:innerHeight*.45
   const pos=Math.min(1,(i+Math.max(0,Math.min(1,(y-from)/Math.max(1,end-from))))/(stops.length-1))
   el.style.setProperty('--at',String(pos))
   if(i!==was){was=i;setActive(i);dispatchEvent(new Event('nerve-burst'))}
  }
  const ask=()=>{raf||=requestAnimationFrame(paint)}
  const grown=new ResizeObserver(()=>{measure();ask()});grown.observe(document.body)
  addEventListener('scroll',ask,{passive:true})
  return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',ask);grown.disconnect()}
 },[])
 return <nav ref={rail} className="spine" aria-label="Page sections">
  <i className="cord"/><i className="charge"/><i className="head"/>
  {stops.map(([id,label],i)=><button type="button" key={id} style={{top:`${i/(stops.length-1)*100}%`}} aria-current={i===active||undefined} aria-label={label}
   onClick={()=>travel(id)}>
   <span key={i===active?'on':'off'}>{label}</span></button>)}
 </nav>
}

export default function Nervous(){return <><Nerves/><Spine/></>}
