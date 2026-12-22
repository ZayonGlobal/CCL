import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEARNING_LABS, partnerCoursesFor } from '../../config/learningLabs';
import { PartnerCatalogue } from '../public/PartnerCatalogue';

export const LabsView: React.FC = () => {
 const { courses, navigateWithParam } = useApp();
 return <div className="space-y-8 pb-16 text-zinc-900">
  <header className="border-b pb-6"><h1 className="font-serif-ccl text-3xl sm:text-4xl font-bold">Your learning labs</h1><p className="text-sm text-zinc-600 mt-2">Explore five focused tracks. Published CCL learning is available separately from the planned AI Village partner catalogue.</p></header>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{LEARNING_LABS.map(lab=>{
    const published=courses.filter(c=>c.labId===lab.id&&c.published&&c.ownerId);
    const completed=published.filter(c=>(c.progressPercent||0)>=100).length;
    return <article key={lab.id} className="rounded-3xl border bg-white p-6 space-y-3"><h2 className="font-serif-ccl text-2xl font-bold">{lab.name}</h2><p className="text-sm text-zinc-600">{lab.description}</p><p className="text-xs">{published.length} published · {partnerCoursesFor(lab.id).length} planned partner courses · {completed} completed</p><button className="rounded-full bg-black text-white px-4 py-2 text-sm inline-flex items-center gap-2" onClick={()=>navigateWithParam('learn',lab.id)}>Explore courses <ArrowRight size={16}/></button></article>;
  })}</div>
  <section className="ccl-public space-y-4"><h2 className="font-serif-ccl text-2xl font-bold">AI Village partner learning paths</h2><PartnerCatalogue/></section>
 </div>;
};
