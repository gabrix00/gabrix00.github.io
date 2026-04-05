# COMPONENT ARCHITECTURE (React/Next.js)

Structure the `app/page.tsx` using the following modular components.

## 1. `<Navbar />` (Fixed Top)
* **Behavior:** Sticky, backdrop-blur.
* **Content:**
    * Left: Logo `{MB}` (Monospace).
    * Right: Links (Education, Research, Blog) mapping to `#section-id`.
    * **Mobile:** Simple hamburger menu.

## 2. `<HeroSection />`
* **Layout:** `flex flex-col items-center justify-center min-h-screen pt-20`.
* **Sub-components:**
    * `<CitationBlock />`: Displays "The limits of my language..." using a typewriter animation hook. Font: Serif.
    * `<ProfileSplit />`: A Grid (1 col mobile, 2 cols desktop).
        * **Left (Card):** Use `.glass-panel`. Contains `NextImage` (grayscale, rounded-xl), Name, and a `flex-row` of Social Icons (GitHub, LinkedIn, Mail, Scholar).
        * **Right (Bio):** Text block with `accent-primary` highlights on keywords (e.g., "NLP", "Ph.D.").

## 3. `<EducationTimeline />`
* **Data Structure:** Array of objects `{ year, title, place, description }`.
* **Visual:** Vertical line using a pseudo-element. Points on the line are dots using `accent-secondary`.
* **Interactivity:** Using Framer Motion, reveal each item as it enters the viewport (`whileInView`).

## 4. `<ResearchGrid />`
* **Layout:** CSS Grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
* **Component `<ProjectCard />`:**
    * Wrapper: `.glass-panel` with `whileHover={{ y: -5 }}`.
    * Top: Abstract Gradient or Generative Art placeholder image.
    * Content: Title, Abstract.
    * Tags: Array of badges (e.g., `[Transformer, Python]`) styled with `text-xs font-mono`.
    * Actions: "Paper" (FileText Icon) and "Code" (Github Icon) buttons.

## 5. `<BlogList />`
* **Layout:** Simple vertical stack.
* **Item:** Minimal row.
    * Left: Date (Mono).
    * Center: Title (Serif, large).
    * Right: Reading time.
* **Hover:** The Title changes color to `accent-secondary`.

## 6. `<Footer />`
* Simple centered text, `text-sm text-text-secondary`.