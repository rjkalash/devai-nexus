"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    const [typedText, setTypedText] = useState("");
    const fullText = "print('Hello World, AI Future');";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setTypedText(fullText.slice(0, index + 1));
            index++;
            if (index === fullText.length) clearInterval(interval);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-16">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] dark:opacity-100 opacity-50" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] dark:opacity-100 opacity-50" />
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
            </div>

            <div className="container mx-auto px-4 z-10 relative">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 backdrop-blur-sm"
                    >
                        <Sparkles size={16} className="text-yellow-500" />
                        <span className="text-sm font-medium text-muted-foreground">Available for Freelance & Collaboration</span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground"
                    >
                        Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">Full-Stack</span> Solutions <br />
                        Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-400">Generative AI</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Bridging the gap between robust engineering and intelligent systems. I craft scalable web apps and integrate custom AI agents to solve real-world problems.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <Link
                            href="/projects"
                            className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-primary/20 w-full sm:w-auto justify-center"
                        >
                            View My Projects
                            <ArrowRight size={20} />
                        </Link>
                        <Link
                            href="#contact"
                            className="px-8 py-4 bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105 w-full sm:w-auto justify-center"
                        >
                            Contact for AI Consultation
                        </Link>
                    </motion.div>

                    {/* Dynamic Interactive Element (Mock Terminal) - Always Dark for aesthetic */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                        className="mx-auto max-w-lg bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl overflow-hidden text-left"
                    >
                        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-800/50 border-b border-zinc-800">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="ml-2 text-xs text-zinc-500 font-mono">ai-agent.py</span>
                        </div>
                        <div className="p-4 font-mono text-sm">
                            <div className="flex gap-2">
                                <span className="text-green-400">➜</span>
                                <span className="text-blue-400">~</span>
                                <span className="text-zinc-300">python3 ai-agent.py</span>
                            </div>
                            <div className="mt-2 text-zinc-300">
                                <span className="text-purple-400">Assistant:</span> {typedText}
                                <span className="animate-pulse inline-block w-2 h-4 bg-zinc-400 ml-1 align-middle"></span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
