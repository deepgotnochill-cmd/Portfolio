'use client'
import {useEffect,useRef} from 'react'
import {useReducedMotion} from 'framer-motion'

const ice='#AFDDE5',cyan='#0FA4AF',dark='#003135',mid='#024950',rust='#964734'
const {sin,cos,exp,PI}=Math
type C=CanvasRenderingContext2D
function layer(paint:(c:C)=>void){
 const canvas=document.createElement('canvas')
 canvas.width=2200;canvas.height=1400
 const c=canvas.getContext('2d')!
 c.scale(2,2);paint(c);return canvas
}
function line(c:C,x:number,y:number,a:number,b:number,color:string,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function sky(c:C){
 let seed=17
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<580;i++){
  const x=rand()*1100,y=rand()*480
  c.globalAlpha=rand()*.8;c.fillStyle=ice;c.fillRect(x,y,1.3,1.3)
  if(i%30===0){line(c,x-4,y,x+4,y,ice,.65);line(c,x,y-4,x,y+4,ice,.65)}
 }
 c.globalAlpha=1
 c.translate(709,235)
 for(const r of [132,141,196]){
  c.strokeStyle='rgba(175,221,229,.3)';c.lineWidth=.8;c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke()
 }
 for(let i=0;i<120;i++){
  line(c,0,-196,0,i%5?-199:-204,cyan,.75);c.rotate(PI/60)
 }
 c.beginPath();c.arc(0,0,118,0,2*PI);c.clip()
 c.fillStyle=rust;c.fillRect(-120,-120,240,240)
 for(let i=0;i<25;i++)line(c,-120,-40+i*7,120,-40+i*7,dark,i*.19+.5)
}
function ridge(c:C,k:number){
 const color=[cyan,cyan,ice][k]
 const hill=(x:number,m:number,w:number)=>exp(-((x-m)**2)/(w*w))
 function height(x:number,t:number){
  const a=x+55*sin(t*6+x*.011+k)+45*t
  const d=k===0?150*hill(a,870,125)+105*hill(a,440,115):k===1?182*hill(a,588,155)+130*hill(a,1010,134):200*hill(a,820,140)+108*hill(a,370,134)
  return 309+k*68+260*t-d*(1-t*.9)+15*sin(a*.034)+7*sin(a*.074+t*4)+3*sin(a*.14)+2*cos(a*.24)
 }
 let prev:number[]=[]
 for(let j=0;j<74;j++){
  const t=j/73,ys=[]
  for(let x=0;x<=1100;x+=4)ys.push(height(x,t))
  c.beginPath();ys.forEach((y,i)=>c.lineTo(i*4,y));c.lineTo(1100,700);c.lineTo(0,700);c.closePath()
  c.fillStyle=k===1?mid:dark;c.fill()
  c.strokeStyle=color;c.globalAlpha=(j===0?.98:.76*(1-t)**2+.08);c.lineWidth=j===0?1.65:.78;c.stroke()
  if(prev.length)for(let i=0;i<ys.length;i+=2)line(c,i*4,prev[i],i*4,ys[i],color,.45)
  c.globalAlpha=1;prev=ys
 }
}
function viaduct(c:C){
 c.fillStyle=dark
 for(let x=0;x<1100;x+=94){
  c.beginPath();c.moveTo(x,465);c.lineTo(x+94,465);c.lineTo(x+94,680);c.lineTo(x+86,680)
  c.arc(x+47,526,39,0,PI,true);c.lineTo(x+8,680);c.lineTo(x,680);c.closePath()
  c.fill();c.strokeStyle=cyan;c.lineWidth=1;c.stroke()
  for(let i=0;i<12;i++)line(c,x,495+i*13,x+8,495+i*13,cyan,.5)
 }
 for(let i=0;i<3;i++)line(c,0,464+i*5,1100,464+i*5,i?cyan:ice,1.6)
 for(let x=0;x<1100;x+=155){
  line(c,x,465,x,382,mid,5);line(c,x,465,x,382,cyan,1)
  line(c,x-10,391,x+10,391,cyan,2)
  c.beginPath();c.moveTo(x,391);c.quadraticCurveTo(x+78,416,x+155,391);c.strokeStyle=ice;c.lineWidth=.8;c.stroke()
 }
}
function train(c:C){
 c.translate(145,0)
 for(let i=0;i<7;i++){
  const x=i*103
  c.fillStyle=rust;c.strokeStyle=ice;c.lineWidth=1.2;c.beginPath()
  c.moveTo(x+100,458);c.lineTo(x,458)
  if(i)c.lineTo(x,425);else c.quadraticCurveTo(7,435,40,425)
  c.lineTo(x+100,425);c.closePath();c.fill();c.stroke()
  c.fillStyle=dark;c.fillRect(x+(i?0:27),431,i?100:73,14)
  if(!i){c.beginPath();c.moveTo(12,445);c.lineTo(30,432);c.lineTo(36,432);c.lineTo(25,445);c.fillStyle=ice;c.fill()}
  for(let j=i?0:3;j<8;j++){c.fillStyle=ice;c.fillRect(x+5+j*12,434,8,8)}
  line(c,x+4,452,x+100,452,ice,1.5)
  for(const dx of [18,26,78,86]){c.fillStyle=dark;c.beginPath();c.arc(x+dx,460,3,0,PI*2);c.fill();c.stroke()}
 }
 const glow=c.createLinearGradient(-140,0,5,0)
 glow.addColorStop(0,'transparent');glow.addColorStop(1,ice)
 c.fillStyle=glow;c.beginPath();c.moveTo(6,452);c.lineTo(-140,430);c.lineTo(-140,470);c.fill()
}
function forest(c:C){
 for(let x=0;x<1100;x+=4){
  const y=609+31*sin(x*.014)-95*cos(x*.0065)
  const h=18+47*(.5+.5*sin(x*41))*Math.max(.25,cos(x*.0065))
  c.fillStyle=dark;c.fillRect(x,y,5,700-y)
  for(let j=0;j<4;j++){
   const w=h*(.08+.035*j),b=y-h+j*h*.21
   c.beginPath();c.moveTo(x,b);c.lineTo(x-w,b+h*.46);c.lineTo(x+w,b+h*.46);c.fill()
  }
 }
}
export default function WireframeMountains(){
 const ref=useRef<HTMLCanvasElement>(null),reduce=useReducedMotion()
 useEffect(()=>{
  const canvas=ref.current!,c=canvas.getContext('2d')!
  const dpr=Math.min(window.devicePixelRatio || 1, 2)
  canvas.width=Math.round(1000*dpr);canvas.height=Math.round(680*dpr)
  c.scale(canvas.width/2000,canvas.height/1360)
  const layers=[layer(sky),...[0,1,2].map(k=>layer(ctx=>ridge(ctx,k))),layer(viaduct),layer(forest)]
  const express=layer(train)
  let mx=0,my=0,x=0,y=0,raf=0,visible=false
  function frame(){
   raf=0
   x+=(mx-x)*.1;y+=(my-y)*.1
   const depth=reduce?0:Math.min(scrollY,1100)
   c.clearRect(0,0,2000,1360)
   for(let i=0;i<6;i++){
    const dx=-50+x*(i+1)*3,dy=(y*2+depth*.028)*(6-i)
    if(i===4){c.save();c.translate(dx*2,dy*2);c.drawImage(express,2*(390-depth*.44),0);c.restore()}
    c.drawImage(layers[i],dx*2,dy*2)
   }
   if(Math.abs(mx-x)+Math.abs(my-y)>.005)request()
  }
  function request(){if(!raf&&visible&&!document.hidden&&!reduce)raf=requestAnimationFrame(frame)}
  function move(e:PointerEvent){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;request()}
  function sync(){
   if(!visible||document.hidden){cancelAnimationFrame(raf);raf=0}
   else request()
  }
  document.addEventListener('visibilitychange',sync)
  const obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  obs.observe(canvas);frame()
  if(!reduce){window.addEventListener('pointermove',move);window.addEventListener('scroll',request,{passive:true})}
  return ()=>{document.removeEventListener('visibilitychange',sync);obs.disconnect();cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);window.removeEventListener('scroll',request)}
 },[reduce])
 return <canvas ref={ref} width="2000" height="1360" className="land" aria-hidden/>
}
