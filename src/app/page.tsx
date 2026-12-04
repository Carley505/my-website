import React from 'react';
import { Hero } from '@/components/Hero';
import { StatsBar } from '@/components/StatsBar';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { Services } from '@/components/Services';
import { Workflow } from '@/components/Workflow';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <About />
      <Skills />
      <ProjectShowcase />
      <Services />
      <Workflow />
      <Contact />
    </>
  );
}
