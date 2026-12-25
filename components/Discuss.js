
"use client"; import {useEffect,useState} from "react"; import {load,save,uid} from "../lib/store";
export default function Discuss(){const [d,setD]=useState({ideas:[],comments:[],accounts:[]});const [f,setF]=useState({ideaId:"",name:"",type:"Question",text:""});const [filter,setFilter]=useState("All");
useEffect(()=>{const x=load();setD(x); if(x.ideas[0])setF(s=>({...s,ideaId:x.ideas[0].id}));},[]);
function replyTo(c){setF(s=>({...s,ideaId:c.ideaId,text:`Reply to ${c.name}: `})); window.scrollTo({top:0,behavior:"smooth"});}
function submit(e){e.preventDefault(); if(!f.ideaId){alert("First bring an idea on the Idea Ground.");return;} if(!f.name.trim()||!f.text.trim()){alert("Write your name and message.");return;}
 const nd={...d,comments:[{id:uid(),...f,created:new Date().toISOString().slice(0,10)},...d.comments]};setD(nd);save(nd);setF(s=>({...s,text:""}));}
const list=d.comments.filter(c=>filter==="All"||c.type===filter);
return <><h1>Discussion Ground</h1><p>Discuss each idea: ask, suggest, support, or challenge with respect. Good questions make ideas real.</p>
<form className="card" onSubmit={submit}><h2>Join discussion</h2>
<label>Idea<select value={f.ideaId} onChange={e=>setF({...f,ideaId:e.target.value})}>{d.ideas.length===0&&<option value="">No ideas yet — bring one first</option>}{d.ideas.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select></label>
<label>Your name<input value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
<label>Type<select value={f.type} onChange={e=>setF({...f,type:e.target.value})}><option>Question</option><option>Suggestion</option><option>I support</option><option>Challenge</option></select></label>
<label>Message<textarea value={f.text} onChange={e=>setF({...f,text:e.target.value})}/></label><button className="btn">Post</button></form>
<p>{["All","Question","Suggestion","I support","Challenge"].map(t=><button key={t} className="btn secondary" onClick={()=>setFilter(t)}>{t}</button>)}</p>
{list.length===0&&<p className="notice">No discussion yet.</p>}
{list.map(c=>{const idea=d.ideas.find(i=>i.id===c.ideaId);return <article className="card" key={c.id}><span className="badge">{c.type}</span><h3>{idea?idea.title:"Idea"}</h3><p>{c.text}</p><p className="muted">{c.name} • {c.created}</p><button className="btn secondary" onClick={()=>replyTo(c)}>Reply</button></article>;})}</>;}
