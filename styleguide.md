# NEXT.JS PROJECT SPECIFICATION: AI RESEARCHER PORTFOLIO

**Role:** You are a Senior Frontend Engineer specialized in Creative Coding.
**Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React (Icons).

## 1. Global Styles & Theme (Tailwind Config)
Extend `tailwind.config.ts` with these specific tokens to achieve the "Dark, Elegant, NLP" look.

### Color Palette (Extend Theme)
* **bg-deep:** `#0a0a0c` (Main page background)
* **bg-surface:** `#161b22` (Card background)
* **text-primary:** `#f0f6fc` (Headings)
* **text-secondary:** `#8b949e` (Body text)
* **accent-primary:** `#79c0ff` (Links, hover states - Soft Blue)
* **accent-secondary:** `#d2a8ff` (Gradients/NLP accents - Soft Purple)
* **border-subtle:** `#30363d`

### Typography (Next/Font)
* **Sans:** `Inter` (Body)
* **Serif:** `Playfair Display` or `Lora` (Headings & Citation)
* **Mono:** `JetBrains Mono` or `Fira Code` (Dates, Tags, Code snippets)

## 2. Global CSS (globals.css)
* Apply `bg-deep` and `text-primary` to the `body`.
* Add a custom utility class `.glass-panel`:
    ```css
    .glass-panel {
      @apply bg-surface/70 backdrop-blur-md border border-white/10;
    }
    ```

## 3. Animation Strategy (Framer Motion)
* **Page Load:** Staggered fade-in for sections (`variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}`).
* **Hero Citation:** Use a custom `TypewriterEffect` component.
* **Hover:** Subtle scale (1.02) on cards.