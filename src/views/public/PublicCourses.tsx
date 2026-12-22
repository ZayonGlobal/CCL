import React, { useState } from 'react';
import { Search, BookOpen, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PublicPage, SectionHeading, ChannelCard, Cards } from './PublicContent';
import { LEARNING_LABS, isActiveLab } from '../../config/learningLabs';
import { PartnerCatalogue } from './PartnerCatalogue';
export const PublicCourses: React.FC = () => {
 const { courses, navigateWithParam, catalogError, catalogLoading, retryCatalog } = useApp(); const [query, setQuery] = useState(''); const [labId,setLabId] = useState('all');
 const available = courses.filter(c => c.published && c.ownerId && isActiveLab(c.labId));
 const matching = available.filter(c => (labId === 'all' || c.labId === labId) && `${c.title} ${c.shortDesc} ${c.instructor.name}`.toLowerCase().includes(query.toLowerCase()));
 return <PublicPage eyebrow="Learning at CCL" title="Learn practical AI skills." intro="Explore courses for creative work, church media, digital products, websites and automation. Start with published learning or discover the planned partner catalogue.">
  <section><SectionHeading eyebrow="Our foundation focus" title="Better questions. Better creative decisions." text="These are the skills at the heart of our starting lab. Published course pages describe their specific lessons and access requirements." /><Cards items={[
   { title: 'Understand the tool', text: 'Get familiar with how AI responds, where it helps, and why its answers still need your judgment.' },
   { title: 'Write a useful prompt', text: 'Describe your audience, goal, and context. Learn to turn an unclear request into a clear creative brief.' },
   { title: 'Review what you make', text: 'Check facts and Scripture, refine the language, and consider accuracy and permissions before publishing.' }
  ]} /></section>
  <section><SectionHeading eyebrow="Course catalogue" title="Explore published learning." /><label className="ccl-search"><Search size={19} /><input aria-label="Search courses" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by topic or instructor" /></label><label className="flex items-center gap-3 my-4 text-sm font-semibold">Learning lab<select className="rounded-xl border bg-white p-2" value={labId} onChange={e=>setLabId(e.target.value)}><option value="all">All labs</option>{LEARNING_LABS.map(lab=><option key={lab.id} value={lab.id}>{lab.name}</option>)}</select></label>
  {catalogError && <div className="ccl-catalog-empty" role="status"><div><h3>Published catalogue temporarily unavailable</h3><p>{catalogError}</p><button className="ccl-button ccl-button-secondary" disabled={catalogLoading} onClick={()=>void retryCatalog()}>Try again</button></div></div>}
  {catalogLoading ? <p role="status">Loading published courses…</p> : matching.length ? <div className="ccl-card-grid">{matching.map(course => <article key={course.id} className="ccl-course-card"><img src={course.thumbnail} alt="" loading="lazy" /><div><p className="ccl-eyebrow">{course.labName} · {course.difficulty}</p><h3>{course.title}</h3><p>{course.shortDesc}</p><span className="ccl-small-note">{course.lessonCount} lessons · {course.durationMinutes} minutes</span><button className="ccl-text-link" onClick={() => navigateWithParam('course_detail', course.id)}>View course details<ArrowUpRight size={18} /></button></div></article>)}</div> : !catalogError && <div className="ccl-catalog-empty" role="status"><span className="ccl-icon-box"><BookOpen size={26} /></span><div><h3>{query ? 'No course matches your search.' : 'The next chapter is taking shape.'}</h3><p>{query ? 'Try a different topic or clear your search.' : 'Instructor-published courses will appear here as they are ready. In the meantime, explore the free AI Bible and creative resources in our channel.'}</p></div></div>}
  </section><section><SectionHeading eyebrow="AI Village partner catalogue" title="More ways to learn."/><PartnerCatalogue query={query} labId={labId}/></section><ChannelCard />
 </PublicPage>;
};
