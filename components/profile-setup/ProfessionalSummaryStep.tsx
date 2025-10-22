// components/profile-setup/ProfessionalSummaryStep.tsx

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { StepProps } from './types';

export const ProfessionalSummaryStep = ({ data, updateData, errors }: StepProps) => {
    const [interestInput, setInterestInput] = useState("");

    const handleInterestKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && interestInput.trim()) {
            e.preventDefault();
            if (!data.interests.includes(interestInput.trim())) {
                updateData({ interests: [...data.interests, interestInput.trim()] });
            }
            setInterestInput("");
        }
    };

    const removeInterest = (index: number) => {
        updateData({ interests: data.interests.filter((_, i) => i !== index) });
    };

    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="about_me" className={errors.about_me ? "text-destructive" : ""}>About Me *</Label>
                <Textarea id="about_me" name="about_me" value={data.about_me} onChange={(e) => updateData({ about_me: e.target.value })} placeholder="Share your background, passions, and what drives you professionally." rows={4} className={errors.about_me ? "border-destructive" : ""} />
                {errors.about_me && <p className="text-sm text-destructive">{errors.about_me}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="experience_summary" className={errors.experience_summary ? "text-destructive" : ""}>Experience Summary *</Label>
                <Textarea id="experience_summary" name="experience_summary" value={data.experience_summary} onChange={(e) => updateData({ experience_summary: e.target.value })} placeholder="Highlight key roles, achievements, and career progression." rows={4} className={errors.experience_summary ? "border-destructive" : ""} />
                {errors.experience_summary && <p className="text-sm text-destructive">{errors.experience_summary}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="education_summary" className={errors.education_summary ? "text-destructive" : ""}>Education Summary *</Label>
                <Textarea id="education_summary" name="education_summary" value={data.education_summary} onChange={(e) => updateData({ education_summary: e.target.value })} placeholder="Include degrees, certifications, and relevant coursework." rows={3} className={errors.education_summary ? "border-destructive" : ""} />
                {errors.education_summary && <p className="text-sm text-destructive">{errors.education_summary}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="interests" className={errors.interests ? "text-destructive" : ""}>Professional Interests *</Label>
                <Input id="interests" value={interestInput} onChange={(e) => setInterestInput(e.target.value)} onKeyDown={handleInterestKeyDown} placeholder="Add an interest and press Enter (e.g., AI, Web3)" className={errors.interests ? "border-destructive" : ""} />
                {errors.interests && <p className="text-sm text-destructive">{errors.interests}</p>}
                {data.interests.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                        {data.interests.map((interest, index) => (
                            <div key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                {interest}
                                <button type="button" onClick={() => removeInterest(index)} className="font-bold cursor-pointer">×</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};