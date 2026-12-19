'use client'
import {useState} from 'react'
import {motion,useReducedMotion,useSpring,type MotionValue} from 'framer-motion'
import dynamic from 'next/dynamic'
const WireframeMountains=dynamic(()=>import('./WireframeMountains'),{ssr:false})

export default function Portrait({face,mountains}:{face:MotionValue<number>,mountains:MotionValue<number>}){
 const reduce=useReducedMotion()
 const tiltX=useSpring(0,{stiffness:210,damping:24})
 const tiltY=useSpring(0,{stiffness:210,damping:24})
 function reset(){tiltX.set(0);tiltY.set(0)}
 const [landscape,set]=useState(false)
 return <div className="scene" data-landscape={landscape}>
   {landscape&&<motion.div className="railDepth" style={reduce?{}:{y:mountains}}><WireframeMountains/></motion.div>}
  <motion.div style={reduce?{}:{y:face}} onPointerLeave={reset} onPointerCancel={reset}
    onPointerMove={e=>{
      if(reduce||landscape||e.pointerType!=='mouse')return
      const r=e.currentTarget.getBoundingClientRect()
      tiltX.set((.5-(e.clientY-r.top)/r.height)*7)
      tiltY.set(((e.clientX-r.left)/r.width-.5)*9)
    }}>
  <button type="button" aria-label={landscape?'Show illustrated avatar':'Reveal the mountain railway'} title={landscape?'Back to portrait':'See the train'} aria-pressed={landscape} className="persona" onClick={()=>{reset();set(!landscape)}}>
   <motion.svg style={reduce?{}:{transformPerspective:900,rotateX:tiltX,rotateY:tiltY}} viewBox="0 0 490 535" fill="#07191b" stroke="#07191b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
     <clipPath id="bust"><path d="M0 0H490V496Q245 545 0 496Z"/></clipPath>
     <linearGradient id="jacket" x1="0" y1="0" x2="1" y2=".35"><stop stopColor="#be6950"/><stop offset="1" stopColor="#964734"/></linearGradient>
    <g id="deepPortrait" clipPath="url(#bust)">
     <path d="M23 531Q29 419 120 394Q108 338 191 344L311 345Q392 338 374 397Q461 413 470 531Z" fill="url(#jacket)"/>
     <path d="M51 449Q100 409 135 413L161 428L121 397Q78 406 51 449M324 444L367 386L375 396Q447 413 470 529H392L393 456L372 503L365 443Z" fill="#713327" stroke="none"/>
     <path d="M147 387Q239 495 346 387L303 364L297 310H193L187 368Z" fill="#f2cfad"/>
     <path d="M187 364Q244 425 300 365V309H194Z" stroke="none" fill="#c98e70"/>
     <path d="M131 370Q142 404 244 442Q351 406 361 371M86 475L98 537M401 477L388 535" fill="none"/>
     <path d="M194 437L190 500M294 437L300 491" stroke="#f4fbfc" strokeWidth="6"/>
     <path d="M352 458l-18 16 18 16m20-32 18 16-18 16" fill="none" stroke="#afdde5" strokeWidth="6"/>
     <g className="headArt">
      <path d="M90 247Q24 192 65 127Q37 137 34 101Q80 126 106 75Q141 34 204 45Q191 31 208 12Q215 40 269 32Q332 18 362 73Q395 79 412 113Q435 116 442 97Q448 139 416 147Q453 211 395 267Z"/>
      <path d="M107 203C46 173 46 280 116 277M384 203C442 173 442 274 377 277" fill="#f2cfad"/>
      <path d="M103 169Q128 71 239 75Q365 71 388 169L378 251C372 321 291 370 245 370C185 370 110 311 108 252Z" fill="#f6d6b5"/>
      <path d="M361 159L381 183L374 252Q365 297 320 332Q256 377 211 358Q300 350 334 283Q360 209 340 150Z" stroke="none" fill="#dfab87"/>
      <path d="M90 163L113 233Q133 199 124 150Q178 188 206 136Q171 155 173 122Q247 189 274 119Q240 145 248 98Q302 155 340 128L378 212L400 138Q345 64 234 59Q135 66 90 163Z"/>
      <path d="M98 120Q122 81 170 76M302 70Q334 73 356 99M147 105L171 94" stroke="#1b3638" fill="none" strokeWidth="9"/>
      <path d="M145 195Q171 183 200 194M279 193Q312 183 338 196" fill="none" strokeWidth="10"/>
      <g className="eyes">
       {[178,305].map(x=><g key={x}>
        <ellipse cx={x} cy="242" rx="10" ry="17"/>
        <circle cx={x-3} cy="235" r="3.7" fill="#f4fbfc" stroke="none"/>
       </g>)}
      </g>
      <path d="M110 220L136 228M220 230Q241 217 261 230M346 224L379 215" fill="none"/>
      {[135,261].map(x=><g key={x} transform={'translate('+x+' 212)'}>
       <path d="M2 7Q40 -3 84 5Q94 68 43 68Q-6 67 2 7Z" fill="#0fa4af" fillOpacity=".08" strokeWidth="6"/>
       <path d="M13 27L24 15" stroke="#f4fbfc" strokeWidth="4"/>
      </g>)}
      <path d="M240 257L233 272L245 274" fill="none" stroke="#b47f61" strokeWidth="5"/>
      <path d="M205 301Q228 278 245 286Q259 279 284 300Q253 292 245 296Q234 293 205 301Z" stroke="none" fill="#382821"/>
      <path d="M219 307Q249 318 275 299" fill="none" strokeWidth="6"/>
      <path d="M94 249C28 28 418 -65 403 243" fill="none" strokeWidth="21"/>
      <path d="M76 171Q77 88 150 56M351 61Q408 108 408 185" fill="none" stroke="#afdde5" strokeWidth="6"/>
      {[0,1].map(n=><g key={n} transform={n?'translate(490 0) scale(-1 1)':''}>
       <rect x="59" y="192" width="48" height="102" rx="22" fill="#164448"/>
       <rect x="76" y="185" width="34" height="117" rx="16" fill="#0c292c"/>
       <path d="M66 220V260" stroke="#afdde5" strokeWidth="7"/>
      </g>)}
     </g>
    </g>
    </defs>
    <use href="#deepPortrait" className="inkPortrait"/>
    <use href="#deepPortrait" className="colorPortrait"/>
   </motion.svg>
  </button>
  </motion.div>
 </div>
}
