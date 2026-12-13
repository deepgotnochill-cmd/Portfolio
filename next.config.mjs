import path from 'node:path'
import {existsSync} from 'node:fs'
export default {
 devIndicators:false,experimental:{cpus:3},outputFileTracingRoot:process.cwd(),
 webpack(config){
  if(process.env.OFFLINE_FONTS==='1')config.cache=false
  const local=(file)=>path.resolve('src/app',file)
  if(!existsSync('node_modules/lenis/package.json'))config.resolve.alias['lenis$']=local('native-scroll.ts')
  config.resolve.alias['@display$']=local(process.env.OFFLINE_FONTS==='1'?'offline.ts':'display.ts')
  return config
 }
}
