// components/profile-setup/ReviewStep.tsx

import React from 'react';
import { Button } from '@/components/ui/button';
import { Globe, Star, User } from 'lucide-react';
import { ProfileFormData } from '@/app/[id]/complete/page';

interface ReviewStepProps {
    data: ProfileFormData;
    goToStep: (stepIndex: number) => void;
}

const ReviewItem = ({ label, value }: { label: string; value: string | undefined }) => (
    <div>
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{value || "Not provided"}</span>
    </div>
);

export const ReviewStep = ({ data, goToStep }: ReviewStepProps) => {
    return (
        <div className="space-y-6">
            {/* --- Profile Section --- */}
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2"><User className="w-5 h-5" /> Basic Info</h3>
                    <Button size="sm" variant="ghost" onClick={() => goToStep(0)}>Edit</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ReviewItem label="Title" value={data.title} />
                    <ReviewItem label="Location" value={data.location} />
                    <ReviewItem label="Bio" value={data.bio} />
                </div>
            </div>

            {/* --- Skills & Experience Section --- */}
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2"><Star className="w-5 h-5" /> Skills & Expertise</h3>
                    <Button size="sm" variant="ghost" onClick={() => goToStep(1)}>Edit</Button>
                </div>
                <div>
                    <span className="block text-xs text-muted-foreground">Experience Level</span>
                    <span className="font-medium text-foreground">{data.Experience_level || "Not set"}</span>
                </div>
                <div className="mt-2">
                    <span className="block text-xs text-muted-foreground">Skills</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                        {data.skill.length > 0 ? data.skill.map((s, idx) => (
                            <span key={idx} className="bg-primary/10 text-primary px-2 py-0.5 rounded-md text-xs font-medium">{s}</span>
                        )) : <span className="text-sm text-muted-foreground">No skills added.</span>}
                    </div>
                </div>
            </div>

            {/* --- Social Links Section --- */}
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2"><Globe className="w-5 h-5" /> Social Links</h3>
                    <Button size="sm" variant="ghost" onClick={() => goToStep(2)}>Edit</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ReviewItem label="GitHub" value={data.github_url} />
                    <ReviewItem label="LinkedIn" value={data.linkedin_url} />
                    <ReviewItem label="Website" value={data.website_url} />
                    <ReviewItem label="Telegram" value={data.telegram_url} />
                </div>
            </div>
        </div>
    );
};