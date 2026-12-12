import c0 from "./CC3102/cards/00-prerrequisitos.json";
import c1 from "./CC3102/cards/01-conceptos.json";
import c2 from "./CC3102/cards/02-regulares.json";
import c3 from "./CC3102/cards/03-libre-contexto.json";
import c4 from "./CC3102/cards/04-turing.json";
import c5 from "./CC3102/cards/05-computabilidad.json";
import c6 from "./CC3102/cards/06-complejidad.json";
export const ontologyKeys = ["who","where","how","mean","cause","which","when","what","for","why"] as const;
export type OntologyKey = typeof ontologyKeys[number];
export interface KnowledgeCard {
 id:string; number:string; slug:string; title:string; type:string; color:string;
 chapter:string; section:string; edition?: "extended"; ontology:Record<OntologyKey,string>; recap:string;
}
export interface Chapter {id:string;title:string;source:string;cards:KnowledgeCard[]}
const collections:Record<string,Chapter[]>={CC3102:[c0,c1,c2,c3,c4,c5,c6]};
export const chaptersFor=(codigo:string):Chapter[]=>collections[codigo]??[];
