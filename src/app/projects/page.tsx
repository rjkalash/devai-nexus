import React from 'react';
import ProjectFilterGrid from '@/components/ProjectFilterGrid';
import projectsData from '@/data/projects.json';
import { Project } from '@/types';

export const metadata = {
    title: 'Projects | DevAI Nexus',
    description: 'Showcasing Full-Stack and Generative AI projects designed to deliver value.',
};

export default function ProjectsPage() {
    const projects: Project[] = projectsData;

    return (
        <main className="min-h-screen bg-background text-foreground pt-24 pb-20">
            <div className="relative">
                {/* Background Gradients */}
                <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-50 dark:opacity-50 opacity-20" />
                <div className="absolute top-20 left-0 -z-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl opacity-50 dark:opacity-50 opacity-20" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 mb-6">
                        Featured Projects
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A curated collection of web applications and AI agents demonstrating my capabilities in Full-Stack Engineering and Generative AI.
                    </p>
                </div>

                <ProjectFilterGrid projects={projects} />
            </div>
        </main>
    );
}
