"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/types';
import ProjectCard from './ProjectCard';
import { Filter } from 'lucide-react';

interface ProjectFilterGridProps {
    projects: Project[];
}

const ProjectFilterGrid: React.FC<ProjectFilterGridProps> = ({ projects }) => {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = useMemo(() => {
        const cats = new Set(projects.map((p) => p.category));
        return ['All', ...Array.from(cats)];
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === 'All') return projects;
        return projects.filter((p) => p.category === selectedCategory);
    }, [selectedCategory, projects]);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                <div className="flex items-center gap-2 text-muted-foreground mr-4">
                    <Filter size={20} />
                    <span className="font-medium">Filter by:</span>
                </div>
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                                : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    No projects found in this category.
                </div>
            )}
        </div>
    );
};

export default ProjectFilterGrid;
