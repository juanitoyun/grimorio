import katex from "katex";
export function mathParts(source:string) {
 const parts:{math:boolean;display:boolean;content:string}[]=[];
 const pattern=/(?<!\\)\$\$([\s\S]*?)(?<!\\)\$\$|(?<!\\)\$([\s\S]*?)(?<!\\)\$/g;
 let cursor=0;
 for(const match of source.matchAll(pattern)){
  const start=match.index!;
  if(start>cursor)parts.push({math:false,display:false,content:source.slice(cursor,start)});
  parts.push({math:true,display:match[1]!==undefined,content:match[1]??match[2]});
  cursor=start+match[0].length;
 }
 if(cursor<source.length)parts.push({math:false,display:false,content:source.slice(cursor)});
 return parts;
}
export function renderFormula(formula:string,displayMode=false){
 return katex.renderToString(formula,{displayMode,throwOnError:true,strict:"ignore",trust:false,output:"htmlAndMathml",macros:{"\\bigmid":"\\mathrel{\\vert}"}});
}
