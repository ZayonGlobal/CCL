import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEARNING_LABS, catalogueCoursesFor } from '../../config/learningLabs';
import { CourseDirectory } from '../public/CourseDirectory';

export const LabsView: React.FC = () => {
 const { courses, navigateWithParam } = useApp();
 return <div className="space-y-8 pb-16 text-zinc-900">
  <header className="border-b pb-6"><h1 className="font-serif-ccl text-3xl sm:text-4xl font-bold">Your learning labs</h1><p className="text-sm text-zinc-600 mt-2">Explore five focused tracks and find courses for the skills you want to build.</p></header>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{LEARNING_LABS.map(lab=>{
    const published=courses.filter(c=>c.labId===lab.id&&c.published&&c.ownerId);
    const completed=published.filter(c=>(c.progressPercent||0)>=100).length;
    return <article key={lab.id} className="rounded-3xl border bg-white p-6 space-y-3"><h2 className="font-serif-ccl text-2xl font-bold">{lab.name}</h2><p className="text-sm text-zinc-600">{lab.description}</p><p className="text-xs">{published.length} published · {catalogueCoursesFor(lab.id).length} courses in the directory · {completed} completed</p><button className="rounded-full bg-black text-white px-4 py-2 text-sm inline-flex items-center gap-2" onClick={()=>navigateWithParam('learn',lab.id)}>Explore courses <ArrowRight size={16}/></button></article>;
  })}</div>
  <section className="ccl-public space-y-4"><h2 className="font-serif-ccl text-2xl font-bold">CCL course directory</h2><CourseDirectory/></section>
 </div>;
};
