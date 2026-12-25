
import Link from "next/link";
export default function Home(){return <>
<section className="hero"><div><p className="eyebrow">YIIR COAP • Research • Assurance • College</p>
<h1>We turn young people's ideas into real businesses.</h1>
<p>Your Idea In Reality — College of Applied Philosophy. Bring your idea to the research centre, discuss it, research it well, fund it through assurance, build the prototype, and return with its reality.</p>
<Link className="btn" href="/ideas">Bring Your Idea</Link><Link className="btn secondary" href="/bank">Assurance Bank</Link><Link className="btn secondary" href="/discuss">Discuss Ideas</Link></div>
<img className="logo" src="/logo.webp" alt="YIIR COAP philosophical college logo"/></section>
<section><h2>One business, three arms</h2><div className="grid">
<div className="card"><h3>🔎 Research Centre</h3><p><b>The eyes — central focus.</b> Every idea is questioned, studied and tested before money is put into it.</p><Link href="/research">Enter Research →</Link></div>
<div className="card"><h3>🏦 Assurance Bank</h3><p><b>The heart.</b> People bring money to help fund researched ideas and are returned money with interest agreed at the office.</p><Link href="/bank">How the Bank Works →</Link></div>
<div className="card"><h3>🎓 College</h3><p><b>The training arm.</b> Applied philosophy and practical learning for young founders.</p><Link href="/college">College Paths →</Link></div></div></section>
<section><h2>The road of an idea</h2><div className="stages">{["Idea","Research","Assurance","Prototype","Reality"].map((s,i)=><span key={s}><span className="stage">{s}</span>{i<4?" → ":""}</span>)}</div>
<p className="muted">Example only: a young person brings a flying-car idea with no fund to implement it. First research, then assurance funding — the example is not a claim that a flying car is built.</p></section>
</>;}
