import {ImageResponse} from 'next/og'
import {profile} from '@/data/portfolio'
export const alt=profile.name
export default function Image(){return new ImageResponse(<div style={{display:'flex',flexDirection:'column',background:'#003135',color:'white',justifyContent:'center',padding:88,width:'100%',height:'100%',fontSize:86}}><span style={{fontSize:26,color:'#AFDDE5'}}>IIT Guwahati × University of Delhi</span>{profile.name}<span style={{fontSize:35}}>Aspiring AI Engineer · Electronics · Data Science</span></div>)}
