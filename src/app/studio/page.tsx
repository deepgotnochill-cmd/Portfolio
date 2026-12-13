import {notFound} from 'next/navigation'
import Editor from './editor'
export const metadata={title:'Studio',robots:{index:false}}
export default function Studio(){
 if(process.env.NODE_ENV!=='development')notFound()
 return <Editor/>
}
