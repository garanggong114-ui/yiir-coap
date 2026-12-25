
export const STAGES=["Idea","Research","Assurance","Prototype","Reality"];
const KEY="yiir-coap-v1";
export function load(){ if(typeof window==="undefined") return {ideas:[],comments:[],accounts:[]};
 try{const d=JSON.parse(localStorage.getItem(KEY)); if(d) return {ideas:d.ideas||[],comments:d.comments||[],accounts:d.accounts||[]};}catch(e){}
 return {ideas:[],comments:[],accounts:[]}; }
export function save(d){ localStorage.setItem(KEY,JSON.stringify(d)); window.dispatchEvent(new Event("yiir-update")); }
export function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
export const fmt=(c,n)=>`${c} ${Number(n||0).toLocaleString("en-US",{maximumFractionDigits:2})}`;
