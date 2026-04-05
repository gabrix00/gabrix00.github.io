"use client";

import { motion } from "framer-motion";
import { FileText, Github, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        title: "Syntactic Based Attention",
        subtitle: "Dependency Parsing for Explainable Attention",
        publishedIn: "Master's Thesis",
        abstract: "My Master's Thesis evaluates a novel sparse attention mechanism called 'Syntactic Based Attention', which uses Dependency Parsing to constrain model focus in an explainable way. By moving beyond heuristic constraints, it enhances interpretability in models like BERT. The project implements Masked Language Modeling (MLM) and Natural Language Inference (NLI) on the MultiNLI dataset, comparing a custom BERT-Base architecture with its standard counterpart.",
        tags: ["BERT", "NLP", "Sparse Attention"],
        paperLink: "#",
        image: "/img/attention_mask.png"
    },
    {
        title: "GrammarLLM: Grammar Constrained Natural Language Generation",
        subtitle: "Efficient structural decoding for LLMs",
        publishedIn: "Findings of ACL 2025",
        abstract: "GRAMMAR-LLM is a novel framework that integrates formal grammatical constraints into the LLM decoding phase. It enforces syntactic correctness in linear time while maintaining expressiveness in grammar rule definition. To achieve this, we define a class of grammars, called LL (prefix), which we show to be equivalent to LL(1), specifically designed for their use with LLMs.",
        tags: ["Structured Output", "LLprefix", "Formal Languages"],
        paperLink: "https://aclanthology.org/2025.findings-acl.177/",
        codeLink: "https://github.com/misaelmongiovi/grammarllm",
        image: "/img/grammarllm.png"
    },
    {
        title: "Leveraging Large Language Models for Accurate Sign Language Translation in Low-Resource Scenarios",
        subtitle: "AulSign: LLMs for Sign Language Translation",
        publishedIn: "ECAI 2025",
        abstract: "AulSign is a novel framework for sign language translation that leverages retrieval-augmented generative models for enabling translation to previously unseen languages. It achieves state-of-the-art performance in spoken-to-sign and sign-to-spoken translation for both English ASL and Italian LIS, excelling in low-resource scenarios. By using structured vocabularies and a modular, explainable architecture, AulSign enhances translation accuracy, interpretability, and error analysis",
        tags: ["Sign Language", "LLM", "In-Context Learning"],
        paperLink: "https://ebooks.iospress.nl/doi/10.3233/FAIA251315",
        codeLink: "https://github.com/gabrix00/AulSign",
        image: "/img/aulsign.png"
    }
];

export default function ResearchGrid() {
    return (
        <section id="research" className="py-12 px-4 max-w-5xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-sans font-bold mb-12 text-center text-text-primary"
            >
                Selected Research
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="glass-panel rounded-xl overflow-hidden flex flex-col h-full"
                    >
                        <div className="h-48 bg-surface relative overflow-hidden group">
                            {project.image ? (
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/10 to-accent-secondary/10 flex items-center justify-center">
                                    <FileText className="text-accent-secondary/20" size={48} />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light pointer-events-none"></div>

                            {/* Venue Badge */}
                            <div className="absolute top-4 right-4 z-10">
                                <span className="px-3 py-1 rounded-full bg-deep text-accent-secondary text-[10px] font-bold uppercase tracking-wider border border-white/10">
                                    {project.publishedIn}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-white mb-1 leading-tight">{project.title}</h3>
                            <p className="text-sm text-text-secondary/60 mb-2 font-medium italic">
                                {project.subtitle}
                            </p>
                            <p className="text-text-secondary text-sm mb-4 flex-grow">
                                {project.abstract}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 rounded-md bg-accent-secondary/10 text-xs font-mono text-accent-secondary border border-white/10">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                                {project.paperLink && project.paperLink !== "#" && (
                                    <Link href={project.paperLink} className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors">
                                        <FileText size={16} /> Paper
                                    </Link>
                                )}
                                {"codeLink" in project && project.codeLink && project.codeLink !== "#" && (
                                    <Link href={project.codeLink} className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors">
                                        <Github size={16} /> Code
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
