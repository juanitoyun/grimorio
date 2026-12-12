import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { mathParts, renderFormula } from "../src/lib/card-math.ts";
import { paletteFor } from "../src/data/ramos/palettes.ts";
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
    assert.notEqual(c.ontology.what,c.title,c.id+" WHAT no debe repetir el título");
  }
});
test("Todas las fórmulas del apunte compilan con KaTeX",()=>{
  let count=0;
  for(const c of cards)for(const [key,value] of Object.entries({...c.ontology,recap:c.recap})){
    for(const part of mathParts(value)){
      if(!part.math){assert.ok(!/(?<!\\)\$/.test(part.content),c.id+" "+key+" delimitador sin cerrar");continue;}
      try{renderFormula(part.content,part.display);count++;}
      catch(e){assert.fail(c.id+" "+key+": "+e.message);}
    }
  }
  assert.ok(count>1000,count+" fórmulas");
});

test("Capas, paletas y fórmulas de bloque",()=>{
  assert.deepEqual(mathParts("texto $$x^2$$ y $z$").filter(p=>p.math).map(p=>p.display),[true,false]);
  assert.equal(paletteFor("21").colors.length,5);
  assert.equal(paletteFor("21").provisional,false);
  assert.deepEqual(paletteFor("50-1"),paletteFor("50"));
  assert.equal(paletteFor("56").provisional,true);
  const view=readFileSync(new URL("../src/components/cards/KnowledgeCard.astro",import.meta.url),"utf8");
  for(const seq of ['"who","where","how","mean"','"cause","which","when"','"what","for","why"'])assert.ok(view.includes(seq));
  assert.ok(view.includes("data-kc-tag")&&view.includes("data-kc-layer"));
  for(const c of cards)assert.ok(c.edition===undefined||c.edition==="extended",c.id);
  assert.equal(cards.filter(c=>c.edition==="extended").length,172);
  for(const c of cards.filter(c=>c.edition==="extended"))assert.ok(mathParts(c.ontology.how).some(p=>p.math&&p.display),c.id);
});

test("Las fórmulas no crean contenedores internos con scroll",()=>{
  const css=readFileSync(new URL("../src/styles/pokedex.css",import.meta.url),"utf8");
  for(const match of css.matchAll(/\.kc-math(?:-display)?\{([^}]+)\}/g)){
    assert.doesNotMatch(match[1],/overflow(?:-x|-y)?\s*:\s*(auto|scroll|hidden)/);
  }
  const component=readFileSync(new URL("../src/components/cards/MathContent.astro",import.meta.url),"utf8");
  assert.ok(component.includes("ResizeObserver")&&component.includes("--kc-math-fit"));
});
