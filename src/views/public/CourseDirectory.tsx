import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEARNING_LABS, catalogueCoursesFor } from '../../config/learningLabs';

export function CourseDirectory({query='', labId='all'}: {query?:string;labId?:string}) {
 const {setCurrentView}=useApp();
 const matches=catalogueCoursesFor(labId, query);
 return <div className="space-y-8"><p className="ccl-small-note">Explore the CCL course directory. Contact CCL for enrolment details and course access.</p>
 {LEARNING_LABS.map(lab=>{
   const items=matches.filter(course=>course.labId===lab.id);
   if(!items.length) return null;
   return <section key={lab.id} aria-label={lab.name} className="space-y-4">
     <div><h3 className="font-serif-ccl text-2xl font-bold">{lab.name}</h3><p className="text-sm text-zinc-600 mt-1">{lab.description}</p><p className="text-sm mt-2"><strong>CCL practice project:</strong> {lab.project}</p></div>
     <div className="ccl-card-grid">{items.map((c)=><article key={c.id} className="ccl-feature-card"><div className="ccl-card-top"><span className="ccl-icon-box"><BookOpen size={24}/></span></div><h4 className="font-serif-ccl text-xl font-bold">{c.title}</h4><p>{c.description}</p><p><strong>Apply it:</strong> {c.application}</p><button className="ccl-text-link" onClick={()=>setCurrentView('public_contact')}>Ask about enrolment <ArrowRight size={18}/></button></article>)}</div>
   </section>;
 })}
 {!matches.length&&<p role="status">No courses match your search.</p>}</div>;
}
