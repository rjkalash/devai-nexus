import Link from 'next/link';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import AIToolbox from '@/components/AIToolbox';
import projectsData from '@/data/projects.json';
import { Project } from '@/types';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'DevAI Nexus | Full-Stack & GenAI Portfolio',
  description: 'Portfolio of a Full-Stack Developer specializing in Generative AI solutions.',
};

export default function Home() {
  const projects: Project[] = projectsData;
  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Hero />

      {/* Featured Projects Preview */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Featured Work</h2>
              <p className="text-muted-foreground">Selected projects demonstrating core capabilities.</p>
            </div>
            <Link
              href="/projects"
              className="hidden sm:flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
            >
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="mt-8 sm:hidden text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
            >
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <AIToolbox />

      <Testimonials />

      <Contact />
    </main>
  );
}
