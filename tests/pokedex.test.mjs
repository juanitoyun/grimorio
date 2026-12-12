import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import katex from "katex";
const base=new URL("../src/data/ramos/CC3102/cards/",import.meta.url);
const chapters=readdirSync(base).filter(f=>f.endsWith(".json")).sort().map(f=>JSON.parse(readFileSync(new URL(f,base),"utf8")));
const cards=chapters.flatMap(ch=>ch.cards);
const tags=["who","how","mean","when","cause","which","where","what","for","why"];
test("172 tarjetas, siete capítulos, identificadores estables y diez tags",()=>{
  assert.deepEqual(chapters.map(c=>c.cards.length),[4,57,32,24,18,14,23]);
  assert.equal(cards.length,172);
  assert.equal(new Set(cards.map(c=>c.id)).size,172);
  assert.equal(new Set(cards.map(c=>c.slug)).size,172);
  assert.equal(cards.find(c=>c.id==="56").slug,"五十六");
  assert.equal(cards.find(c=>c.id==="50-1").slug,"五十-一");
  for(const ch of chapters)for(const c of ch.cards){
    assert.equal(c.chapter,ch.id);assert.ok(c.title&&c.section&&c.recap);
    assert.deepEqual(Object.keys(c.ontology).sort(),[...tags].sort());
    for(const tag of tags)assert.ok(c.ontology[tag].trim(),c.id+" "+tag);
  }
});
test("Todas las fórmulas del apunte compilan con KaTeX",()=>{
  let count=0;
  for(const c of cards)for(const [key,value] of Object.entries(c.ontology)){
    const rx=/(?<!\\)\$([\s\S]*?)(?<!\\)\$/g;
    const rest=value.replace(rx,"");
    assert.ok(!/(?<!\\)\$/.test(rest),c.id+" "+key+" delimitador sin cerrar");
    for(const match of value.matchAll(rx)){
      try{katex.renderToString(match[1],{throwOnError:true,strict:"ignore",trust:false,macros:{"\\bigmid":"\\mathrel{\\vert}"}});count++;}
      catch(e){assert.fail(c.id+" "+key+": "+e.message);}
    }
  }
  assert.ok(count>1000,count+" fórmulas");
});
