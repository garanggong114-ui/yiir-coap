
"use client"; import {useState} from "react";
export default function P(){const [sent,setSent]=useState(false);
return <><h1>About YIIR COAP</h1><p><b>YIIR COAP</b> — Your Idea In Reality, College of Applied Philosophy.</p>
<p>We turn young people's ideas into real businesses through a Research Centre, an Assurance Bank alongside it, and College training.</p>
<p>Founder: <b>Garang Gong Guet Garang</b></p>
<h2>Contact / Visit</h2><p>Bring your idea through the Idea Ground, or come to the office. Money for assurance accounts is received and returned through the office with a receipt — never send money to a personal number because a website told you.</p>
{sent?<p className="success">Message noted on this device. For urgent matters, visit the office.</p>:
<form className="card" onSubmit={e=>{e.preventDefault();setSent(true);}}><label>Your name<input required/></label><label>Phone / WhatsApp<input/></label><label>Message<textarea required/></label><button className="btn">Send Message</button></form>}</>;}
