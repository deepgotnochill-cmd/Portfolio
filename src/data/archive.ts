import {projects} from './projects'
import {videos} from './videos'
import {certificates,coursework} from './certificates'
import {extracurriculars} from './extracurriculars'
import {profile,type Entry} from './profile'

export const categories=['Projects','Certificates','Activities','Videos'] as const
export type Kind=typeof categories[number]
export type RecordItem=Entry & {
 kind:Kind
 slug?:string
 field?:string
 credential?:string
 demo?:string
}
const featured=['revlyth','bahi-atlas','aquanova','hand-frame-ar-studio','weathergpt','airdraw-ai']
export const entries:RecordItem[]=[
 ...projects.map(p=>({...p,kind:'Projects' as const,demo:featured.includes(p.slug)?p.slug:undefined})),
 ...[...certificates.filter(c=>c.archive!==false),...coursework].map(c=>({...c,kind:'Certificates' as const,
  summary:c.summary==='OpenAI'?'OpenAI Academy':c.summary==='Harvard University'?'Harvard CS50P':c.summary,
  title:c.summary==='Harvard University'?'Introduction to Programming with Python':c.title})),
 ...extracurriculars.map((a):RecordItem=>a.title==='The Deep Archive'
  ?{...a,kind:'Videos',url:profile.youtube,demo:'youtube',tags:['YouTube','Programming','Robotics','University life']}
  :{...a,kind:'Activities'}),
 ...videos.map(v=>({...v,kind:'Videos' as const,url:v.url||'https://www.youtube.com/watch?v='+v.videoId}))
]
export function normalize(value:string){
 return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[–—]/g,'-')
}
export const catalog=entries.map((item,index)=>({
 item,index,
 search:normalize([item.title,item.kind,item.summary,item.year,item.field,item.credential,...item.tags,
 'category' in item?item.category:''].join(' '))
}))
