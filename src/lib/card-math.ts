import katex from "katex";
export function mathParts(source:string) {
 const parts:{math:boolean;content:string}[]=[];
 const pattern=/(?<!\\)\$([\s\S]*?)(?<!\\)\$/g;
 let cursor=0;
 for(const match of source.matchAll(pattern)){
  const start=match.index!;
  if(start>cursor)parts.push({math:false,content:source.slice(cursor,start)});
  parts.push({math:true,content:match[1]});
  cursor=start+match[0].length;
 }
 if(cursor<source.length)parts.push({math:false,content:source.slice(cursor)});
 return parts;
}
export function renderFormula(formula:string){
 return katex.renderToString(formula,{throwOnError:true,strict:"ignore",trust:false,output:"htmlAndMathml",macros:{"\\bigmid":"\\mathrel{\\vert}"}});
}
