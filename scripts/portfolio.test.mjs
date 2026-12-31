import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {matches} from '../src/app/search.ts'

const root='.next/server/app/'
const html=readFileSync(root+'index.html','utf8')
const cases=readdirSync(root+'projects').filter(f=>f.endsWith('.html'))
test('commands match ordered abbreviations and ignore spaces and case',()=>{
 assert.ok(matches('Revlyth','RV yt'))
 assert.ok(matches('Reduce motion','rdm'))
 assert.ok(matches('Bahi Atlas',''))
 assert.ok(!matches('Journey','yen'))
})
test('project index and in-page links resolve',()=>{
 assert.equal(cases.length,9)
 for(const name of cases)assert.ok(html.includes('/projects/'+name.slice(0,-5)),name)
 for(const page of ['index.html',...cases.map(f=>'projects/'+f)]){
  const source=readFileSync(root+page,'utf8')
  for(const [,path] of source.matchAll(/href="(\/projects\/[^"#?]+)"/g))assert.ok(existsSync(root+path.slice(1)+'.html'),path)
  for(const [,slash,id] of source.matchAll(/href="(\/?)#([\w-]+)"/g))assert.ok((slash?html:source).includes('id="'+id+'"'),page+'#'+id)
  assert.doesNotMatch(source,/\/archive|guidlo|weathergpt|airdrawai|cuet/i)
 }
 assert.ok(!existsSync(root+'archive.html'))
 assert.doesNotMatch(readFileSync(root+'sitemap.xml.body','utf8'),/archive/i)
})
test('home controls, accessible name and original palette',()=>{
 for(const id of ['work','about','journey','now','contact','beyond'])assert.ok(html.includes('id="'+id+'"'))
 for(const label of ['Project view','Showcase','Index','Deep Datta Chaudhury','metro ride'])assert.ok(html.includes(label))
 const css=readFileSync('src/app/globals.css','utf8')
 for(const token of ['bg:#060B14','surface:#0C1628','accent:#4D84B5','accent-hi:#8CC0EC','muted:#9BB0CB','ink:#EEF3FA'])assert.ok(css.includes('--'+token))
})
