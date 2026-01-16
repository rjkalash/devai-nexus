"use client";

import React from 'react';
import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, ArrowUp, Heart, Code2 } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-background border-t border-border relative overflow-hidden pt-16 pb-8">
            {/* Background Glow */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-900/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
                            <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-colors">
                                <Code2 size={24} className="text-white" />
                            </div>
                            <span className="text-2xl font-bold text-foreground tracking-tight">
                                DevAI<span className="text-blue-500">Nexus</span>
                            </span>
                        </Link>
                        <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
                            Bridging the gap between robust Full-Stack Engineering and intelligent Generative AI agents.
                            Let's build the future, one line of code at a time.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://github.com" target="_blank" className="p-2 bg-secondary rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all">
                                <Github size={20} />
                            </a>
                            <a href="https://twitter.com" target="_blank" className="p-2 bg-secondary rounded-lg text-muted-foreground hover:text-blue-400 hover:bg-secondary/80 transition-all">
                                <Twitter size={20} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" className="p-2 bg-secondary rounded-lg text-muted-foreground hover:text-blue-600 hover:bg-secondary/80 transition-all">
                                <Linkedin size={20} />
                            </a>
                            <a href="mailto:contact@example.com" className="p-2 bg-secondary rounded-lg text-muted-foreground hover:text-red-400 hover:bg-secondary/80 transition-all">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-6">Navigation</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> About
                                </Link>
                            </li>
                            <li>
                                <Link href="/#contact" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Status Column */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-6">Status</h4>
                        <div className="bg-secondary/30 rounded-xl p-4 border border-border">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="relative">
                                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                                    <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
                                </div>
                                <span className="text-green-500 font-medium text-sm">Available for Work</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Currently accepting new freelance projects and collaborations.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-muted-foreground text-sm flex items-center gap-1">
                        © {new Date().getFullYear()} DevAI Nexus. Made with <Heart size={14} className="text-red-500 fill-red-500" /> & Next.js.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-full border border-border hover:border-foreground/20 hover:bg-secondary"
                    >
                        Back to Top
                        <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
