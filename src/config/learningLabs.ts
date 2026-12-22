import type { LabId } from '../types';

export const LEARNING_LABS = [
  { id: 'ai-foundations', name: 'AI Foundations Lab', description: 'Choose the right AI tools, build effective prompts, and verify outputs responsibly.', project: 'Create a reusable prompting and verification workflow.' },
  { id: 'video', name: 'Video Lab', description: 'Produce AI-assisted videos for storytelling, outreach and creative businesses.', project: 'Create a short video campaign for a ministry or business.' },
  { id: 'web-build', name: 'Web & Build Lab', description: 'Plan websites, landing pages, and useful digital products with AI.', project: 'Prototype a website or digital tool for a real audience.' },
  { id: 'automation', name: 'Automation Lab', description: 'Design consent-based messaging and repeatable publishing workflows.', project: 'Build a workflow with human review and clear opt-out controls.' },
  { id: 'business', name: 'Business Lab', description: 'Develop ethical digital products and learn practical business administration.', project: 'Create a digital product offer and a responsible launch plan.' },
] as const satisfies ReadonlyArray<{id: LabId; name: string; description: string; project: string}>;

export const isActiveLab = (id: string) => LEARNING_LABS.some(lab => lab.id === id);
export const labName = (id: string, fallback = id) => LEARNING_LABS.find(lab => lab.id === id)?.name ?? fallback;
type ActiveLabId = typeof LEARNING_LABS[number]['id'];

export interface PartnerCourse {
  id: string;
  labId: ActiveLabId;
  title: string;
  description: string;
  application: string;
  note?: string;
}
export const PARTNER_COURSES: readonly PartnerCourse[] = [
  {id:'llm-101', labId:'ai-foundations', title:'Which AI and When? LLM 101', description:'Compare language models and develop practical prompting habits.', application:'Research, creative writing and ministry communications.'},
  {id:'ai-video', labId:'video', title:'AI Video Creation', description:'Explore AI-assisted production and storytelling for short videos.', application:'Gospel storytelling, event promotions and creative advertising.', note:'AI Village also lists private live training for this subject.'},
  {id:'websites', labId:'web-build', title:'Websites, Landing Pages & Sales Pages with AI', description:'Plan and build websites and focused campaign pages.', application:'Church websites, outreach campaigns and small businesses.'},
  {id:'landing-pages', labId:'web-build', title:'Landing Pages and Sales Pages in 10 Minutes with AI', description:'Explore focused single-page campaigns and rapid prototyping.', application:'Event registration and ethical digital product launches.', note:'Listed in the AI Village bundle; confirm standalone availability.'},
  {id:'vibe-coding', labId:'web-build', title:'Advanced Product Design & Vibe Coding', description:'Explore product design and AI-assisted application development.', application:'Useful tools for churches and creative teams.', note:'Confirm course format and access; AI Village advertises live advanced web training.'},
  {id:'tasker', labId:'automation', title:'WhatsApp Automation with Tasker', description:'Explore repeatable messaging workflows on Android.', application:'Opt-in church and customer communication.'},
  {id:'smal', labId:'automation', title:'Social Media Automation Lab (SMAL)', description:'Explore content planning and distribution workflows.', application:'Responsible ministry and creative publishing.', note:'AI Village lists this as a pre-order; CCL availability is not confirmed.'},
  {id:'psdp', labId:'business', title:'Psychology of Selling Digital Products (PSDP)', description:'Explore digital product positioning, packaging and selling.', application:'Faith-based resources and ethical creative entrepreneurship.'},
  {id:'cac-business', labId:'business', title:'Register Your Business Name with CAC Using AI', description:'Explore AI-assisted preparation for Nigerian business name registration.', application:'Practical administration for creative businesses.'},
  {id:'cac-company', labId:'business', title:'CAC Company Registration with AI (RC / Ltd)', description:'Explore preparation for Nigerian company registration.', application:'Planning the formal structure of a growing creative business.', note:'Confirm inclusion in the CCL partnership.'},
];

export function partnerCoursesFor(labId: string, query = '') {
  const q = query.trim().toLowerCase();
  return PARTNER_COURSES.filter(course => (labId === 'all' || course.labId === labId) && [course.title, course.description, course.application, labName(course.labId)].join(' ').toLowerCase().includes(q));
}
