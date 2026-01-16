"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Image as ImageIcon, FileText, Send, Sparkles } from 'lucide-react';

const AIToolbox = () => {
    const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'rag'>('chat');

    return (
        <section className="py-24 bg-card border-y border-border relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    {/* Text Content */}
                    <div className="md:w-1/3">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            My AI Toolbox
                        </h2>
                        <p className="text-muted-foreground mb-8">
                            Explore my experimental playground where I test new models, fine-tuning techniques, and agentic workflows.
                        </p>

                        <div className="space-y-4">
                            <button
                                onClick={() => setActiveTab('chat')}
                                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${activeTab === 'chat'
                                        ? 'bg-blue-600/10 border-blue-500/50 text-blue-500'
                                        : 'bg-secondary/50 border-border text-muted-foreground hover:bg-secondary hover:text-foreground'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${activeTab === 'chat' ? 'bg-blue-600 text-white' : 'bg-secondary'}`}>
                                    <MessageSquare size={20} />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold">Custom Chatbot</h3>
                                    <p className="text-xs opacity-70">Fine-tuned on my portfolio data</p>
                                </div>
                            </button>

                            <button
                                onClick={() => setActiveTab('image')}
                                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${activeTab === 'image'
                                        ? 'bg-purple-600/10 border-purple-500/50 text-purple-500'
                                        : 'bg-secondary/50 border-border text-muted-foreground hover:bg-secondary hover:text-foreground'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${activeTab === 'image' ? 'bg-purple-600 text-white' : 'bg-secondary'}`}>
                                    <ImageIcon size={20} />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold">Image Generator</h3>
                                    <p className="text-xs opacity-70">Stable Diffusion ControlNet Demo</p>
                                </div>
                            </button>

                            <button
                                onClick={() => setActiveTab('rag')}
                                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${activeTab === 'rag'
                                        ? 'bg-green-600/10 border-green-500/50 text-green-500'
                                        : 'bg-secondary/50 border-border text-muted-foreground hover:bg-secondary hover:text-foreground'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${activeTab === 'rag' ? 'bg-green-600 text-white' : 'bg-secondary'}`}>
                                    <FileText size={20} />
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold">Document Q&A</h3>
                                    <p className="text-xs opacity-70">RAG system for technical docs</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Interactive Preview */}
                    <div className="md:w-2/3 w-full">
                        <div className="bg-background/80 border border-border rounded-2xl h-[500px] overflow-hidden relative backdrop-blur-sm shadow-xl">
                            <AnimatePresence mode="wait">
                                {activeTab === 'chat' && (
                                    <motion.div
                                        key="chat"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="absolute inset-0 flex flex-col"
                                    >
                                        <div className="p-4 border-b border-border bg-secondary/30 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                            <span className="text-sm font-medium text-foreground">Portfolio Assistant</span>
                                        </div>
                                        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                                            <div className="flex justify-start">
                                                <div className="bg-secondary text-foreground rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%] text-sm">
                                                    Hi there! I'm a virtual assistant trained on this portfolio. Ask me about my tech stack or project history.
                                                </div>
                                            </div>
                                            <div className="flex justify-end">
                                                <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] text-sm">
                                                    What experience do you have with Vector Databases?
                                                </div>
                                            </div>
                                            <div className="flex justify-start">
                                                <div className="bg-secondary text-foreground rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%] text-sm">
                                                    I have extensive experience with Qdrant and Pinecone, primarily used for building high-performance RAG (Retrieval-Augmented Generation) systems. I've optimized vector search latency by 40% in a recent enterprise project.
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-4 border-t border-border">
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    placeholder="Type your message..."
                                                    className="w-full bg-secondary/50 border border-input rounded-full pl-4 pr-12 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                                                />
                                                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary rounded-full text-primary-foreground hover:bg-primary/90 transition-colors">
                                                    <Send size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'image' && (
                                    <motion.div
                                        key="image"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="absolute inset-0 flex flex-col p-8 items-center justify-center bg-zinc-900" // Keep image gen dark for contrast or adjust? Dark is better for visuals.
                                    >
                                        <div className="aspect-square w-full max-w-sm bg-black rounded-xl overflow-hidden relative group border border-zinc-800">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 z-10">
                                                <p className="text-white font-medium">Prompt: "Cyberpunk city with neon lights, realistic, 8k"</p>
                                            </div>
                                            {/* Placeholder for actual generated image */}
                                            <div className="w-full h-full bg-gradient-to-br from-purple-500 to-cyan-500 animate-pulse" />
                                            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs text-white flex items-center gap-1 z-20">
                                                <Sparkles size={12} className="text-yellow-400" /> Generated in 1.2s
                                            </div>
                                        </div>

                                        <div className="mt-8 w-full max-w-sm">
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value="Cyberpunk city with neon lights, realistic, 8k"
                                                    readOnly
                                                    className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-gray-300 focus:outline-none"
                                                />
                                                <button className="px-4 py-2 bg-purple-600 rounded-lg text-white text-sm font-medium hover:bg-purple-500">
                                                    Generate
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'rag' && (
                                    <motion.div
                                        key="rag"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="absolute inset-0 flex flex-col"
                                    >
                                        <div className="p-4 border-b border-border bg-secondary/30 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <FileText className="text-green-500" size={20} />
                                                <span className="text-sm font-medium text-foreground">Document Analysis</span>
                                            </div>
                                            <span className="text-xs text-muted-foreground">Processed 14 pages</span>
                                        </div>
                                        <div className="flex-1 flex">
                                            <div className="w-1/2 border-r border-border p-6 bg-secondary/20">
                                                <div className="h-4 bg-secondary rounded w-3/4 mb-4" />
                                                <div className="h-4 bg-secondary rounded w-full mb-4" />
                                                <div className="h-4 bg-secondary rounded w-5/6 mb-4" />
                                                <div className="h-4 bg-secondary rounded w-full mb-8" />

                                                <div className="h-32 bg-yellow-500/10 border border-yellow-500/20 rounded p-4 relative">
                                                    <span className="absolute -top-3 left-4 bg-background border border-border px-2 text-xs text-yellow-500 rounded">Context Source</span>
                                                    <p className="text-xs text-muted-foreground">
                                                        ...deployment pipelines using Docker containers ensure consistency across environments. This reduces "works on my machine" issues by packaging dependencies...
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="w-1/2 p-6 flex flex-col">
                                                <div className="flex-1">
                                                    <p className="text-sm text-muted-foreground mb-2">User Question:</p>
                                                    <p className="text-foreground text-sm font-medium mb-6">How does Docker help with deployment?</p>

                                                    <p className="text-sm text-muted-foreground mb-2">Agent Response:</p>
                                                    <p className="text-green-600 dark:text-green-400 text-sm leading-relaxed">
                                                        Docker helps by packaging the application and its dependencies into a container. This ensures that the application runs successfully in any environment, effectively eliminating the common "works on my machine" problem.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIToolbox;
