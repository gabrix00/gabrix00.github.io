export default function Footer() {
    return (
        <footer className="py-8 border-t border-border-subtle bg-surface/30">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-sm text-text-secondary font-mono">
                    © {new Date().getFullYear()} Gabriele Tuccio
                </p>
            </div>
        </footer>
    );
}
