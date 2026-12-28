
"use client"; import {useEffect,useState} from "react"; import {load,save,uid,fmt} from "../lib/store";
const steps=[
["1. Open account","Achan opens an Assurance Savings account at the office.","SSP 0"],
["2. Receipt","She brings SSP 500,000. Office gives a receipt. No money moves on the website.","SSP 500,000"],
["3. Assurance Fund","Her money joins the Assurance Fund, with a reserve kept ready.","SSP 500,000"],
["4. Research check","An idea is researched first. No research, no funding.","SSP 500,000"],
["5. Funding the idea","The fund supports the researched idea to build its prototype.","SSP 500,000"],
["6. Idea earning","The idea becomes a business and earns.","SSP 500,000"],
["7. Interest added","Agreed interest SSP 50,000 is added in this example.","SSP 550,000"],
["8. Returned","Achan is returned SSP 550,000 through the office with receipt.","SSP 0 after return"]];
export default function Bank(){const [step,setStep]=useState(0);const [d,setD]=useState({ideas:[],comments:[],accounts:[]});
const [f,setF]=useState({name:"",type:"Assurance Savings",currency:"SSP",amount:"",rate:"",months:"12",idea:""});const [msg,setMsg]=useState("");
useEffect(()=>{setD(load());},[]);
const amt=parseFloat(String(f.amount).replace(/,/g,""))||0, rate=parseFloat(f.rate)||0, months=parseFloat(f.months)||0;
const interest=amt*rate/100*months/12;
function submit(e){e.preventDefault(); if(!f.name.trim()||amt<=0){setMsg("Write name and amount. Interest rate and term are agreed at the office — type what was agreed.");return;}
 const num=d.accounts.filter(a=>a.currency===f.currency).length+1;
 const acc={id:uid(),number:`YC-${f.currency}-${String(num).padStart(6,"0")}`,...f,amount:amt,rate,months,interest,status:"Opened — awaiting office confirmation",created:new Date().toISOString().slice(0,10),
 statement:[{date:new Date().toISOString().slice(0,10),text:"Account opened (office to confirm money received)",amount:0}]};
 const nd={...d,accounts:[acc,...d.accounts]};setD(nd);save(nd);setMsg(`Account ${acc.number} opened on this device. Bring money to the office and get a receipt to activate.`);}
return <><img src="/logo-general.webp" alt="YIIR Bank logo" style={{width:"min(220px,80%)",display:"block",margin:"auto",background:"#fff",borderRadius:"12px"}}/><h1>YIIR Bank</h1><p className="eyebrow">YIIR Bank — Idea Assurance Banking • The heart</p>
<p>People bring money to help YIIR COAP fund researched ideas. Interest is added and money is returned with interest, as agreed at the office.</p>
<p className="notice"><b>No real money moves on this page.</b> Money is received and returned through the office with a receipt. Individual accounts are private to the operator. Interest rates and terms are agreed at the office — this website does not promise a rate.</p>
<div className="grid">{[["Assurance Savings","Bring money, fund ideas, return with agreed interest."],["Business Account","For idea-businesses receiving and repaying funding."],["Idea Account","Tracks funding given to one researched idea."]].map(([t,x])=><div className="card" key={t}><h3>{t}</h3><p>{x}</p></div>)}</div>
<h2>How it works — example only</h2><div className="card"><p className="muted">Example: Achan, SSP 500,000 → SSP 50,000 interest → SSP 550,000 returned. Example only, not a promised rate.</p>
<h3>{steps[step][0]}</h3><p>{steps[step][1]}</p><p><b>Balance:</b> {steps[step][2]}</p>
<button className="btn secondary" onClick={()=>setStep(Math.max(0,step-1))}>← Back</button><button className="btn" onClick={()=>setStep(Math.min(7,step+1))}>Next step →</button>
<p>Step {step+1} of 8</p></div>
<h3>Example statement</h3><table><thead><tr><th>Entry</th><th>Amount</th></tr></thead><tbody>
<tr><td>Opening deposit (office receipt)</td><td>+ SSP 500,000</td></tr><tr><td>Interest added (example)</td><td>+ SSP 50,000</td></tr><tr><td>Returned to Achan</td><td>− SSP 550,000</td></tr></tbody></table>
<h2>Open an account</h2>{msg&&<p className="success">{msg}</p>}
<form className="card" onSubmit={submit}>
<label>Full name<input value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
<label>Account type<select value={f.type} onChange={e=>setF({...f,type:e.target.value})}><option>Assurance Savings</option><option>Business</option><option>Idea</option></select></label>
<label>Currency<select value={f.currency} onChange={e=>setF({...f,currency:e.target.value})}><option>SSP</option><option>USD</option></select></label>
<label>Amount (type freely)<input inputMode="decimal" value={f.amount} onChange={e=>setF({...f,amount:e.target.value})} placeholder="500,000"/></label>
<label>Agreed interest % per year (agreed at office)<input inputMode="decimal" value={f.rate} onChange={e=>setF({...f,rate:e.target.value})} placeholder="Type agreed rate"/></label>
<label>Term months<input inputMode="numeric" value={f.months} onChange={e=>setF({...f,months:e.target.value})}/></label>
<label>Idea you wish to fund (optional)<input value={f.idea} onChange={e=>setF({...f,idea:e.target.value})}/></label>
<p className="notice">Preview only: interest {fmt(f.currency,interest)} • return {fmt(f.currency,amt+interest)} after {months||0} months, if agreed at office.</p>
<button className="btn">Open Account</button></form>
<h2>Rules that protect people</h2><ul><li>Research before funding.</li><li>SSP and USD books kept separate.</li><li>Reserve kept ready for returns.</li><li>Every deposit, interest, withdrawal and return recorded on a statement.</li><li>Office receipt for money in and money out.</li></ul></>;}
