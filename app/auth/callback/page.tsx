"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useAuth } from "@/hooks/AuthProvider"
import { profileService } from "@/lib/services/profile.service"

export default function AuthCallback() {
    const router = useRouter()
    const { session, isLoading } = useAuth()
    const [error, setError] = useState("")
    // console.log("AuthCallback user:", user)
    useEffect(() => {
        const handleProfileInsertion = async () => {
            try {
                if (session) {
                    const response = await profileService.upsertOnLogin(session.user)
                    console.log("response", response)
                    if (response) {
                        setError(response || "Profile creation failed");
                        return;
                    }

                    // Refresh page after successful profile insertion
                    router.push("/");
                }
            } catch (error) {
                console.error("Error:", error);
                setError("An unexpected error occurred");
            }
        }

        handleProfileInsertion();
    }, [router, session])

    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading...</p>
            </div>
        </div>
    )
}
