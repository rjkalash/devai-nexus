"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2, Database, Brain, Monitor } from 'lucide-react';
import { Project } from '@/types';
import Link from 'next/link';

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const { title, tagline, description, techStack, liveLink, repoLink, category } = project;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl bg-card border border-border backdrop-blur-sm hover:border-primary/50 transition-colors duration-300 flex flex-col h-full shadow-md"
        >
            {/* Top Gradient Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Image / Preview Area - KEEP DARK for aesthetics and contrast with code blocks */}
            <div className="h-48 bg-zinc-950 border-b border-border relative overflow-hidden group-hover:bg-zinc-900 transition-all duration-500">
                {/* Abstract Code Pattern */}
                <div className="absolute inset-0 p-6 flex flex-col justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-500 scale-95 group-hover:scale-100 transform origin-center">
                    <div className="flex gap-2 mb-3">
                        <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                    </div>
                    <div className="space-y-2 font-mono">
                        <div className="flex gap-2">
                            <div className="w-8 h-2 bg-blue-500/40 rounded"></div>
                            <div className="w-12 h-2 bg-purple-500/40 rounded"></div>
                            <div className="w-4 h-2 bg-zinc-600/40 rounded"></div>
                        </div>
                        <div className="flex gap-2 ml-4">
                            <div className="w-16 h-2 bg-pink-500/40 rounded"></div>
                            <div className="w-20 h-2 bg-green-500/40 rounded"></div>
                        </div>
                        <div className="flex gap-2 ml-4">
                            <div className="w-8 h-2 bg-zinc-600/40 rounded"></div>
                            <div className="w-14 h-2 bg-yellow-500/40 rounded"></div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <div className="w-10 h-2 bg-blue-500/40 rounded"></div>
                            <div className="w-6 h-2 bg-white/20 rounded"></div>
                        </div>
                        <div className="flex gap-2 ml-4">
                            <div className="w-24 h-2 bg-purple-500/40 rounded"></div>
                        </div>
                    </div>
                </div>

                {/* Floating Icon Overlay */}
                <div className="absolute bottom-4 right-4 p-3 bg-card/90 backdrop-blur-md rounded-xl border border-border shadow-lg group-hover:scale-110 group-hover:border-primary/30 transition-all duration-300">
                    {category.includes("AI") || category.includes("Generative") ? (
                        <Brain size={24} className="text-purple-500" />
                    ) : (
                        <Code2 size={24} className="text-blue-500" />
                    )}
                </div>

                {/* Project Title Watermark */}
                <div className="absolute top-4 left-4">
                    <h4 className="font-mono text-xs text-white/20 font-bold uppercase tracking-widest">{title}</h4>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-500 bg-blue-500/10 rounded-full mb-2">
                            {category}
                        </span>
                        <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                            {title}
                        </h3>
                        <p className="text-muted-foreground text-sm">{tagline}</p>
                    </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {description}
                </p>

                {/* Tech Stack */}
                <div className="mt-auto space-y-3 mb-6">
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {techStack.frontend && (
                            <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                                <Monitor size={12} className="text-blue-500" />
                                <span>{techStack.frontend}</span>
                            </div>
                        )}
                        {techStack.backend && (
                            <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                                <Code2 size={12} className="text-green-500" />
                                <span>{techStack.backend}</span>
                            </div>
                        )}
                        {techStack.database && (
                            <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                                <Database size={12} className="text-yellow-500" />
                                <span>{techStack.database}</span>
                            </div>
                        )}
                        {techStack.ai && (
                            <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                                <Brain size={12} className="text-purple-500" />
                                <span>{techStack.ai}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                    <Link
                        href={liveLink}
                        target="_blank"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium rounded-lg transition-colors shadow-lg shadow-primary/20"
                    >
                        <ExternalLink size={16} />
                        Live Demo
                    </Link>
                    <Link
                        href={repoLink}
                        target="_blank"
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium rounded-lg transition-colors border border-border"
                        title="View Code"
                    >
                        <Github size={18} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
