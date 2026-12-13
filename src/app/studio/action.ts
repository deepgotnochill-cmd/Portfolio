'use server'
import {save} from '../../../scripts/save.mjs'
export async function write(form:FormData){
 if(process.env.NODE_ENV!=='development')throw Error('Unavailable')
 const file=form.get('image')
 try{return 'Saved to '+save(Object.fromEntries(form),file instanceof File?Buffer.from(await file.arrayBuffer()):undefined)}
 catch(e){return e instanceof Error?e.message:'Check entry'}
}
