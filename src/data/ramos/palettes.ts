// Aproximaciones visuales a las referencias aportadas por el autor.
// No representan una extracción exacta ni una colección cromática completa.
export const referencePalettes: Record<string,readonly [string,string,string,string,string]> = {
 "1":["#3F6A70","#85AC4B","#214348","#A0E8C8","#83CEB6"],
 "6":["#204152","#376D87","#F5D447","#E18B42","#CA4B2B"],
 "17":["#A17D62","#DFC071","#F6E394","#AC382A","#CB77C7"],
 "21":["#EBAC51","#985018","#89806A","#E84D43","#FCD3C9"],
 "22":["#E63B40","#AA201F","#895333","#B47623","#D5A455"],
 "23":["#E8A0D3","#C05DAD","#732C69","#981100","#E6AB53"],
 "24":["#A68AC6","#765EA5","#E4E649","#B83E19","#111111"]
};
const fallback=["#424651","#555A68","#686E7D","#7D8593","#969FAB"] as const;
export function paletteFor(id:string){
 const base=id.split("-")[0];
 return {colors:referencePalettes[base]??fallback,provisional:!referencePalettes[base]};
}
