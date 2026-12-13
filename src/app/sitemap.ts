import {base} from './site'
import {projects} from '@/data/projects'
export default function sitemap(){return ['','/archive',...projects.map(x=>'/projects/'+x.slug)].map(path=>({url:base+path}))}
