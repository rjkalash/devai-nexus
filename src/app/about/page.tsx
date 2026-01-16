"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Code, Rocket, CheckCircle, Clock, Zap } from 'lucide-react';

export default function AboutPage() {
    const steps = [
        {
            title: "Consultation & Strategy",
            description: "We start by analyzing your problem statement. I ask the right questions to understand not just what you want to build, but why.",
            icon: <Lightbulb size={24} className="text-yellow-500" />
        },
        {
            title: "Prototyping & Development",
            description: "Using Next.js and modern AI frameworks, I build rapid prototypes followed by scalable production code. You get updates at every milestone.",
            icon: <Code size={24} className="text-blue-500" />
        },
        {
            title: "Deployment & Optimization",
            description: "I handle the DevOps—deployment, SEO optimization, and performance tuning—ensuring your app is 95+ Lighthouse certified.",
            icon: <Rocket size={24} className="text-purple-500" />
        }
    ];

    return (
        <main className="min-h-screen bg-background text-foreground pt-24 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Intro / Story */}
                <section className="mb-24 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        More Than Just <span className="text-blue-500">Code</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
                    >
                        My journey into Full-Stack Development wasn't linear. It started with a curiosity about how data shapes decisions, which led me to the world of Generative AI.
                        <br /><br />
                        As a self-driven developer, I've spent countless nights deconstructing LLMs, fine-tuning RAG pipelines, and building interfaces that feel magic. I don't just write code; I engineer solutions that bridge human intent with machine intelligence.
                    </motion.p>
                </section>

                {/* Process */}
                <section className="mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">My Development Process</h2>
                        <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-card border border-border p-6 rounded-2xl relative shadow-sm hover:border-primary/50 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {step.description}
                                </p>

                                {i < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-border" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Why Work With Me */}
                <section className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-8 md:p-12 rounded-3xl border border-border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Why Collaborate with a <br /> Fresher?</h2>
                            <p className="text-muted-foreground mb-6">
                                Experience is valuable, but so is agility and a hunger to prove one's worth. I bring a modern tech stack perspective that many legacy developers lack.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <CheckCircle size={20} className="text-green-500" />
                                    <span className="text-muted-foreground">Cutting-edge knowledge (Next.js 14, GenAI)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Zap size={20} className="text-yellow-500" />
                                    <span className="text-muted-foreground">Agile, rapid prototyping mindset</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Clock size={20} className="text-blue-500" />
                                    <span className="text-muted-foreground">Cost-effective & dedicated attention</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative">
                            {/* Decorative Elements */}
                            <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl" />
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />

                            <div className="bg-card/80 backdrop-blur-md border border-border p-6 rounded-xl relative z-10 shadow-lg">
                                <p className="italic text-foreground text-lg mb-4">
                                    "He brings a fresh perspective that challenges the status quo. The code quality matches senior level output."
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-secondary" />
                                    <span className="text-sm font-semibold text-foreground">Previous Client</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
