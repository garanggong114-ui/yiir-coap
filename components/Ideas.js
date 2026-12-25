
"use client"; import {useEffect,useState} from "react"; import Link from "next/link";
import {load,save,uid,STAGES} from "../lib/store";
export default function Ideas(){const [d,setD]=useState({ideas:[],comments:[],accounts:[]});const [f,setF]=useState({title:"",owner:"",category:"Business",problem:"",solution:"",need:""});const [msg,setMsg]=useState("");
useEffect(()=>{setD(load());},[]);
function submit(e){e.preventDefault(); if(!f.title.trim()||!f.owner.trim()){setMsg("Please write idea title and your name.");return;}
 const idea={id:uid(),...f,stage:0,notes:[],created:new Date().toISOString().slice(0,10)}; const nd={...d,ideas:[idea,...d.ideas]}; setD(nd);save(nd);setF({title:"",owner:"",category:"Business",problem:"",solution:"",need:""});setMsg("Idea received on the Idea Ground. Next: research.");}
function move(id,dir){const nd={...d,ideas:d.ideas.map(i=>i.id===id?{...i,stage:Math.max(0,Math.min(4,i.stage+dir))}:i)};setD(nd);save(nd);}
function note(id){const t=prompt("Research note:"); if(!t)return; const nd={...d,ideas:d.ideas.map(i=>i.id===id?{...i,notes:[...(i.notes||[]),t]}:i)};setD(nd);save(nd);}
return <><h1>Idea Ground</h1><p>Bring your idea. It walks: Idea → Research → Assurance → Prototype → Reality.</p>
{msg&&<p className="success">{msg}</p>}
<form className="card" onSubmit={submit}><h2>Bring Your Idea</h2>
<label>Idea title<input value={f.title} onChange={e=>setF({...f,title:e.target.value})} placeholder="e.g. Solar phone charging shop"/></label>
<label>Your name<input value={f.owner} onChange={e=>setF({...f,owner:e.target.value})}/></label>
<label>Category<select value={f.category} onChange={e=>setF({...f,category:e.target.value})}><option>Business</option><option>Technology</option><option>Agriculture</option><option>Education</option><option>Health</option><option>Other</option></select></label>
<label>Problem it solves<textarea value={f.problem} onChange={e=>setF({...f,problem:e.target.value})}/></label>
<label>Your solution<textarea value={f.solution} onChange={e=>setF({...f,solution:e.target.value})}/></label>
<label>What you need (fund, tools, training)<input value={f.need} onChange={e=>setF({...f,need:e.target.value})}/></label>
<button className="btn">Submit Idea</button></form>
<h2>Ideas ({d.ideas.length})</h2>{d.ideas.length===0&&<p className="notice">The ground is ready for the first real idea.</p>}
<div className="grid grid2">{d.ideas.map(i=><article className="card" key={i.id}><span className="badge">{STAGES[i.stage]}</span><span className="badge">{i.category}</span>
<h3>{i.title}</h3><p className="muted">By {i.owner} • {i.created}</p>{i.problem&&<p><b>Problem:</b> {i.problem}</p>}{i.solution&&<p><b>Solution:</b> {i.solution}</p>}{i.need&&<p><b>Needs:</b> {i.need}</p>}
{(i.notes||[]).map((n,x)=><p key={x}>🔎 {n}</p>)}
<button className="btn secondary" onClick={()=>move(i.id,-1)}>← Back stage</button><button className="btn" onClick={()=>move(i.id,1)}>Next stage →</button>
<button className="btn secondary" onClick={()=>note(i.id)}>Add research note</button> <Link className="btn secondary" href="/discuss">Discuss</Link></article>)}</div></>;}
