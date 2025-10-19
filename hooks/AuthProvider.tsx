// hooks/AuthProvider.tsx
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { ProfileModel } from "@/model/Profile";

// 1. Define the shape of our state and context
interface AuthState {
    session: Session | null;
    profile: ProfileModel | null;
    isLoading: boolean;
}

interface AuthContextType extends AuthState {
    signOut: () => Promise<void>;
}

// 2. Create the context with a sensible default
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to fetch user profile
const fetchUserProfile = async (user: User): Promise<ProfileModel | null> => {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
        if (error) {
            // This is not a critical error if the profile is just being created.
            console.warn("Could not fetch user profile:", error.message);
            return null;
        }
        return data;
    } catch (err) {
        console.error("Exception while fetching profile:", err);
        return null;
    }
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({
        session: null,
        profile: null,
        isLoading: true,
    });

    useEffect(() => {
        // The onAuthStateChange listener is the single source of truth.
        // It fires immediately with the current session, so we don't need a separate getSession() call.
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (session) {
                    // User is signed in. Fetch their profile.
                    const profile = await fetchUserProfile(session.user);
                    setAuthState({ session, profile, isLoading: false });
                } else {
                    // User is signed out.
                    setAuthState({ session: null, profile: null, isLoading: false });
                }
            }
        );

        // Cleanup the subscription when the component unmounts
        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const signOut = async () => {
        await supabase.auth.signOut();
        // The onAuthStateChange listener will handle the state update automatically.
    };

    const value: AuthContextType = {
        ...authState,
        signOut,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. Create a custom hook for easy access to the context
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};