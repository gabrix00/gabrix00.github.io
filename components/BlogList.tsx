"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
    {
        date: "2023-11-15",
        title: "Understanding Large Language Models: A Deep Dive",
        readingTime: "10 min read",
        slug: "#"
    },
    {
        date: "2023-09-22",
        title: "The Future of Creative Coding with AI",
        readingTime: "5 min read",
        slug: "#"
    },
    {
        date: "2023-06-10",
        title: "Optimizing React Performance for Data Visualization",
        readingTime: "8 min read",
        slug: "#"
    }
];

export default function BlogList() {
    return (
        <section id="blog" className="py-12 px-4 max-w-5xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-sans font-bold mb-12 text-center text-text-primary"
            >
                Latest Thoughts
            </motion.h2>

            <div className="space-y-8">
                {posts.map((post, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group"
                    >
                        <Link href={post.slug} className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-border-subtle hover:border-accent-primary/50 transition-colors">
                            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
                                <span className="font-mono text-sm text-text-secondary/60">{post.date}</span>
                                <h3 className="text-xl font-sans font-medium text-white group-hover:text-accent-secondary transition-colors">
                                    {post.title}
                                </h3>
                            </div>
                            <span className="text-sm font-mono text-text-secondary mt-2 md:mt-0">
                                {post.readingTime}
                            </span>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
