// app/complete-profile/page.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Check, ChevronRight, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/AuthProvider';
import { BasicInfoStep } from '@/components/profile-setup/BasicInfoStep';
import { SkillsStep } from '@/components/profile-setup/SkillsStep';
import { SocialLinksStep } from '@/components/profile-setup/SocialLinksStep';
import { ProfessionalSummaryStep } from '@/components/profile-setup/ProfessionalSummaryStep';
import { ReviewStep } from '@/components/profile-setup/ReviewStep';
import { FullProfileUpdate, profileService } from '@/lib/services/profile.service';

// Define types in a shared location or at the top level
export interface ProfileFormData {
    bio: string; title: string; location: string; github_url: string;
    linkedin_url: string; website_url: string; telegram_url: string;
    skill: string[]; about_me: string; experience_summary: string;
    Experience_level: string; education_summary: string; interests: string[];
}
const steps = [
    { id: "basic-info", label: "Basic Info" },
    { id: "skills-expertise", label: "Skills & Expertise" },
    { id: "social-links", label: "Social Links" },
    { id: "professional-summary", label: "Professional Summary" },
    { id: "review", label: "Review & Submit" },
];

export default function CompleteProfilePage() {
    const { profile, session } = useAuth();
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    const [submitting, setSubmitting] = useState(false)

    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [profileData, setProfileData] = useState<any>({
        bio: '',
        title: '',
        location: '',
        github_url: '',
        linkedin_url: '',
        website_url: '',
        telegram_url: '',
        skill: [],
        about_me: '',
        experience_summary: '',
        Experience_level: '',
        education_summary: '',
        interests: [],
    });

    const [showSuccessDialog, setShowSuccessDialog] = useState(false)


    const username = session?.user?.user_metadata?.user_name
    useEffect(() => {
        async function fetchUserData() {
            if (!session) return
            if (!username) return
            try {
                const response = await profileService.getProfileByUsername(username)
                // const profileData = response.data.profile;
                // const aboutData = response.data.about;
                const data = { ...profileData, };
                if (data) {
                    setProfileData((prev: any) => ({
                        ...prev,
                        bio: data.bio || '',
                        title: data.title || '',
                        location: data.location || '',
                        github_url: data.github_url || '',
                        linkedin_url: data.linkedin_url || '',
                        website_url: data.website_url || '',
                        telegram_url: data.telegram_url || '',
                        skill: data.skill || [],
                        about_me: data.about_me || '',
                        experience_summary: data.experience_summary || '',
                        Experience_level: data.Experience_level || '',
                        education_summary: data.education_summary || '',
                        interests: data.interests || [],
                        profilePictureUrl: data.avatar_url || null
                    }))
                }
            }
            catch (error) {
                console.error('Error fetching profile data:', error);
                return;
            }
        }

        fetchUserData()
    }, [username])

    useEffect(() => {
        // Update progress based on current step
        setProgress(((currentStep + 1) / steps.length) * 100)
    }, [currentStep, steps.length])


    // Define a schema for the links
    const linksSchema = z.object({
        github_url: z.string()
            .url("Please enter a valid GitHub URL")
            .refine(url => url.includes('github.com'), { message: "Must be a GitHub URL" }),
        linkedin_url: z.string()
            .url("Please enter a valid LinkedIn URL")
            .refine(url => url.includes('linkedin.com'), { message: "Must be a LinkedIn URL" }),
        website_url: z.string()
            .url("Please enter a valid website URL")
            .refine(url => {
                try {
                    const parsed = new URL(url);
                    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
                } catch {
                    return false;
                }
            }, { message: "Must be a valid website URL" }),
        telegram_url: z.string()
            .regex(/^@[a-zA-Z0-9_]{5,32}$/, { message: "Must be a valid Telegram username (e.g., @username)" }),
    });


    const validateStep = () => {
        const errors: Record<string, string> = {};

        if (currentStep === 0) {
            // Step 0: Basic Information
            if (!profileData.bio.trim()) errors.bio = "Bio is required";
            if (!profileData.title.trim()) errors.title = "title is required";
            if (!profileData.location.trim()) errors.location = "Location is required";
        }

        if (currentStep === 1) {
            // Step 1: Skills & Expertise
            if (!profileData.skill.length) errors.skill = "At least one skill is required";
            if (!profileData.Experience_level.trim()) errors.Experience_level = "Experience Level is required";
        }

        if (currentStep === 2) {
            // Step 2: Social & Contact Links
            try {
                linksSchema.parse({
                    github_url: profileData.github_url,
                    linkedin_url: profileData.linkedin_url,
                    website_url: profileData.website_url,
                    telegram_url: profileData.telegram_url,
                });
            } catch (error) {
                if (error instanceof z.ZodError) {
                    // FIX: Changed error.errors to error.issues
                    error.issues.forEach((err) => {
                        if (err.path[0]) {
                            errors[err.path[0]] = err.message;
                        }
                    });
                }
            }
        }

        if (currentStep === 3) {
            // Step 3: Professional Summary
            if (!profileData.about_me.trim()) errors.about_me = "About me is required";
            if (!profileData.experience_summary.trim()) errors.experience_summary = "Experience summary is required";
            if (!profileData.education_summary.trim()) errors.education_summary = "Education summary is required";
            if (!profileData.interests.length) errors.interests = "At least one interest is required";
        }

        if (currentStep === 4) {
            // Step 4: Review (No validation needed, just a review step)
            // No validation for this step since it's just a review
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };
    const nextStep = () => {
        if (validateStep()) {
            if (currentStep < steps.length - 1) {
                setCurrentStep(currentStep + 1)
            }
        }
    }

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1)
        }
    }

    const handleSubmit = async () => {
        if (!validateStep() || !session?.user?.id) {
            toast.error("Cannot submit profile. Please check your data or log in again.");
            return;
        }
        setSubmitting(true);

        try {
            // The data object now contains fields for both tables
            const updateData: FullProfileUpdate = {
                // Fields for 'profiles' table
                bio: profileData.bio,
                location: profileData.location,
                github_url: profileData.github_url || null,
                linkedin_url: profileData.linkedin_url || null,
                website_url: profileData.website_url || null,
                telegram_url: profileData.telegram_url || null,
                skill: profileData.skill,

                // Fields for 'user_about' table
                title: profileData.title,
                about_me: profileData.about_me,
                experience_summary: profileData.experience_summary,
                Experience_level: profileData.Experience_level,
                education_summary: profileData.education_summary,
                interests: profileData.interests,
            };

            // Call the updated service function
            console.log("updateData", updateData)
            const response = await profileService.updateProfile(session.user.id, updateData);
            console.log("response", response)
            toast.success("Your profile has been updated successfully!");
            setShowSuccessDialog(true);

        } catch (err) {
            console.error("Error:", err);
            toast.error("Failed to save profile data. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };
    const updateData = (updates: Partial<ProfileFormData>) => {
        setProfileData(prev => ({ ...prev, ...updates }));
        // Clear relevant validation errors when data changes
        if (Object.keys(updates).some(key => validationErrors[key])) {
            const newErrors = { ...validationErrors };
            Object.keys(updates).forEach(key => delete newErrors[key]);
            setValidationErrors(newErrors);
        }
    };
    return (
        <>
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4 text-foreground">Complete Your Profile</h1>
                <p className="text-muted-foreground">Finish setting up your profile to get the most out of the platform.</p>
            </div>

            <div className="mb-8">
                {/* The Progress component from ShadCN will automatically use your primary color */}
                <Progress value={progress} className="h-2" />
                <div className="flex justify-between mt-2">
                    {steps?.map((step, index) => (
                        <div key={step.id} className={cn("text-sm flex flex-col items-center", index <= currentStep ? "text-primary" : "text-muted-foreground")}>
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center mb-1 font-bold",
                                index < currentStep ? "bg-primary text-primary-foreground" :
                                    index === currentStep ? "border-2 border-primary" :
                                        "border-2 border-border text-muted-foreground"
                            )}>
                                {index < currentStep ? <Check className="h-5 w-5" /> : index + 1}
                            </div>
                            <span className="hidden sm:block">{step.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Card className="bg-card border-border">
                <CardHeader>
                    <CardTitle className="text-card-foreground">{steps[currentStep].label}</CardTitle>
                    <CardDescription>
                        {currentStep === 0 && "Enter your basic personal information"}
                        {currentStep === 1 && "Add your skills and areas of expertise"}
                        {currentStep === 2 && "Add your social media and contact links"}
                        {currentStep === 3 && "Provide your professional background and experience"}
                        {currentStep === 4 && "Review your profile information before submission"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {/* --- THIS IS THE KEY CHANGE --- */}
                    {/* Conditionally render the active step component */}
                    <div className="space-y-6">
                        {currentStep === 0 && <BasicInfoStep data={profileData} updateData={updateData} errors={validationErrors} />}
                        {currentStep === 1 && <SkillsStep data={profileData} updateData={updateData} errors={validationErrors} />}
                        {currentStep === 2 && <SocialLinksStep data={profileData} updateData={updateData} errors={validationErrors} />}
                        {currentStep === 3 && <ProfessionalSummaryStep data={profileData} updateData={updateData} errors={validationErrors} />}
                        {currentStep === 4 && <ReviewStep data={profileData} goToStep={setCurrentStep} />}
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between border-t border-border pt-6">
                    <Button variant="outline" className='cursor-pointer' onClick={currentStep === 0 ? () => router.push("/") : prevStep} disabled={submitting}>
                        {currentStep === 0 ? "Cancel" : "Back"}
                    </Button>

                    {currentStep < steps.length - 1 ? (
                        <Button onClick={nextStep} className='cursor-pointer'>
                            Next <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} disabled={submitting}>
                            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Profile"}
                        </Button>
                    )}
                </CardFooter>
            </Card>

            {/* Success Dialog */}
            {showSuccessDialog && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-md bg-card border-border">
                        <CardHeader>
                            <CardTitle className="text-center text-card-foreground">🎉 Profile Complete!</CardTitle>
                            <CardDescription className="text-center text-muted-foreground">
                                Your profile is all set up. Welcome aboard!
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-4">
                            <Button onClick={() => router.push("/")} >
                                Explore Projects
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    );
}