// components/Stats.tsx

export default function Stats() {
    return (
        // Replaced static background and border colors with theme variables.
        // `bg-muted` provides a subtle, theme-aware background that separates this section.
        <section className="py-12 bg-muted border-y border-border">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        {/* The number color is already using the correct `text-primary` variable. */}
                        <p className="text-3xl md:text-4xl font-bold text-primary mb-2">200+</p>
                        {/* Replaced `text-gray-300` with `text-muted-foreground` for theme-aware secondary text. */}
                        <p className="text-muted-foreground">Projects Showcased</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</p>
                        <p className="text-muted-foreground">Active Developers</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold text-primary mb-2">1,000+</p>
                        <p className="text-muted-foreground">Community Members</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</p>
                        <p className="text-muted-foreground">Hiring Companies</p>
                    </div>
                </div>
            </div>
        </section>
    );
}