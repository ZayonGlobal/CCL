import React from 'react';
import { ArrowRight, BookOpen, Video, Code, ShoppingBag, MessageCircle, Megaphone, Cpu, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
export const partnerCourses = [
 {title:'Which AI and When? LLM 101', category:'Foundations', description:'Choose appropriate AI tools and develop useful prompting habits.', application:'Research, writing and ministry communications.', icon:Cpu},
 {title:'AI Video Creation', category:'Video', description:'Explore AI-assisted video creation and practical storytelling.', application:'Gospel stories, event promotions and creator content.', icon:Video},
 {title:'Websites, Landing Pages & Sales Pages with AI', category:'Web', description:'Plan and build websites and focused campaign pages.', application:'Church websites, ministry campaigns and creative businesses.', icon:Code},
 {title:'Psychology of Selling Digital Products (PSDP)', category:'Business', description:'Understand digital product positioning, packaging and selling.', application:'Faith-based resources and ethical creative entrepreneurship.', icon:ShoppingBag},
 {title:'Advanced Product Design & Vibe Coding', category:'Web', description:'Explore product design and AI-assisted application development.', application:'Useful digital products for creators and organisations.', icon:Layers},
 {title:'WhatsApp Automation with Tasker', category:'Automation', description:'Explore repeatable messaging and workflow automation.', application:'Consent-based church and customer communications.', icon:MessageCircle},
 {title:'Social Media Automation Lab', category:'Automation', description:'Explore efficient content planning and distribution workflows.', application:'Responsible ministry and creative content publishing.', icon:Megaphone},
 {title:'Register Your Business Name (CAC) Using AI', category:'Business', description:'Explore AI-assisted preparation for business registration.', application:'Practical administration for Nigerian creative businesses.', icon:BookOpen},
] as const;
export function PartnerCatalogue({query='',limit}: {query?:string;limit?:number}) {
 const {setCurrentView}=useApp();
 const matches=partnerCourses.filter(c=>[c.title,c.category,c.description,c.application].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 return <><p className="ccl-small-note">Planned partner catalogue · Enrolment opens only after course materials, access and pricing are approved. Christian applications below describe CCL's intended learning context, not additional licensed lessons.</p><div className="ccl-card-grid">{matches.slice(0,limit??matches.length).map(c=><article className="ccl-feature-card" key={c.title}><div className="ccl-card-top"><span className="ccl-icon-box"><c.icon size={24}/></span><span className="ccl-small-note">Planned</span></div><p className="ccl-eyebrow">{c.category}</p><h3>{c.title}</h3><p>{c.description}</p><p><strong>Apply it:</strong> {c.application}</p><button className="ccl-text-link" onClick={()=>setCurrentView('public_contact')}>Ask about availability <ArrowRight size={17}/></button></article>)}</div>{!matches.length&&<p role="status">No planned partner courses match your search.</p>}</>;
}
