"use client";
// app/page.tsx
import { Header } from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/AuthProvider";
import { TrendingUp } from "lucide-react"; // Assuming you might use this icon

export default function Home() {
    const { profile, session, signOut } = useAuth();
    console.log("profile", profile)
    console.log("session", session)
    return (
        <>
            <main>
                {!session && (
                    <Hero />
                )}
                <Stats />
                {/* Main Content */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Projects Column */}
                            <div className="w-full lg:w-[70%] space-y-16">
                                {/* Week Featured Projects */}
                                <div>
                                    <div className="flex items-center mb-8">
                                        <TrendingUp className="h-6 w-6 text-primary mr-3" />
                                        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                                            This Week's Featured Projects
                                        </h2>
                                    </div>
                                    {/* <FeaturedProjects ... /> */}
                                </div>

                                {/* Past Featured Projects */}
                                <div>
                                    <div className="flex items-center mb-8">
                                        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                                            Past Featured Projects
                                        </h2>
                                    </div>
                                    {/* <FeaturedProjectsHistory /> */}
                                </div>
                            </div>
                            {/* Sidebar */}
                            <aside className="w-full lg:w-[30%] space-y-8 sticky top-20 h-fit">
                                {/* Featured Developers */}
                                {/* <FeaturedDevelopers ... /> */}

                                {/* Join Community Card */}
                                <div className="bg-gradient-to-br from-primary/80 to-primary rounded-xl p-6 text-primary-foreground shadow-lg">
                                    <h3 className="text-xl font-bold mb-3">Join Our Community</h3>
                                    <p className="mb-4 text-primary-foreground/90">
                                        Connect with other Ethiopian developers, share ideas, and grow together.
                                    </p>
                                    <Button
                                        variant="secondary"
                                        className="w-full transition-transform transform hover:scale-105"
                                    >
                                        Join the Community
                                    </Button>
                                </div>

                                {/* How It Works Card */}
                                <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
                                    <h3 className="text-xl font-bold mb-4 text-card-foreground">How It Works</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start">
                                            <div className="bg-primary/10 text-primary rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-3 mt-0.5">1</div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Create an account</h4>
                                                <p className="text-sm text-muted-foreground">Sign up as a developer to start.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="bg-primary/10 text-primary rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-3 mt-0.5">2</div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Showcase your projects</h4>
                                                <p className="text-sm text-muted-foreground">Upload details, screenshots, and links.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="bg-primary/10 text-primary rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-3 mt-0.5">3</div>
                                            <div>
                                                <h4 className="font-medium text-foreground">Get feedback & connect</h4>
                                                <p className="text-sm text-muted-foreground">Receive upvotes and job offers.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}