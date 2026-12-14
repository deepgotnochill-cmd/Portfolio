import {base} from './site'
import {projects} from '@/data/portfolio'
export default function sitemap(){return ['','/archive',...projects.map(x=>'/projects/'+x.slug)].map(path=>({url:base+path}))}
