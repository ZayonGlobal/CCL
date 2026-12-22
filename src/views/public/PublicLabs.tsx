import React from 'react';
import { PublicPage, SectionHeading, PublicActions } from './PublicContent';
import { PartnerCatalogue } from './PartnerCatalogue';
export const PublicLabs: React.FC = () => <PublicPage eyebrow="Learning labs" title="Five labs. Practical skills. Purposeful work." intro="Start with AI Foundations, then discover focused learning paths for video, websites, automation and business. Explore the planned AI Village partnership by lab.">
  <section><SectionHeading eyebrow="Learning pathways" title="Explore the five CCL labs." text="AI Foundations is our free starting point. Partner courses are planned; published CCL lessons have their own availability."/><PartnerCatalogue /></section>
  <PublicActions secondary="public_courses" label="Explore published courses"/>
</PublicPage>;
