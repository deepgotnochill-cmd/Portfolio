export function matches(label:string,q:string){
 let pos=0
 const term=q.toLowerCase().replace(/\s/g,'')
 for(const letter of label.toLowerCase())if(letter===term[pos])pos++
 return pos===term.length
}
