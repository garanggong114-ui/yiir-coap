
export default function P(){return <><h1>College of Applied Philosophy</h1><p className="eyebrow">Training arm</p>
<p>Philosophy applied to real life: think clearly, research honestly, build businesses that serve people.</p>
<div className="grid">{[["Applied Philosophy","Logic, ethics, truth and decision-making for founders."],["Research Methods","Questions, evidence, field visits and records."],["Business Building","Customers, costs, pricing, sales and bookkeeping basics."],["Technology & Invention","Turning technical ideas into prototypes."],["Assurance & Money","How funding, interest and returns must be handled honestly."],["Leadership & Character","Serving community with integrity."]].map(([t,x])=><div className="card" key={t}><h3>{t}</h3><p>{x}</p></div>)}</div></>;}
