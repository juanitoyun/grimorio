const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const inicio = () => base;
export const ramoUrl = (codigo: string) => base + "ramo/" + encodeURIComponent(codigo) + "/";
export const miniPackUrl = (id: string) => base + "minipack/" + encodeURIComponent(id) + "/";
export const aulaUrl = (codigo: string) => base + "aula/" + encodeURIComponent(codigo) + "/";

export const cardsUrl = (codigo: string) => ramoUrl(codigo) + "cards/";
export const cardUrl = (codigo: string, slug: string) => cardsUrl(codigo) + encodeURIComponent(slug) + "/";
