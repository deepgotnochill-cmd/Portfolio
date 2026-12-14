'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,Pause,Play,SkipBack,SkipForward,X} from 'lucide-react'
import {music} from '@/data/portfolio'
import {profile} from '@/data/portfolio'

type Player={
 addListener:(event:'ready',callback:()=>void)=>void
 play:()=>void
 destroy:()=>void
}
type SpotifyAPI={
 createController:(element:HTMLElement,options:{uri:string,width:string,height:number},callback:(player:Player)=>void)=>void
}
let api:Promise<SpotifyAPI>|undefined
function spotify(){
 if(!api)api=new Promise<SpotifyAPI>((resolve,reject)=>{
  const host=window as Window & {onSpotifyIframeApiReady?:(value:SpotifyAPI)=>void}
  const script=document.createElement('script')
  script.src='https://open.spotify.com/embed/iframe-api/v1'
  const timer=setTimeout(()=>reject(new Error('Spotify timeout')),8000)
  host.onSpotifyIframeApiReady=value=>{clearTimeout(timer);resolve(value)}
  script.onerror=()=>{clearTimeout(timer);reject(new Error('Embed API unavailable'))}
  document.head.append(script)
 })
 return api
}

function Stream({id,title}:{id:string,title:string}){
 const mount=useRef<HTMLDivElement>(null)
 const [fallback,setFallback]=useState(false)
 useEffect(()=>{
  if(fallback)return
  const root=mount.current!
  let disposed=false,controller:Player|undefined
  const timeout=setTimeout(()=>{if(!disposed)setFallback(true)},13000)
  spotify().then(service=>{
   if(disposed)return
   const slot=document.createElement('div')
   root.replaceChildren(slot)
   service.createController(slot,{uri:'spotify:track:'+id,width:'100%',height:80},player=>{
    if(disposed){player.destroy();return}
    controller=player
    player.addListener('ready',()=>{
     clearTimeout(timeout)
     if(!disposed)player.play()
    })
   })
  }).catch(()=>{if(!disposed)setFallback(true)})
  return ()=>{disposed=true;clearTimeout(timeout);controller?.destroy();root.replaceChildren()}
 },[id,fallback])
 if(fallback)return <iframe title={'Spotify • '+title} width="100%" height="80" src={'https://open.spotify.com/embed/track/'+id} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"/>
 return <div ref={mount} className="streamSlot" aria-label={'Spotify • '+title}/>
}

export default function Music(){
 const [index,select]=useState<number|null>(null)
 const [paused,freeze]=useState(false)
 const track=index===null?null:music[index]
 const change=(delta:number)=>select(i=>((i??0)+delta+music.length)%music.length)
 return <div className="musicBand" id="music">
  <small>Curated focus & late-night coding tracks</small>
  <div className="songs" data-paused={paused}>
   <div className="albumRow">
    {[0,1].map(n=><div className="albums" aria-hidden={n===1} key={n}>
     {music.map(({title,artist,art,id},i)=>
      <button type="button" className="album" aria-pressed={i===index} aria-label={'Play '+title+' by '+artist} tabIndex={n?-1:0} key={id} onClick={()=>select(i)}>
       <img src={'https://i.scdn.co/image/ab67616d00004851'+art} width="64" height="64" loading="lazy" alt="" onError={e=>e.currentTarget.hidden=true}/>
       <span>{title}<small>{artist}</small></span><Play fill="currentColor"/>
      </button>)}
    </div>)}
   </div>
  </div>
  <div className="listen">
   <button aria-label={paused?'Resume music strip':'Pause music strip'} onClick={()=>freeze(!paused)}>{paused?<Play/>:<Pause/>}</button>
   <label>Play a song<select aria-label="Choose a song" value={index??''} onChange={e=>select(Number(e.target.value))}>
    <option value="" disabled>Choose a song</option>
    {music.map(({title,id},i)=><option key={id} value={i}>{title}</option>)}
   </select></label>
   <a href={profile.spotify} target="_blank" rel="noopener noreferrer">{profile.spotifyHandle} on Spotify <ArrowUpRight/></a>
  </div>
  {track&&<aside className="jukebox" aria-label="Spotify player">
   <div><button aria-label="Previous song" onClick={()=>change(-1)}><SkipBack/></button>
    <button aria-label="Next song" onClick={()=>change(1)}><SkipForward/></button>
    <a href={'https://open.spotify.com/track/'+track.id} target="_blank" rel="noopener noreferrer" aria-live="polite">{track.title} ↗</a>
    <button aria-label="Close player" onClick={()=>select(null)}><X/></button></div>
   <Stream key={track.id} title={track.title} id={track.id}/>
  </aside>}
 </div>
}
