import React from 'react';
import { PublicPage, SectionHeading, PublicActions } from './PublicContent';
import { CourseDirectory } from './CourseDirectory';
export const PublicLabs: React.FC = () => <PublicPage eyebrow="Learning labs" title="Five labs. Practical skills. Purposeful work." intro="Start with AI Foundations, then discover focused learning paths for video, websites, automation and business. Explore the CCL curriculum by lab.">
  <section><SectionHeading eyebrow="Learning pathways" title="Explore the five CCL labs." text="Start with AI Foundations or choose a lab that fits your goals."/><CourseDirectory /></section>
  <PublicActions secondary="public_courses" label="Explore published courses"/>
</PublicPage>;
