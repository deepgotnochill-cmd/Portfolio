import {display,siteFonts} from '@display'
import "./music-glass.css";
import MusicGlass from "./MusicGlass";
import "./interests-enhance.css";
import InterestsEnhance from "./InterestsEnhance";
import "./cursor-glow.css";
import CursorGlow from "./CursorGlow";
import IntroSplash from '../components/IntroSplash'
import './globals.css'
import './shared.css'
import './express.css'
import './stage.css'
import './editorial.css'
import './project-train.css'
import './case.css'
import './signal.css'
import './chapters.css'
import './matte.css'
import local from 'next/font/local'
import type {Metadata} from 'next'
import {existsSync} from 'node:fs'
import {profile as p,highlights,socials,skills} from '@/data/portfolio'
import {Shell} from './ui'
import {base} from './site'

const sans=local({src:'../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',variable:'--sans',weight:'100 900',adjustFontFallback:false})
const mono=local({src:'../../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2',variable:'--mono',adjustFontFallback:false})

const siteName='Deep Datta Chaudhury Portfolio'
const title='Deep Datta Chaudhury Portfolio | IIT Guwahati & DDUC, University of Delhi'
const seoDescription='Portfolio of Deep Datta Chaudhury — B.Sc. (Hons.) Data Science & AI at IIT Guwahati (IITG) and B.Sc. (Hons.) Electronics at Deen Dayal Upadhyaya College (DDUC), University of Delhi. AI, Full-Stack & Robotics projects.'

export const metadata:Metadata={
 metadataBase:new URL(base),
 title:{default:title,template:'%s | '+siteName},
 description:seoDescription,
 authors:[{name:p.name,url:base}],
 creator:p.name,
 openGraph:{
  type:'website',
  siteName,
  title,
  description:seoDescription,
  url:base,
  images:[{url:'/logo.jpg',alt:siteName}]
 },
 twitter:{card:'summary_large_image',title,description:seoDescription,images:['/logo.jpg']},
 robots:{index:true,follow:true,googleBot:{'max-image-preview':'large'}}
}

export default function Layout({children}:{children:React.ReactNode}){
const portrait=existsSync('public/deep-datta-chaudhury.jpg')
const person={'@type':'Person','@id':base+'/#deep',name:p.name,url:base,
 alternateName:['deepdattachaudhury','deepgotnochill-cmd','deep.logarithm'],
 description:seoDescription,homeLocation:{'@type':'Place',name:p.location},
 alumniOf:{'@type':'School',name:'Jermels Academy',address:'Siliguri, West Bengal, India'},
 affiliation:p.degrees.map(({school:name})=>({'@type':'CollegeOrUniversity',name})),
 knowsAbout:Object.values(skills),sameAs:[...socials.map(s=>s[1]),p.spotify],
 image:portrait?base+'/deep-datta-chaudhury.jpg':base+'/logo.jpg'}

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
return <html lang="en" className={sans.variable+' '+mono.variable+' '+display.variable+' '+siteFonts}><body>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[person,showcase,{'@type':'WebSite','@id':base+'/#website',name:siteName,alternateName:[p.name,'deepdattachaudhury'],url:base,publisher:{'@id':base+'/#deep'}}]}).replace(/</g,'\\u003c')}}/>
<IntroSplash/><Shell portrait={portrait}>{children}</Shell>        <CursorGlow />
              <InterestsEnhance />
              <MusicGlass />
      </body></html>}
