"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    text: string;
    projectId: string;
    projectTitle: string;
}

const testimonials: Testimonial[] = [
    {
        id: "1",
        name: "Dr. Sarah Chen",
        role: "Professor of Computer Science",
        company: "Tech University",
        text: "An exceptional student with a rare ability to grasp complex AI concepts and implement them into working applications rapidly. The biometric auth project was top-tier work.",
        projectId: "1",
        projectTitle: "BioSecure Auth"
    },
    {
        id: "2",
        name: "Alex Rivera",
        role: "CTO",
        company: "StartUp Inc.",
        text: "We hired for a quick RAG prototype, but the result was production-ready. The understanding of vector databases and retrieval quality was impressive for a fresher.",
        projectId: "2",
        projectTitle: "RAG Knowledge Base"
    },
    {
        id: "3",
        name: "Emily Zhang",
        role: "Project Manager",
        company: "FinTech Solutions",
        text: "Great communication and delivered the underlying infrastructure for our task tracker ahead of schedule. Highly recommended for full-stack tasks.",
        projectId: "4",
        projectTitle: "Smart Task Tracker"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground mb-4">
                        Client & Peer Feedback
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Real feedback from collaborations, demonstrating reliability and technical impact.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-card border border-border p-8 rounded-2xl relative flex flex-col hover:border-primary/30 transition-colors shadow-sm"
                        >
                            <Quote className="absolute top-6 right-6 text-muted-foreground/20 w-10 h-10" />

                            <p className="text-foreground/90 mb-6 relative z-10 italic">
                                "{t.text}"
                            </p>

                            <div className="mt-auto">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-foreground font-medium text-sm">{t.name}</h4>
                                        <p className="text-muted-foreground text-xs">{t.role} @ {t.company}</p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-border">
                                    <Link href={`/projects?highlight=${t.projectId}`} className="inline-flex items-center gap-2 text-xs text-blue-500 hover:text-blue-400 transition-colors">
                                        <LinkIcon size={12} />
                                        Project: {t.projectTitle}
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
