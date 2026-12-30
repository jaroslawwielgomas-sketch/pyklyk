// Run from the repository root after changing any published testimonials.
import { readFileSync, readdirSync } from 'node:fs';
import { selection } from './facebook-reviews.mjs';
const pages = readdirSync('.', {withFileTypes:true}).filter(d=>d.isDirectory() && /^(barman-na-|drink-bar-)/.test(d.name));
const used = new Map();
const normalize = s => s.replace(/&(?:quot|amp|apos|#39|#x27);/gi,'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
for(const {name} of pages){
 const html=readFileSync(name+'/index.html','utf8');
 const quotes=[...html.matchAll(/<blockquote>([\s\S]*?)<\/blockquote>/g)].map(m=>normalize(m[1]));
 const source=selection[name.replace(/^drink-bar-/,'')];
 if(source && JSON.stringify(source.map(row=>normalize(row[2])))!==JSON.stringify(quotes))throw Error('Niezgodność z listą opinii: '+name);
 if(quotes.length<(source?3:5))throw Error('Za mało opinii: '+name);
 for(const quote of quotes){
  if(!quote || used.has(quote))throw Error('Pusta lub powtórzona opinia: '+name+' / '+used.get(quote));
  used.set(quote,name);
 }
}
console.log(pages.length+' stron, unikalnych opinii: '+used.size);
