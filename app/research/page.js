
import Link from "next/link";
export default function P(){return <><h1>Research Centre</h1><p className="eyebrow">The eyes • Central focus</p>
<p>Young people bring ideas here and return with realities. Before assurance money funds an idea, research asks hard questions.</p>
<div className="grid">{[["1. Question","What problem? Who suffers it? Is it real?"],["2. Evidence","Visit, count, ask people, check prices and costs."],["3. Test small","Prototype cheaply before big money."],["4. Decide","Fund, improve, or stop — honestly."]].map(([t,x])=><div className="card" key={t}><h3>{t}</h3><p>{x}</p></div>)}</div>
<p className="notice">Example only: a flying-car idea with no fund is first researched — can it work, what does it cost, who needs it — before any funding.</p>
<Link className="btn" href="/ideas">Bring an Idea for Research</Link></>;}
