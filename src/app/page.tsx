import {Home} from './ui'
import {base} from './site'
import {projects} from '@/data/portfolio'
import {profile} from '@/data/portfolio'

export const metadata={
 alternates:{canonical:'/'},
 verification:{google:'KmJkY5edzlmG3cVOuZjrhIePwWopNZxQnVGxeb6qgI4'}
}
export default function Page(){
 const page={
  '@context':'https://schema.org','@type':'ProfilePage',url:base,name:profile.name,
  mainEntity:{'@id':base+'/#deep'},isPartOf:{'@id':base+'/#website'},
  hasPart:projects.map(p=>({
   '@type':'CreativeWork',name:p.title,url:base+'/projects/'+p.slug,description:p.summary,author:{'@id':base+'/#deep'}
  }))
 }
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(page).replace(/</g,'\\u003c')}}/>
  <Home/>
 </>
}
