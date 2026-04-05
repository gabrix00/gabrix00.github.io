"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

const educationData = [
    {
        year: "Present",
        title: "Ph.D. in Computer Science",
        place: "University of Catania",
        description: "Focusing on Natural Language Processing and AI applications.",
    },
    {
        year: "2024",
        title: "M.Sc. in Data Science",
        place: "University of Catania",
        description: "Graduated with honors. Thesis on Sparse Attention mechanism based on Dependency Parsing.",
    },
    {
        year: "2022",
        title: "Bachelor in Business Administration",
        place: "University of Catania",
        description: "Graduated with honors. Thesis on Portfolio Optimization.",
    },
];

export default function EducationTimeline() {
    return (
        <section id="education" className="py-12 px-4 max-w-5xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-sans font-bold mb-12 text-center text-text-primary"
            >
                Education
            </motion.h2>

            <div className="relative border-l border-border-subtle ml-4 md:ml-0 md:pl-8 space-y-12">
                {educationData.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-0"
                    >
                        {/* Dot */}
                        <span className="absolute -left-[5px] md:-left-[33px] top-2 w-3 h-3 rounded-full bg-accent-secondary ring-4 ring-bg-deep" />

                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-start">
                            <span className="font-mono text-accent-primary text-sm whitespace-nowrap pt-1 md:w-32">
                                {item.year}
                            </span>
                            <div>
                                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                <h4 className="text-text-secondary font-medium">{item.place}</h4>
                                <p className="mt-2 text-text-secondary/80 whitespace-nowrap">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-center mt-12">
                <a
                    href="/cv/CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent-secondary/10 text-accent-secondary hover:bg-accent-secondary/20 font-medium border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                >
                    <Download size={20} />
                    Download Resume
                </a>
            </div>
        </section>
    );
}
