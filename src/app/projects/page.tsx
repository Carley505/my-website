import type { Metadata } from 'next';
import { projectsData } from '@/data/projects';
import { AllProjectsCatalog } from '@/components/AllProjectsCatalog';

export const metadata: Metadata = {
  title: 'All Projects & Architectures | Callistus Ngeywa',
  description: `Explore all ${projectsData.length} automation workflows, Excel Power Query engines, full-stack web applications, and Behance UI/UX design systems by Callistus Ngeywa.`,
  openGraph: {
    title: 'All Projects & Architectures | Callistus Ngeywa',
    description: `Complete catalog of ${projectsData.length} AI, automation, data, and full-stack projects.`,
    url: './projects/',
    type: 'website',
    locale: 'en_US',
    siteName: 'Callistus Ngeywa Portfolio',
    images: [
      {
        url: 'og-image.jpg',
        width: 1200,
        height: 896,
        alt: 'Callistus Ngeywa — AI & Data Automation Engineer Portfolio',
      },
    ],
  },
};

export default function AllProjectsPage() {
  return <AllProjectsCatalog />;
}
