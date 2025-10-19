"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useAuth } from "@/hooks/AuthProvider"

export default function AuthCallback() {
    const router = useRouter()
    const { session, isLoading } = useAuth()
    const [error, setError] = useState("")
    // console.log("AuthCallback user:", user)
    // useEffect(() => {
    //     const handleProfileInsertion = async () => {
    //         try {
    //             if (authState.session) {
    //                 const response = await axios.post('/api/auth/callback', authState.session);

    //                 if (response.status !== 200) {
    //                     setError(response.data.error || "Profile creation failed");
    //                     return;
    //                 }

    //                 // Refresh page after successful profile insertion
    //                 router.push("/");
    //             }
    //         } catch (error) {
    //             console.error("Error:", error);
    //             setError("An unexpected error occurred");
    //         }
    //     }

    //     handleProfileInsertion();
    // }, [router, authState.session])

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
