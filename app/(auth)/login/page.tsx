// app/login/page.tsx

"use client";
import Link from "next/link";
import type React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { supabase } from "@/lib/supabase"; // Commented out
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // --- All backend logic is commented out ---
    /*
    useEffect(() => {
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === "SIGNED_IN" && session) {
                router.push("/");
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [router]);

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: password.trim(),
            });

            if (error) throw error;
            if (data.user && data.user.confirmed_at === null) {
                throw new Error("Please verify your email before logging in");
            }
        } catch (error: any) {
            setError(error.message || "An error occurred during login");
        } finally {
            setLoading(false);
        }
    };
    
    const handleGitHubLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "github",
            options: { redirectTo: `${window.location.origin}/auth/callback` },
        });
    };

    const handleGoogleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${window.location.origin}/auth/callback` },
        });
    };
    */

    // Dummy handler for UI development
    const handleEmailLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setTimeout(() => {
            if (email !== "test@example.com") {
                setError("Invalid email or password");
            } else {
                router.push("/");
            }
            setLoading(false);
        }, 1000);
    };

    const handleGitHubLogin = async () => {
        try {
            setLoading(true)
            setError("")

            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: "github",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            // console.log("GitHub login response:", data)

            if (error) {
                console.error("GitHub login error:", error)
                throw error
            }
        } catch (error: any) {
            console.error("GitHub login error:", error)
            setError(error.message || "An error occurred during GitHub login")
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        try {
            // setIsLoading(true)
            setError("")

            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })

            if (error) {
                console.error("Google login error:", error)
                throw error
            }
        } catch (error: any) {
            console.error("Google login error:", error)
            setError(error.message || "An error occurred during Google login")
        } finally {
            // setIsLoading(false)
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background">
            <Card className="w-full max-w-md bg-card border-border shadow-lg">
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-2xl font-bold text-card-foreground">Welcome Back</CardTitle>
                    <p className="text-sm text-muted-foreground">Sign in to continue to your account</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    {error && (
                        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md text-sm text-destructive">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleEmailLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-medium text-muted-foreground mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent pr-10"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                        <Button
                            type="submit"
                            className="w-full font-medium transition-all"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full font-medium transition-all cursor-pointer"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                        >
                            <Image
                                src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
                                alt="Google logo"
                                width={20}
                                height={20}
                                className="mr-2"
                            />
                            <span>Continue with Google</span>
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className="w-full font-medium transition-all cursor-pointer"
                            onClick={handleGitHubLogin}
                            disabled={loading}
                        >
                            <svg className="mr-2" width="20" height="20" viewBox="0 0 1024 1024" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M512 0C229.25 0 0 229.25 0 512c0 223.5 145.5 413.5 347.5 480.5c25.5 4.5 34.5-11 34.5-24.5c0-12-0.5-52.5-0.5-95.5c-141.5 30.5-171.5-60.5-171.5-60.5c-23-58.5-56-74-56-74c-45-31 3.5-30.5 3.5-30.5c50.5 3.5 77 51.5 77 51.5c44.5 76.5 117 54.5 145.5 41.5c4.5-32.5 17.5-54.5 32-67c-111-12.5-227.5-55.5-227.5-248.5c0-55 19.5-99.5 51.5-134.5c-5-12.5-22.5-63.5 5-132.5c0 0 42-13.5 138.5 51.5c40-11 82.5-16.5 125-16.5c42.5 0 85 5.5 125 16.5c96.5-65 138.5-51.5 138.5-51.5c27.5 69 10 120 5 132.5c32 35 51.5 79.5 51.5 134.5c0 193.5-116.5 236-228 248.5c18 15.5 34.5 46.5 34.5 93.5c0 67.5-0.5 122-0.5 138.5c0 13.5 9 29.5 35 24.5C878.5 925.5 1024 735.5 1024 512C1024 229.25 794.75 0 512 0Z" />
                            </svg>
                            <span>Continue with GitHub</span>
                        </Button>
                    </div>

                    <div className="mt-4 text-center">
                        <p className="text-sm text-muted-foreground">
                            Don't have an account?{" "}
                            <Link href="/register" className="text-primary hover:underline font-medium">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}