import Image from "next/image"
import { ThumbsUp, MessageSquare, Bookmark, Heart, Edit, GraduationCap, Briefcase, Code, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { ProjectCard } from "@/components/ProjectCard"
import { EditProjectModal } from '@/components/projects/EditProjectModal'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import router from "next/router"
import { useRouter } from "next/navigation"

const aboutDeveloper = {
    fullName: "Jane Developer",
    bio: "A passionate full-stack developer focused on building scalable and accessible web applications.",
    experience: "5+ years",
    expertise: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    education: "B.Sc. in Computer Science, XYZ University",
    interests: "Open-source, DevOps, UI/UX design"
};

const socialLinks = [
    { name: "GitHub", icon: Code, url: "https://github.com" },
    { name: "LinkedIn", icon: Briefcase, url: "https://linkedin.com" },
    { name: "Twitter", icon: MessageSquare, url: "https://twitter.com" }
];


export default function PortfolioSection({ user, upvotedProjects = [], isOwner, about }: any) {
    const router = useRouter();
    const [editingProject, setEditingProject] = useState(null);

    // This state is needed if you want the tabs to be controlled
    const [activeTab, setActiveTab] = useState("about");

    // Display a prompt to complete the profile if the 'about' section is empty.
    if (!about || !about.about_me) {
        return (
            <Card className="bg-card border-border rounded-xl shadow-lg">
                <CardContent className="p-8 flex flex-col items-center justify-center text-center">
                    <h3 className="text-2xl font-semibold text-card-foreground mb-2">Showcase Your Work</h3>
                    <p className="text-muted-foreground mb-6">Complete your profile to add projects and display your portfolio.</p>
                    <Link href={`/${user.username}/complete`}>
                        <Button>Complete Profile</Button>
                    </Link>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="bg-card border-border rounded-xl shadow-lg">
            <CardHeader className="px-6 md:px-8 pt-6 md:pt-8 pb-0">
                <CardTitle className="text-2xl md:text-3xl font-bold text-card-foreground">
                    Portfolio
                    <span className="ml-4 text-sm font-normal text-muted-foreground">
                        {user?.projects?.length || 0} projects
                    </span>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Tabs defaultValue="about" className="w-full">
                    <TabsList className="flex justify-start space-x-4 px-6 md:px-8 bg-transparent border-b border-border">
                        {["about", "projects", "upvoted"].map((tab) => (
                            <TabsTrigger
                                key={tab}
                                value={tab}
                                className="relative px-1 pb-3 text-sm font-medium text-muted-foreground hover:text-foreground data-[state=active]:text-foreground transition-colors"
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 data-[state=active]:scale-x-100 transition-transform duration-300" />
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {/* --- About Tab --- */}
                    <TabsContent value="about" className="p-6 md:p-8 space-y-6">
                        <div className="bg-muted/50 p-4 rounded-lg border border-border">
                            <h3 className="text-lg font-semibold text-foreground mb-2">About Me</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{about.about_me}</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="bg-card">
                                <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-base font-medium">Experience</CardTitle><Briefcase className="h-5 w-5 text-muted-foreground" /></CardHeader>
                                <CardContent><p className="text-sm text-muted-foreground">{about.experience_summary}</p></CardContent>
                            </Card>
                            <Card className="bg-card">
                                <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-base font-medium">Expertise Level</CardTitle><Code className="h-5 w-5 text-muted-foreground" /></CardHeader>
                                <CardContent><div className="text-lg font-semibold text-foreground">{about.Experience_level}</div></CardContent>
                            </Card>
                            <Card className="bg-card">
                                <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-base font-medium">Education</CardTitle><GraduationCap className="h-5 w-5 text-muted-foreground" /></CardHeader>
                                <CardContent><p className="text-sm text-muted-foreground">{about.education_summary}</p></CardContent>
                            </Card>
                            <Card className="bg-card">
                                <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-base font-medium">Interests</CardTitle><BookOpen className="h-5 w-5 text-muted-foreground" /></CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {about.interests?.map((interest: string, index: number) => (
                                            <Badge key={index} variant="secondary">{interest}</Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* --- Projects Tab --- */}
                    <TabsContent value="projects" className="p-6 md:p-8">
                        {user.projects?.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {user.projects.map((project: any) => (
                                    <div key={project.id} className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 cursor-pointer" onClick={() => router.push(`/projects/${project.id}`)}>
                                        {isOwner && (
                                            <Button variant="secondary" size="icon" className="absolute top-3 right-3 z-20 h-8 w-8" onClick={(e) => { e.stopPropagation(); /* setEditingProject(project); */ }}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                        )}
                                        {/* Project Card Content... */}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center p-8">
                                <Code className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-xl font-semibold text-foreground mb-2">{isOwner ? "No Projects Yet" : "No Projects Available"}</h3>
                                <p className="text-muted-foreground mb-6 max-w-md mx-auto">{isOwner ? "Showcase your skills by adding your first project." : "This developer hasn't added any projects yet."}</p>
                                {isOwner && <Button onClick={() => router.push('/projects/new')}>Add Your First Project</Button>}
                            </div>
                        )}
                    </TabsContent>

                    {/* --- Upvoted Tab --- */}
                    <TabsContent value="upvoted" className="p-6 md:p-8">
                        {upvotedProjects.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* {upvotedProjects.map((project, index) => <ProjectCard key={project.id} project={project} />)} */}
                            </div>
                        ) : (
                            <div className="text-center p-8">
                                <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <p className="text-muted-foreground">No upvoted projects yet.</p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>

                {/* {editingProject && <EditProjectModal ... />} */}
            </CardContent>
        </Card>
    );
}

export function SkeletonPortfolioSection() {
    return (
        <Card className="bg-card border-border rounded-xl shadow-lg">
            <CardHeader className="px-6 md:px-8 pt-6 md:pt-8 pb-0">
                <div className="flex items-baseline">
                    <Skeleton className="h-8 w-36 bg-muted" />
                    <Skeleton className="ml-4 h-4 w-24 bg-muted" />
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="flex justify-start space-x-4 px-6 md:px-8 border-b border-border">
                    <Skeleton className="h-9 w-16 bg-transparent" />
                    <Skeleton className="h-9 w-20 bg-transparent" />
                    <Skeleton className="h-9 w-16 bg-transparent" />
                </div>
                <div className="p-6 md:p-8 space-y-6">
                    <div className="bg-muted/50 p-4 rounded-lg border border-border space-y-2">
                        <Skeleton className="h-6 w-28 bg-muted" />
                        <Skeleton className="h-4 w-full bg-muted" />
                        <Skeleton className="h-4 w-5/6 bg-muted" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[...Array(4)].map((_, i) => (
                            <Card key={i} className="bg-card">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <Skeleton className="h-5 w-24 bg-muted" />
                                    <Skeleton className="h-5 w-5 rounded-full bg-muted" />
                                </CardHeader>
                                <CardContent>
                                    <Skeleton className="h-4 w-full bg-muted" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}