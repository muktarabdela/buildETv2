// app/[username]/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/AuthProvider';
import ProfileHeader, { SkeletonProfileHeader } from '@/components/profile/profile-header';
import PortfolioSection, { SkeletonPortfolioSection } from '@/components/profile/portfolio';
import AchievementsSection, { SkeletonAchievementsSection } from '@/components/profile/achievements';
import SettingsSection from '@/components/profile/settings';
import { AlertTriangle, Star } from 'lucide-react';
import Link from 'next/link';
import { profileService, FullProfileData } from '@/lib/services/profile.service'; // Import the service and type

export default function ProfilePage() {
    const { session } = useAuth();
    const params = useParams<{ id: string }>(); // Expect 'username' from the URL
    console.log("params.id", params)
    const router = useRouter();

    // State for managing the fetched profile data
    const [profileData, setProfileData] = useState<FullProfileData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true); // Start in loading state
    const [profileNotFound, setProfileNotFound] = useState<boolean>(false);
    const [isOwner, setIsOwner] = useState<boolean>(false);
    const [isGuestMode, setIsGuestMode] = useState<boolean>(false);

    useEffect(() => {
        async function fetchProfile() {
            console.log("params.id", params.id)

            if (!params.id || typeof params.id !== 'string') {
                setProfileNotFound(true);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setProfileNotFound(false);

            try {
                const data = await profileService.getProfileByUsername(params.id);
                console.log("params.id", params.id)
                console.log(data);
                if (!data.profile) {
                    setProfileNotFound(true);
                } else {
                    setProfileData(data);
                    // Determine if the logged-in user is the owner of the profile
                    setIsOwner(session?.user?.id === data.profile.id);
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error);
                setProfileNotFound(true); // Treat fetch errors as a "not found" case for the UI
            } finally {
                setIsLoading(false);
            }
        }

        fetchProfile();
    }, [params.id, session]); // Rerun when username or session changes

    // --- Loading State ---
    if (isLoading) {
        return (
            <main className="container py-8 px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid gap-8">
                    <SkeletonProfileHeader />
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="md:col-span-2"><SkeletonPortfolioSection /></div>
                        <div className="space-y-8"><SkeletonAchievementsSection /></div>
                    </div>
                </div>
            </main>
        );
    }

    // --- Profile Not Found State ---
    if (profileNotFound) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background p-4">
                <div className="text-center">
                    <AlertTriangle className="mx-auto h-12 w-12 text-destructive mb-4" />
                    <h1 className="text-3xl font-bold text-foreground mb-2">Profile Not Found</h1>
                    <p className="text-muted-foreground mb-8">The profile you are looking for does not exist.</p>
                    <div className="flex justify-center space-x-4">
                        <Button onClick={() => router.push('/')}>Back to Home</Button>
                        <Button variant="outline" onClick={() => router.push('/developers')}>Explore Developers</Button>
                    </div>
                </div>
            </div>
        );
    }

    // --- Profile Loaded State ---
    if (!profileData || !profileData.profile) {
        // This case should ideally be covered by the not found state, but it's good practice
        // to have a fallback in case the state is inconsistent.
        return null;
    }

    const { profile, about, projects } = profileData;

    // Determine if the profile completion alert should be shown
    const showProfileCompletionAlert = isOwner && !profile.is_profile_complete;

    return (
        <>
            {showProfileCompletionAlert && (
                <div className="bg-yellow-500/10 border-b border-yellow-500/20 text-foreground p-4">
                    <div className="container flex items-center justify-between mx-auto">
                        <div className="flex items-center space-x-3">
                            <Star className="h-5 w-5 text-yellow-500" />
                            <p className="text-sm font-medium">
                                Your profile is incomplete. Finish setup to get discovered!
                            </p>
                        </div>
                        <Link href={`/${profile.username}/complete`}>
                            <Button variant="secondary" size="sm">Complete Profile</Button>
                        </Link>
                    </div>
                </div>
            )}

            {isOwner && (
                <div className="fixed bottom-4 right-4 z-50">
                    <Button onClick={() => setIsGuestMode(!isGuestMode)}>
                        {isGuestMode ? 'Exit Guest Mode' : 'View as Guest'}
                    </Button>
                </div>
            )}

            <main className="container py-8 px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid gap-8">
                    <ProfileHeader user={profile} isOwner={isGuestMode ? false : isOwner} about={about} />
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="md:col-span-2">
                            {/* Pass projects data to the PortfolioSection */}
                            <PortfolioSection user={profile} about={about} projects={projects} isOwner={isGuestMode ? false : isOwner} />
                        </div>
                        <div className="space-y-8">
                            <AchievementsSection user={profile} />
                            {isOwner && !isGuestMode && <SettingsSection user={profile} />}
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}