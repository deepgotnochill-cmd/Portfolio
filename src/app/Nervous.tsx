'use client'
import {useContext,useEffect,useRef,useState} from 'react'
import {Preferences} from './Signal'
import './nervous.css'

type Pt=[number,number]
const stops=[['content','Home'],['about','About'],['work','Work'],['journey','Journey'],['now','Now'],['beyond','Beyond'],['contact','Contact']]

/* Anatomy is painted once; the arc canvases exist only while a strike is alive */
function Nerves(){
 const host=useRef<HTMLDivElement>(null),quiet=useContext(Preferences)
 useEffect(()=>{
  const root=host.current!,still=quiet||matchMedia('(prefers-reduced-motion:reduce)').matches
  const canv=Array.from(root.querySelectorAll('canvas')),ctx=canv.map(c=>c.getContext('2d')!)
  let W=0,H=0,span=[[0,0],[0,0]],paths:{p:Pt[],root:number,z:number}[]=[],low=innerWidth<900,slow=0
  let seed=11
  const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
  const line=(c:CanvasRenderingContext2D,p:Pt[],n=p.length)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()}

  const build=()=>{
   W=innerWidth;H=innerHeight;low=W<900||slow>3;seed=11;paths=[]
   const lw=Math.min(520,Math.round(W*(W<900?.26:.28))),rw=Math.min(380,Math.round(W*.2))
   span=[[0,lw],[W-rw,rw]]
   canv.forEach((c,i)=>{const [x,w]=span[i%2];c.width=w;c.height=H;c.style.left=x+'px';c.style.width=w+'px';ctx[i].setTransform(1,0,0,1,-x,0);ctx[i].lineCap='round';ctx[i].lineJoin='round'})
   const paper=document.createElement('canvas');paper.width=W;paper.height=H
   const a=paper.getContext('2d')!;a.lineCap='round'
   let id=0
   /* a fibre wanders, tapers, and throws off thinner ones at uneven intervals */
   const grow=(x:number,y:number,dir:number,len:number,wide:number,depth:number,z:number,trail:Pt[],r:number)=>{
    const p:Pt[]=[[x,y]],kids:[number,number][]=[],steps=Math.max(5,len/13|0)
    let d=dir
    for(let i=1;i<=steps;i++){
     d+=(rnd()-.5)*.55+(dir-d)*.15
     const [px,py]=p[i-1],q:Pt=[px+Math.cos(d)*len/steps,py+Math.sin(d)*len/steps]
     p.push(q)
     a.lineWidth=Math.max(.35,wide*(1-i/steps*.72));line(a,[p[i-1],q])
     if(depth&&i>1&&i<steps&&rnd()<.24)kids.push([i,d])
    }
    const full=trail.concat(p)
    for(const [i,at] of kids){
     grow(p[i][0],p[i][1],at+(rnd()<.5?-1:1)*(.35+rnd()*.8),len*(.3+rnd()*.45),wide*(1-i/steps*.6)*.62,depth-1,z,trail.concat(p.slice(0,i+1)),r)
     if(z===2&&rnd()<.12){const [sx,sy]=p[i],s=a.createRadialGradient(sx,sy,0,sx,sy,9);s.addColorStop(0,'#9BB0CB');s.addColorStop(.35,'#3A6D9C99');s.addColorStop(1,'#3A6D9C00');const was=a.fillStyle;a.fillStyle=s;a.beginPath();a.ellipse(sx,sy,9,6,at,0,7);a.fill();a.fillStyle=was}
    }
    const [ex,ey]=p[p.length-1];a.beginPath();a.arc(ex,ey,.5+z*.35,0,7);a.fill()
    paths.push({p:full,root:r,z})
   }
   const layers=[['#3A6D9C',.34,.9,.75],['#5a8fc0',.46,1.8,1],['#8CC0EC',.6,3.2,1.15]] as const
   layers.forEach(([color,alpha,wide,reach],z)=>{
    if(low&&z===0)return
    a.strokeStyle=a.fillStyle=color;a.globalAlpha=alpha
    const n=low?3:4
    for(let i=0;i<n;i++)grow(34,H*(i+.25+rnd()*.5)/n,(rnd()-.5)*1.1,lw*reach*(.5+rnd()*.4),wide,2,z,[],id++)
    for(let i=0;i<2;i++)grow(W+4,H*(i+.2+rnd()*.6)/2,Math.PI+(rnd()-.5),rw*reach*(.6+rnd()*.3),wide*.8,2,z,[],id++)
   })
   /* spinal cord and vertebrae */
   const cord=(off:number)=>Array.from({length:Math.ceil(H/12)+1},(_,i):Pt=>[30+off+Math.sin(i*.22+off)*2.4,i*12])
   a.globalAlpha=.55;a.strokeStyle='#8CC0EC';a.lineWidth=1.4;line(a,cord(-2));a.globalAlpha=.3;line(a,cord(3))
   for(let y=14;y<H;y+=34){a.globalAlpha=.42;a.lineWidth=1.3
    a.beginPath();a.moveTo(17,y+5);a.quadraticCurveTo(22,y-5,30,y);a.quadraticCurveTo(38,y-5,43,y+5);a.stroke()
    a.beginPath();a.moveTo(23,y+7);a.quadraticCurveTo(30,y+3,37,y+7);a.stroke()}
   paths.push({p:cord(0),root:-1,z:2})
   span.forEach(([x,w],i)=>{const c=ctx[i];c.clearRect(x,0,w,H);c.drawImage(paper,x,0,w,H,x,0,w,H)
    const m=c.createLinearGradient(x,0,x+w,0);m.addColorStop(i?0:1,'#0000');m.addColorStop(.55,'#000')
    c.globalCompositeOperation='destination-in';c.fillStyle=m;c.fillRect(x,0,w,H);c.globalCompositeOperation='source-over'})
  }
  build()

  /* midpoint displacement: what separates lightning from a wiggly line */
  const jag=(p:Pt[],amp:number):Pt[]=>{
   let out=p.filter((_,i)=>i%2===0||i===p.length-1)
   for(let k=0;k<(low?2:3);k++,amp*=.55){
    const n:Pt[]=[out[0]]
    for(let i=1;i<out.length;i++){const [ax,ay]=out[i-1],[bx,by]=out[i],l=Math.hypot(bx-ax,by-ay)||1,o=(Math.random()-.5)*amp*2
     n.push([(ax+bx)/2-(by-ay)/l*o,(ay+by)/2+(bx-ax)/l*o],out[i])}
    out=n
   }
   return out
  }
  const fork=(p:Pt[])=>Array.from({length:low?2:4},()=>{
   const i=1+Math.random()*(p.length-2)|0,[x,y]=p[i],[px,py]=p[i-1],d=Math.atan2(y-py,x-px)+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),l=18+Math.random()*55
   return jag([[x,y],[x+Math.cos(d)*l*.35,y+Math.sin(d)*l*.35],[x+Math.cos(d)*l*.7,y+Math.sin(d)*l*.7],[x+Math.cos(d)*l,y+Math.sin(d)*l]],6)
  })
  type Strike={base:Pt[],bolt:Pt[],forks:Pt[][],near:Pt[][],born:number,power:number,stage:number}
  let strikes:Strike[]=[],raf=0,lastStrike=-9999,prev=0,py=scrollY
  const pass=(c:CanvasRenderingContext2D,s:Strike,color:string,width:number,alpha:number,n?:number)=>{
   if(alpha<=0)return
   c.strokeStyle=color;c.globalAlpha=alpha*s.power;c.lineWidth=width;line(c,s.bolt,n)
   c.lineWidth=width*.45;if(!n)s.forks.forEach(f=>line(c,f))
  }
  const frame=(t:number)=>{
   raf=0
   if(prev&&t-prev>34&&!low&&++slow===12)build()
   prev=t
   const moving=Math.abs(scrollY-py)>4;py=scrollY
   if(moving){strikes=[];prev=0}
   else{
    canv.slice(2).forEach((_,i)=>ctx[i+2].clearRect(span[i][0],0,span[i][1],H))
    strikes=strikes.filter(s=>t-s.born<950)
    for(const s of strikes){
     const age=t-s.born
     /* leader, return stroke, one flicker, long decay */
     const stage=age<190?0:age<270?1:age<330?2:age<400?3:4
     if(stage===3&&s.stage!==3){s.bolt=jag(s.base,9);s.forks=fork(s.bolt)}
     s.stage=stage
     const fade=Math.max(0,1-(age-400)/550)
     for(const i of [2,3]){const c=ctx[i]
      if(stage===0){pass(c,s,'#8CC0EC',.8,.55,Math.max(2,s.bolt.length*age/190|0));continue}
      const hot=stage===1?1:stage===2?.22:stage===3?.7:.3*fade*fade
      c.strokeStyle='#8CC0EC';c.lineWidth=1.1;c.globalAlpha=hot*.5*s.power;s.near.forEach(p=>line(c,p))
      if(!low)pass(c,s,'#3A6D9C',13,stage===4?.22*fade:hot*.3)
      pass(c,s,'#3A6D9C',6,stage===4?.4*fade:hot*.55)
      pass(c,s,'#8CC0EC',2.8,hot)
      if(stage<4)pass(c,s,'#EEF3FA',1.2,hot)
     }
    }
   }
   if(strikes.length)raf=requestAnimationFrame(frame)
   else{root.dataset.live='false';prev=0}
  }
  const strike=(base:Pt[],power=1,near:Pt[][]=[],force=false)=>{
   const now=performance.now()
   if(still||document.hidden||base.length<3||(!force&&now-lastStrike<1000))return
   lastStrike=now
   const bolt=jag(base,14)
   strikes.push({base,bolt,forks:fork(bolt),near,born:now,power,stage:0})
   root.dataset.live='true';if(!raf)raf=requestAnimationFrame(frame)
  }
  const from=(y:number,left=true,z=2)=>{
   const pool=paths.filter(q=>q.root>=0&&q.z===z&&(q.p[0][0]<W/2)===left).sort((a,b)=>Math.abs(a.p[0][1]-y)-Math.abs(b.p[0][1]-y))
   const best=pool.filter(q=>q.root===pool[0]?.root).sort((a,b)=>b.p.length-a.p.length)
   return {main:best[0]?.p??[],near:best.slice(1,6).map(q=>q.p)}
  }

  const ac=new AbortController(),on={signal:ac.signal,passive:true}
  let timer:ReturnType<typeof setTimeout>,idle:ReturnType<typeof setTimeout>,hover=0
  const wake=()=>{strike(paths[paths.length-1].p,1,[],true);timer=setTimeout(()=>{const f=from(H*.3);strike(f.main,1,f.near,true)},1050)}
  const html=document.documentElement
  const intro=new MutationObserver(()=>{if(!html.dataset.introActive){intro.disconnect();wake()}})
  const first=setTimeout(()=>{if(html.dataset.introActive)intro.observe(html,{attributeFilter:['data-intro-active']});else wake()},200)
  const murmur=()=>{idle=setTimeout(()=>{const f=from(Math.random()*H,Math.random()<.6,Math.random()<.5?1:2);strike(f.main,.5,[]);murmur()},5000+Math.random()*5000)}
  murmur()
  let section=-1,settle:ReturnType<typeof setTimeout>
  const arrive=()=>{clearTimeout(settle);settle=setTimeout(()=>{if(section<0)return;const f=from(H*(.2+.6*section/6));section=-1;strike(f.main,1,f.near)},220)}
  addEventListener('nerve-burst',e=>{section=(e as CustomEvent<number>).detail;arrive()},on)
  addEventListener('scroll',()=>{if(section>=0)arrive();if(strikes.length){strikes=[];root.dataset.live='false'}},on)
  const local=(x:number,y:number,power:number)=>{
   let best:Pt|undefined,dist=110
   for(const q of paths)for(const p of q.p){const d=Math.hypot(p[0]-x,p[1]-y);if(d<dist&&d>18){dist=d;best=p}}
   if(best)strike([best,[(best[0]*2+x)/3,(best[1]*2+y)/3],[(best[0]+x*2)/3,(best[1]+y*2)/3],[x,y]],power)
  }
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.timeStamp-hover>1400){hover=e.timeStamp;local(e.clientX,e.clientY,.55)}},on)
  addEventListener('pointerdown',e=>local(e.clientX,e.clientY,.9),on)
  let size:ReturnType<typeof setTimeout>
  addEventListener('resize',()=>{clearTimeout(size);size=setTimeout(build,200)},on)
  return()=>{ac.abort();intro.disconnect();[first,timer,idle,size,settle].forEach(clearTimeout);cancelAnimationFrame(raf)}
 },[quiet])
 return <div ref={host} className="storm" aria-hidden="true" data-live="false"><canvas className="nerves"/><canvas className="nerves"/><canvas className="nerves arc"/><canvas className="nerves arc"/></div>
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
   if(i!==was){was=i;setActive(i);dispatchEvent(new CustomEvent('nerve-burst',{detail:i}))}
  }
  let rest:ReturnType<typeof setTimeout>
  const crackle=()=>{const el=rail.current!;el.dataset.moving='true';clearTimeout(rest);rest=setTimeout(()=>{el.dataset.moving='false'},180)}
  addEventListener('scroll',crackle,{passive:true})
  const ask=()=>{raf||=requestAnimationFrame(paint)}
  const grown=new ResizeObserver(()=>{measure();ask()});grown.observe(document.body)
  addEventListener('scroll',ask,{passive:true})
  return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',ask);grown.disconnect();removeEventListener('scroll',crackle);clearTimeout(rest)}
 },[])
 return <nav ref={rail} className="spine" aria-label="Page sections">
  <i className="cord"/><i className="charge"/><i className="head"><svg viewBox="-20 -20 40 40"><path d="M-4-5L-9-9L-8-13L-14-17M5-3L11-8L10-11L16-13"/><path d="M-5 4L-11 6L-10 11L-15 15M4 5L8 11L13 11L15 18"/></svg></i>
  {stops.map(([id,label],i)=><button type="button" key={id} style={{top:`${i/(stops.length-1)*100}%`}} aria-current={i===active||undefined} aria-label={label}
   onClick={()=>travel(id)}>
   <span key={i===active?'on':'off'}>{label}</span></button>)}
 </nav>
}

export default function Nervous(){return <><Nerves/><Spine/></>}
