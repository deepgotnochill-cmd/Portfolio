import {display,archiveFonts} from '@display'
import './globals.css'
import './archive/archive.css'
import './express.css'
import './stage.css'
import './editorial.css'
import './project-train.css'
import './case.css'
import local from 'next/font/local'
import type {Metadata} from 'next'
import {existsSync} from 'node:fs'
import {profile as p,highlights,socials,skills} from '@/data/portfolio'
import {certificates} from '@/data/portfolio'
import {Shell} from './ui'
import {base} from './site'
const sans=local({src:'../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',variable:'--sans',weight:'100 900',adjustFontFallback:false})
const mono=local({src:'../../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2',variable:'--mono',adjustFontFallback:false})
const title=p.name+' | AI, Full-Stack & Robotics Projects'
export const metadata:Metadata={
 metadataBase:new URL(base),title:{default:title,template:'%s | '+p.name},
 description:p.description,authors:[{name:p.name,url:base}],creator:p.name,
 openGraph:{type:'website',siteName:p.name,title,description:p.description,url:base},
 twitter:{card:'summary_large_image'},
 robots:{index:true,follow:true,googleBot:{'max-image-preview':'large'}}
}
export default function Layout({children}:{children:React.ReactNode}){
const portrait=existsSync('public/deep-datta-chaudhury.jpg')
const person={'@type':'Person','@id':base+'/#deep',name:p.name,url:base,
 alternateName:['deepdattachaudhury','deepgotnochill-cmd','deep.logarithm'],
 description:p.description,homeLocation:{'@type':'Place',name:p.location},
 alumniOf:{'@type':'School',name:'Jermels Academy',address:'Siliguri, West Bengal, India'},
 affiliation:p.degrees.map(({school:name})=>({'@type':'CollegeOrUniversity',name})),
 knowsAbout:Object.values(skills),sameAs:[...socials.map(s=>s[1]),p.spotify],
 hasCredential:certificates.filter(c=>!c.tags.includes("Learning")).map(c=>({'@type':'EducationalOccupationalCredential',name:c.title,url:c.url})),
 image:portrait?base+'/deep-datta-chaudhury.jpg':undefined}

const showcase={
 '@type':'ItemList','@id':base+'/#work',name:'Featured engineering projects',
 itemListElement:highlights.map((x,index)=>({
  '@type':'ListItem',position:index+1,item:{
   '@type':'SoftwareApplication',name:x.title,description:x.summary,
   '@id':base+'/projects/'+x.slug+'#app',url:x.liveUrl||base+'/projects/'+x.slug,
   sameAs:x.repoUrl,applicationCategory:x.category,author:{'@id':base+'/#deep'}
  }
 }))
}
return <html lang="en" className={sans.variable+' '+mono.variable+' '+display.variable+' '+archiveFonts}><body>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[person,showcase,{'@type':'WebSite','@id':base+'/#website',name:p.name,alternateName:'deepdattachaudhury',url:base,publisher:{'@id':base+'/#deep'}}]}).replace(/</g,'\\u003c')}}/>
<Shell portrait={portrait}>{children}</Shell></body></html>}
