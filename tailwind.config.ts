import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "deep": "var(--deep)",
                "surface": "var(--bg-surface)",
                "text-primary": "var(--text-primary)",
                "text-secondary": "var(--text-secondary)",
                "accent-primary": "var(--accent-primary)",
                "accent-secondary": "var(--accent-secondary)",
                "border-subtle": "var(--border-subtle)",
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
                serif: ["var(--font-playfair)"],
                mono: ["var(--font-jetbrains)"],
            },
        },
    },
    plugins: [],
};
export default config;
