
"use client"; import {useEffect,useState} from "react"; import {load,save,STAGES,fmt} from "../lib/store";
export default function Admin(){const [d,setD]=useState({ideas:[],comments:[],accounts:[]});useEffect(()=>{setD(load());},[]);
function upd(nd){setD(nd);save(nd);}
function addEntry(acc){const text=prompt("Statement entry (e.g. Deposit received at office, receipt no.):"); if(!text)return; const amount=parseFloat(prompt("Amount (+ in, − out):")||"0")||0;
 upd({...d,accounts:d.accounts.map(a=>a.id===acc.id?{...a,statement:[...a.statement,{date:new Date().toISOString().slice(0,10),text,amount}]}:a)});}
return <><h1>Admin — YIIR COAP</h1><p className="notice">Hidden operator page. Data is stored on this device in this version; Supabase is the next stage for shared live records. Keep account records private.</p>
<h2>Ideas ({d.ideas.length})</h2>{d.ideas.map(i=><div className="card" key={i.id}><b>{i.title}</b> — {i.owner} <span className="badge">{STAGES[i.stage]}</span>
<button className="btn secondary" onClick={()=>upd({...d,ideas:d.ideas.map(x=>x.id===i.id?{...x,stage:Math.min(4,x.stage+1)}:x)})}>Next stage</button>
<button className="btn danger" onClick={()=>{if(confirm("Delete idea?"))upd({...d,ideas:d.ideas.filter(x=>x.id!==i.id)});}}>Delete</button></div>)}
<h2>Discussion ({d.comments.length})</h2>{d.comments.map(c=><div className="card" key={c.id}><span className="badge">{c.type}</span> {c.text} <span className="muted">— {c.name}</span>
<button className="btn danger" onClick={()=>upd({...d,comments:d.comments.filter(x=>x.id!==c.id)})}>Remove</button></div>)}
<h2>YIIR Bank accounts ({d.accounts.length})</h2>{d.accounts.map(a=>{const bal=a.statement.reduce((s,e)=>s+Number(e.amount||0),0);return <div className="card" key={a.id}>
<b>{a.number}</b> {a.name} • {a.type} • {a.status}<p>Planned {fmt(a.currency,a.amount)} at {a.rate}% for {a.months} months • Statement balance {fmt(a.currency,bal)}</p>
<table><tbody>{a.statement.map((e,x)=><tr key={x}><td>{e.date}</td><td>{e.text}</td><td>{fmt(a.currency,e.amount)}</td></tr>)}</tbody></table>
<button className="btn" onClick={()=>addEntry(a)}>Add statement entry</button>
<button className="btn secondary" onClick={()=>upd({...d,accounts:d.accounts.map(x=>x.id===a.id?{...x,status:"Active — office confirmed"}:x)})}>Mark office-confirmed</button></div>;})}
</>;}
