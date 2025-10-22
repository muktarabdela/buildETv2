// components/ProfileCompletionGuard.tsx
"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/AuthProvider";
import { usePathname, useRouter } from "next/navigation";
import WelcomeDialog from "./WelcomeDialog";

export function ProfileCompletionGuard({ children }: { children: React.ReactNode }) {
    const { session, profile, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isDialogVisible, setIsDialogVisible] = useState(true);

    // The page where the user completes their profile
    const completionPath = `/${profile?.username}/complete`;

    // 1. Show a loader while the initial session and profile are being fetched.
    // if (isLoading) {
    //     return <FullPageLoader />;
    // }

    // 2. If the user is logged in but their profile is incomplete...
    if (session && (!profile || !profile.is_profile_complete)) {
        // and they are not already on the completion page...
        if (pathname !== completionPath && pathname !== '/auth/callback' && isDialogVisible) {
            // You can either redirect them or show a modal. A modal is less disruptive.
            // For a strict requirement, a redirect is better:
            // router.replace(completionPath);
            // return <FullPageLoader />;

            // Using your existing WelcomeDialog as a modal overlay:
            return (
                <>
                    {children}
                    <WelcomeDialog
                        user={session.user}
                        // MODIFICATION: Set visibility to false when closed
                        onClose={() => setIsDialogVisible(false)}
                        onCompleteRedirect={() => router.push(completionPath)}
                    />
                </>
            );
        }
    }

    // 3. Otherwise, the user is either logged out, or logged in with a complete profile.
    // In either case, show the requested page.
    return <>{children}</>;
}

// You can create a simple loader component like this:
// components/FullPageLoader.tsx
const FullPageLoader = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
);