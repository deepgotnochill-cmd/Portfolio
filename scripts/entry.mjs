export const kinds=['projects','videos','certificates','extracurriculars']
export function prepare(data){
 const {kind,title,summary,year,url,tags,category,field,problem,solution,architecture,live,duration}=data
 if(!kinds.includes(kind)||!title?.trim()||!summary?.trim())throw Error('Choose a type and enter a title and summary.')
 for(const v of [url,live])if(v&&new URL(v).protocol!=='https:')throw Error('Use HTTPS links.')
 const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const list=(s,sep=',')=>s.split(sep).map(x=>x.trim()).filter(Boolean)
 const entry={title,summary,tags:list(tags||''),year:year||undefined,url:url||undefined}
 if(kind==='projects'){
 if(!slug||!['AI & ML','Full-Stack','Embedded & IoT','AI & Computer Vision','Robotics','Games & CV','Coursework'].includes(category)||![field,problem,solution,architecture].every(x=>x?.trim())||!list(architecture,'|').length)throw Error('Complete the project fields including category and architecture.')
 Object.assign(entry,{slug,field,category,problem,solution,architecture:list(architecture,'|'),live:live||undefined})
 }
 if(kind==='videos'){
 const videoId=url?.match(/^https:\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})(?:[?&#]|$)/)?.[1]
 if(!videoId||!/^([0-9]+:)?[0-9]+:[0-5][0-9]$/.test(duration))throw Error('Enter a YouTube URL and duration, e.g. 3:05.')
 Object.assign(entry,{videoId,duration})
 }
 return entry
}
export function format(kind,entry){return '\n'+kind+'.push('+JSON.stringify(entry,null,2)+')\n'}
