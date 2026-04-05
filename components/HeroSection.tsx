"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, GraduationCap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const TypewriterEffect = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text.charAt(index));
                setIndex((prev) => prev + 1);
            }, 50); // Speed of typing
            return () => clearTimeout(timeout);
        }
    }, [index, text]);

    return (
        <span className="font-sans text-xl md:text-2xl lg:text-3xl text-text-primary/90 font-light whitespace-normal md:whitespace-nowrap">
            "{displayedText}<span className="animate-pulse">|</span>"
        </span>
    );
};

export default function HeroSection() {
    return (
        <section className="flex flex-col items-center justify-center min-h-screen pt-0 px-4">
            <div className="max-w-5xl w-full space-y-12">
                <div className="text-center h-20 md:h-28 flex items-center justify-center w-full">
                    <TypewriterEffect text="The only way to do great work is to love what you do." />

                </div>

                <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8 items-center">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="glass-panel p-4 rounded-2xl flex flex-col items-center space-y-4"
                    >
                        <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-accent-secondary/50 grayscale hover:grayscale-0 transition-all duration-500">
                            <Image
                                src="/img/io.png"
                                alt="Gabriele Tuccio"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        <div className="text-center space-y-2">
                            <h2 className="text-2xl font-bold font-sans text-white">Gabriele Tuccio</h2>
                            <p className="text-text-secondary font-mono text-sm">Data Scientist & AI Researcher</p>
                        </div>

                        <div className="flex space-x-4">
                            <Link href="https://github.com/gabrix00" target="_blank" className="p-2 text-text-secondary hover:text-accent-primary transition-colors">
                                <Github size={20} />
                            </Link>
                            <Link href="https://www.linkedin.com/in/gabriele-tuccio/" target="_blank" className="p-2 text-text-secondary hover:text-accent-primary transition-colors">
                                <Linkedin size={20} />
                            </Link>
                            <Link href="https://scholar.google.com/citations?user=aOkj9lMAAAAJ&hl=it" target="_blank" className="p-2 text-text-secondary hover:text-accent-primary transition-colors">
                                <GraduationCap size={20} />
                            </Link>
                            <Link href="mailto:gabriele.tuccio@phd.unict.it" className="p-2 text-text-secondary hover:text-accent-primary transition-colors">
                                <Mail size={20} />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Bio */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6 text-lg text-text-secondary leading-relaxed"
                    >
                        <p>
                            My name is Gabriele Tuccio, and I am a second-year <span className="text-accent-primary font-medium">Ph.D. Student</span> in Computer Science at the University of Catania, Italy, under the supervision of <Link href="https://scholar.google.it/citations?user=ORzjqRsAAAAJ&hl=it" target="_blank" className="hover:text-accent-primary underline decoration-accent-primary/30 underline-offset-4 transition-colors">Prof. Misael Mongiovì</Link>.

                        </p>
                        <p>
                            My research focuses on the application of <span className="text-accent-secondary">Large Language Models (LLMs),</span> with particular emphasis on <span className="text-accent-secondary">constrained decoding techniques based on formal languages</span> to guide and control their generation phase.
                            In addition, I explore <span className="text-accent-secondary">machine translation systems</span> from natural language to sign languages (LIS and ASL), aiming to develop inclusive technologies that enhance communication accessibility.
                        </p>
                        <p>
                            Passionate about developing <span className="text-accent-secondary"> AI industrial applications</span> that solve real-world business problems.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
