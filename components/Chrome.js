
"use client";
import Link from "next/link"; import {usePathname} from "next/navigation";
const tabs=[["Home","/"],["Ideas","/ideas"],["Discuss","/discuss"],["Research","/research"],["YIIR Bank","/bank"],["College","/college"],["About","/about"]];
export default function Chrome({children}){
 const path=usePathname();
 return <><header className="header"><Link href="/" className="brand"><img src="/logo-general.webp" alt="YIIR COAP logo"/><span><b>YIIR COAP</b><small>Your Idea In Reality</small></span></Link>
 <nav>{tabs.map(([n,h])=><Link key={h} href={h} className={path===h?"active":""}>{n}</Link>)}</nav></header>
 <main>{children}</main>
 <footer><img src="/logo-general.webp" alt=""/><p><b>YIIR COAP</b> — Your Idea In Reality, College of Applied Philosophy</p><p>Bring ideas. Return with realities.</p><p>Research Centre • YIIR Bank • College training arm</p><p className="muted">No real money moves on this website. Money is received and returned through the office with a receipt.</p></footer></>;
}
