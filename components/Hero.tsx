// components/Hero.tsx
import Link from "next/link";
import { Button } from "./ui/button"; // Assuming this is a ShadCN/UI-like component
import { Code, Search } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Background gradients now use the primary theme color with opacity */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 z-0"></div>
            <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/20 to-transparent z-0 opacity-50 dark:opacity-70"></div>

            {/* Decorative blur elements using the primary theme color */}
            <div className="absolute left-10 top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl z-0"></div>
            <div className="absolute right-10 bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl z-0"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Heading now uses the --foreground and --primary variables for text color */}
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                        Showcase Your Projects.{" "}
                        <span className="text-primary">Get Hired!</span>
                    </h1>

                    {/* Subheading uses the --muted-foreground color for better readability */}
                    <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Join Ethiopia's premier platform for developers to showcase their work,
                        connect with peers, and get discovered by potential employers.
                    </p>

                    <div className="flex flex-col md:flex-row justify-center gap-4 mb-12">
                        <Link href="/projects/new">
                            {/* 
                                This button now implicitly uses --primary for background 
                                and --primary-foreground for text from your global styles.
                            */}
                            <Button size="lg" className="w-full md:w-auto">
                                <Code className="mr-2 h-5 w-5" />
                                Post Your Project
                            </Button>
                        </Link>
                        <Link href="/projects">
                            {/* 
                                This "outline" button correctly uses --border, --foreground,
                                and --accent for its states, making it theme-aware.
                            */}
                            <Button variant="outline" size="lg" className="w-full md:w-auto">
                                <Search className="mr-2 h-5 w-5" />
                                Explore Projects
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}