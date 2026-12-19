import {MagneticButton} from '../../Interaction'
import {Preview} from '../../archive/Artwork'
import {base} from '../../site'
import {projects} from '@/data/portfolio'
import {notFound} from 'next/navigation'
import Link from 'next/link'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
async function find({params}:Props){const {slug}=await params;return projects.find(x=>x.slug===slug)??notFound()}
export async function generateMetadata(props:Props){const x=await find(props);return {title:x.title,description:x.summary,alternates:{canonical:'/projects/'+x.slug},openGraph:{title:x.title+' by Deep Datta Chaudhury',url:'/projects/'+x.slug,description:x.summary}}}
export default async function Page(props:Props){const x=await find(props),next=projects[(projects.indexOf(x)+1)%projects.length]
return <main className="inner">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
 '@context':'https://schema.org','@type':'CreativeWork',name:x.title,url:base+'/projects/'+x.slug,
 author:{'@id':base+'/#deep'},description:x.summary,keywords:x.tags,sameAs:[x.url,x.live].filter(Boolean)
}).replace(/</g,'\\u003c')}}/><Link href="/#work">← All projects</Link><small>{x.field} {x.year} {x.stars?' · '+x.stars+' ★':''}</small><h1>{x.title}</h1><p>{x.summary}</p>
<div className="flex gap-3 flex-wrap my-8">{x.live&&<MagneticButton><a className="btn white" href={x.live}>Live site ↗</a></MagneticButton>}{x.url&&<MagneticButton><a className="btn" href={x.url}>{x.url.startsWith('https://github.com/')?'GitHub':'Project link'} ↗</a></MagneticButton>}</div>
{(x.live||x.image)&&<Preview id={x.slug}/>}
<h3>Problem</h3><p>{x.problem}</p><h3>Approach</h3><p>{x.solution}</p><h3>Architecture</h3>{x.architecture.map((s,i)=><div className="row" key={i}><small>0{i+1}</small>{s}</div>)}<h3>Stack</h3><p>{x.tags.join(' · ')}</p><Link className="row mt-14" href={'/projects/'+next.slug}>Next project · {next.title} →</Link></main>}
