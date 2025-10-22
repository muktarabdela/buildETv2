import Image from "next/image"

import { Skeleton } from "@/components/ui/skeleton"
import { Github, Linkedin, Twitter, MapPin, Globe, Edit, Check, Star, MessageCircle, UserPlus, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import SettingsModal from "./settings"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"


// Status display configuration - moved outside for better organization
const statusOptions = [
    { value: 'open_to_work', label: 'Open to Work', className: 'bg-green-500/10 text-green-400 border-green-500/20' },
    { value: 'hiring', label: 'Hiring', className: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    // 'none' status will not be rendered
];

export default function ProfileHeader({ user, isOwner, about }: any) {
    console.log("user at profile header", user)
    const currentStatus = statusOptions.find(opt => opt.value === user.status);

    return (
        // Use bg-card and border for a clean, theme-aware container
        <div className="bg-card border border-border rounded-xl p-6 md:p-8 relative">
            {isOwner && (
                <Link href={`/${user.username}/setting`}>
                    <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 flex items-center gap-2"
                        aria-label="Edit profile"
                    >
                        <Edit className="h-4 w-4" />
                        <span className="hidden md:inline">Edit Profile</span>
                    </Button>
                </Link>
            )}

            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8">
                {/* Profile Picture */}
                <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto md:mx-0">
                    <Image
                        src={user.profilePicture}
                        alt="profile picture"
                        fill
                        className="rounded-full object-cover border-4 border-background shadow-lg"
                    />
                    {/* Verified Badge */}
                    <div className="absolute bottom-1 right-1 bg-background rounded-full p-1">
                        <Check className="h-4 w-4 text-primary" />
                    </div>
                </div>

                {/* Profile Info */}
                <div className="space-y-4 text-center md:text-left">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold text-foreground">{user.displayName}</h1>
                        <p className="text-muted-foreground text-lg">@{user.username}</p>
                    </div>

                    {about?.title && (
                        <p className="text-foreground text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">
                            {about.title}
                        </p>
                    )}

                    {/* Social & Location Links */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2 items-center justify-center md:justify-start pt-2">
                        {user.location && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{user.location}</span>
                            </div>
                        )}
                        {user?.socialLinks?.github && (
                            <Link href={user?.socialLinks?.github} target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                                <Github className="h-4 w-4" />
                                <span className="hidden sm:inline">GitHub</span>
                            </Link>
                        )}
                        {user?.socialLinks?.linkedin && (
                            <Link href={user?.socialLinks?.linkedin} target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                                <Linkedin className="h-4 w-4" />
                                <span className="hidden sm:inline">LinkedIn</span>
                            </Link>
                        )}
                        {user?.socialLinks?.telegram && (
                            <Link href={user?.socialLinks?.telegram} target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                                <Send className="h-4 w-4" />
                                <span className="hidden sm:inline">Telegram</span>
                            </Link>
                        )}
                        {user.website_url && (
                            <Link href={user.website_url} target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                                <Globe className="h-4 w-4" />
                                <span className="hidden sm:inline">Website</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Status Badge */}
                {currentStatus && (
                    <div className="md:col-start-2 flex justify-center md:justify-end">
                        <Badge variant="outline" className={`py-1 px-4 text-sm ${currentStatus.className}`}>
                            {currentStatus.label}
                        </Badge>
                    </div>
                )}
            </div>
        </div>
    );
}


export function SkeletonProfileHeader() {
    return (
        <div className="bg-card border border-border rounded-xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8">
                {/* Profile Picture Skeleton */}
                <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto md:mx-0">
                    <Skeleton className="h-full w-full rounded-full bg-muted" />
                </div>

                {/* Profile Info Skeleton */}
                <div className="space-y-4 text-center md:text-left">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-48 mx-auto md:mx-0 rounded-md bg-muted" />
                        <Skeleton className="h-6 w-32 mx-auto md:mx-0 rounded-md bg-muted" />
                    </div>
                    <Skeleton className="h-5 w-full max-w-lg mx-auto md:mx-0 rounded-md bg-muted" />

                    {/* Social Links Skeleton */}
                    <div className="flex gap-4 pt-2 justify-center md:justify-start">
                        <Skeleton className="h-6 w-20 rounded-md bg-muted" />
                        <Skeleton className="h-6 w-20 rounded-md bg-muted" />
                        <Skeleton className="h-6 w-20 rounded-md bg-muted" />
                    </div>
                </div>
            </div>
        </div>
    );
}