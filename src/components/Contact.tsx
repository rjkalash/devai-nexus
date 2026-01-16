"use client";

import React from 'react';
import { Mail, Calendar } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-muted/10 border-t border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Let's Build Something Intelligent
                </h2>
                <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
                    Whether you need a full-stack application or a custom AI agent, I am ready to bring your vision to life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    <a
                        href="mailto:contact@devainexus.com"
                        className="flex flex-col items-center justify-center p-8 bg-card border border-border rounded-2xl hover:bg-secondary/50 transition-all hover:scale-105 group shadow-sm"
                    >
                        <Mail className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-foreground font-semibold mb-2">Email Me</h3>
                        <span className="text-muted-foreground text-sm">contact@devainexus.com</span>
                    </a>

                    <a
                        href="https://calendly.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center p-8 bg-card border border-border rounded-2xl hover:bg-secondary/50 transition-all hover:scale-105 group shadow-sm"
                    >
                        <Calendar className="w-8 h-8 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-foreground font-semibold mb-2">Book a Call</h3>
                        <span className="text-muted-foreground text-sm">Free 15-min discovery</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
