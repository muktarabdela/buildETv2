import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// Badge level definitions
const BADGE_LEVELS = [
    {
        id: "level_0",
        name: "Silent Coder",
        icon: "🤐",
        minProjects: 0,
        maxProjects: 0,
        description: "Haven't shipped yet. We're waiting to see your magic!"
    },
    {
        id: "level_1",
        name: "First Launch",
        icon: "🚀",
        minProjects: 1,
        maxProjects: 1,
        description: "You just launched your first project — keep building!"
    },
    {
        id: "level_2",
        name: "Builder Mode",
        icon: "🧱",
        minProjects: 2,
        maxProjects: 3,
        description: "You're in builder mode now — stacking up projects!"
    },
    {
        id: "level_3",
        name: "Code Streaker",
        icon: "🔥",
        minProjects: 4,
        maxProjects: 6,
        description: "🔥 You're on fire! Keep that momentum going."
    },
    {
        id: "level_4",
        name: "Dev Machine",
        icon: "🤖",
        minProjects: 7,
        maxProjects: 10,
        description: "You're becoming a building machine. Impressive!"
    },
    {
        id: "level_5",
        name: "Project Legend",
        icon: "🏆",
        minProjects: 11,
        maxProjects: Infinity,
        description: "You've earned your place as a community legend."
    }
] as const;

interface BadgeLevel {
    id: string;
    name: string;
    icon: string;
    minProjects: number;
    maxProjects: number;
    description: string;
}

interface AchievementsSectionProps {
    user: {
        projects?: {
            length: number;
        };
        stats?: {
            totalUpvotes: number;
            totalComments: number;
        };
    };
}

// Helper function to get current badge based on project count
const getCurrentBadge = (projectCount: number): BadgeLevel => {
    return BADGE_LEVELS.find(
        badge => projectCount >= badge.minProjects &&
            (badge.maxProjects === Infinity || projectCount <= badge.maxProjects)
    ) || BADGE_LEVELS[0];
};

// Helper function to check if a badge is unlocked
const isBadgeUnlocked = (badge: BadgeLevel, projectCount: number): boolean => {
    return projectCount >= badge.minProjects;
};



export default function AchievementsSection({ user }: any) {
    const userData = {
        projectCount: user?.projects?.length || 0,
        stats: user?.stats || { totalUpvotes: 0, totalComments: 0 }
    };

    const currentBadge = getCurrentBadge(userData.projectCount);

    return (
        <Card className="bg-card border-border">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border px-6 py-4">
                <CardTitle className="text-card-foreground text-xl font-bold tracking-tight">
                    Achievements
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                {/* Current Badge Display */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-6 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Current Level</h3>
                    <div className="flex items-center space-x-4">
                        <div className="text-4xl">{currentBadge.icon}</div>
                        <div>
                            <h4 className="text-xl font-bold text-foreground">{currentBadge.name}</h4>
                            <p className="text-muted-foreground">{currentBadge.description}</p>
                            <p className="text-sm text-primary font-medium mt-2">
                                Projects: {userData.projectCount}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Statistics Section */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                        <span className="text-2xl font-bold mb-1 text-foreground">{userData.projectCount}</span>
                        <span className="text-sm text-muted-foreground">Projects</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                        <span className="text-2xl font-bold mb-1 text-foreground">{userData.stats.totalUpvotes}</span>
                        <span className="text-sm text-muted-foreground">Upvotes</span>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                        <span className="text-2xl font-bold mb-1 text-foreground">{userData.stats.totalComments}</span>
                        <span className="text-sm text-muted-foreground">Comments</span>
                    </div>
                </div>

                {/* All Badges Grid */}
                <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Badge Progress</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {BADGE_LEVELS.map((badge) => {
                            const isUnlocked = isBadgeUnlocked(badge, userData.projectCount);
                            return (
                                <div
                                    key={badge.id}
                                    className={cn(
                                        "p-4 rounded-lg border transition-all duration-200",
                                        isUnlocked
                                            ? "bg-muted/70 border-primary/20"
                                            : "bg-muted/30 border-border opacity-60"
                                    )}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="text-2xl">{badge.icon}</div>
                                        <div>
                                            <h4 className="font-medium text-foreground">{badge.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                {badge.minProjects} project{badge.minProjects !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}


export function SkeletonAchievementsSection() {
    return (
        <Card className="bg-card border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
                <Skeleton className="h-6 w-36 bg-muted" />
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                {/* Current Badge Skeleton */}
                <div className="bg-muted/50 rounded-lg p-6 border border-border">
                    <Skeleton className="h-5 w-24 mb-4 bg-muted" />
                    <div className="flex items-center space-x-4">
                        <Skeleton className="h-12 w-12 rounded-md bg-muted" />
                        <div className="space-y-2 flex-1">
                            <Skeleton className="h-6 w-32 bg-muted" />
                            <Skeleton className="h-4 w-full bg-muted" />
                        </div>
                    </div>
                </div>

                {/* Stats Skeleton */}
                <div className="grid grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex flex-col items-center p-4 bg-muted/50 rounded-lg space-y-2">
                            <Skeleton className="h-6 w-12 bg-muted" />
                            <Skeleton className="h-4 w-16 bg-muted" />
                        </div>
                    ))}
                </div>

                {/* Badges Grid Skeleton */}
                <div>
                    <Skeleton className="h-6 w-32 mb-4 bg-muted" />
                    <div className="grid grid-cols-2 gap-4">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="p-4 bg-muted/50 rounded-lg border border-border">
                                <div className="flex items-center space-x-3">
                                    <Skeleton className="h-8 w-8 rounded-md bg-muted" />
                                    <div className="space-y-2 flex-1">
                                        <Skeleton className="h-4 w-24 bg-muted" />
                                        <Skeleton className="h-3 w-16 bg-muted" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}