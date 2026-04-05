import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import EducationTimeline from "../components/EducationTimeline";
import ResearchGrid from "../components/ResearchGrid";
import BlogList from "../components/BlogList";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-deep text-primary selection:bg-accent-secondary/30">
            <HeroSection />

            <div className="space-y-12 pb-12">
                <EducationTimeline />
                <ResearchGrid />
                {/* <BlogList /> */}
            </div>

            <Footer />
        </main>
    );
}
