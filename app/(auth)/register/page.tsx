// app/register/page.tsx

'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
// import axios from 'axios'; // Commented out
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import VerificationModal from '@/components/VerificationModal'; // Commented out
import Image from "next/image";
// import { supabase } from '@/lib/supabase'; // Commented out
import { Eye, EyeOff, Github } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function RegisterPage() {
    const router = useRouter();
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [isModalOpen, setModalOpen] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // --- All backend logic is commented out ---
    /*
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        // ... (rest of the submission logic)
        
        try {
            const response = await axios.post('/api/auth/register', data);
            if (response.data) {
                setModalOpen(true);
            } else {
                throw new Error('Failed to register');
            }
        } catch (err: unknown) {
            // ... (error handling)
        } finally {
            setLoading(false);
        }
    }
    */


    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            setError('');
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) throw error;
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('An error occurred during Google login');
            }
        } finally {
            setLoading(false);
        }
    }

    const handleGitHubLogin = async () => {
        try {
            setLoading(true);
            setError('');
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "github",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) throw error;
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('An error occurred during GitHub login');
            }
        } finally {
            setLoading(false);
        }
    }

    // Dummy handlers for UI development
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setTimeout(() => {
            const formData = new FormData(e.currentTarget);
            const password = formData.get('password');
            const confirmPassword = formData.get('confirmPassword');
            if (password !== confirmPassword) {
                setError("Passwords do not match");
            } else {
                // setModalOpen(true); // Uncomment if you have the modal component
                console.log("Registration submitted");
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background">
            <Card className="w-full max-w-md bg-card border-border shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-card-foreground">Create an Account</CardTitle>
                    <p className="text-sm text-muted-foreground">Sign up to get started</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    {error && (
                        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md text-sm text-destructive">
                            {error}
                        </div>
                    )}

                    {/* <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-1">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-muted-foreground mb-1">Username</label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
                                placeholder="@johndoe"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="block text-sm font-medium text-muted-foreground mb-1">Password</label>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent pr-10"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute top-7 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                            >
                                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                            </button>
                        </div>
                        <div className="relative">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-muted-foreground mb-1">Confirm Password</label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                className="w-full px-3 py-2 bg-input border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent pr-10"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute top-7 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                            >
                                {showConfirmPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                            </button>
                        </div>
                        <Button type="submit" className="w-full font-medium transition-all" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </form> */}

                    {/* <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
                        </div>
                    </div> */}

                    <div className="space-y-4">
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full font-medium transition-all cursor-pointer"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                        >
                            <div className="relative w-5 h-5 mr-2">
                                <Image
                                    src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
                                    alt="Google logo"
                                    width={20}
                                    height={20}
                                    className="object-contain"
                                />
                            </div>
                            <span>Continue with Google</span>
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className="w-full font-medium transition-all cursor-pointer"
                            onClick={handleGitHubLogin}
                            disabled={loading}
                        >
                            <Github className="mr-2 h-5 w-5" />
                            <span>Continue with GitHub</span>
                        </Button>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link href="/login" className="text-primary hover:underline font-medium">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
            {/* <VerificationModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} /> */}
        </div>
    );
} 