// components/profile-setup/SocialLinksStep.tsx

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Github, Globe, Linkedin, Send } from 'lucide-react';
import { StepProps } from './types';
import { cn } from '@/lib/utils';

export const SocialLinksStep = ({ data, updateData, errors }: StepProps) => {
    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="github_url" className={errors.github_url ? "text-destructive" : ""}>GitHub URL *</Label>
                <div className="relative flex items-center">
                    <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="github_url"
                        name="github_url"
                        value={data.github_url}
                        onChange={(e) => updateData({ github_url: e.target.value })}
                        placeholder="https://github.com/username"
                        className={cn("pl-10", errors.github_url ? "border-destructive" : "")}
                    />
                </div>
                {errors.github_url && <p className="text-sm text-destructive">{errors.github_url}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="linkedin_url" className={errors.linkedin_url ? "text-destructive" : ""}>LinkedIn URL *</Label>
                <div className="relative flex items-center">
                    <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="linkedin_url"
                        name="linkedin_url"
                        value={data.linkedin_url}
                        onChange={(e) => updateData({ linkedin_url: e.target.value })}
                        placeholder="https://linkedin.com/in/username"
                        className={cn("pl-10", errors.linkedin_url ? "border-destructive" : "")}
                    />
                </div>
                {errors.linkedin_url && <p className="text-sm text-destructive">{errors.linkedin_url}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="website_url" className={errors.website_url ? "text-destructive" : ""}>Personal Website URL *</Label>
                <div className="relative flex items-center">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="website_url"
                        name="website_url"
                        value={data.website_url}
                        onChange={(e) => updateData({ website_url: e.target.value })}
                        placeholder="https://yourwebsite.com"
                        className={cn("pl-10", errors.website_url ? "border-destructive" : "")}
                    />
                </div>
                {errors.website_url && <p className="text-sm text-destructive">{errors.website_url}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="telegram_url" className={errors.telegram_url ? "text-destructive" : ""}>Telegram Username *</Label>
                <div className="relative flex items-center">
                    <Send className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="telegram_url"
                        name="telegram_url"
                        value={data.telegram_url}
                        onChange={(e) => updateData({ telegram_url: e.target.value })}
                        placeholder="@username"
                        className={cn("pl-10", errors.telegram_url ? "border-destructive" : "")}
                    />
                </div>
                {errors.telegram_url && <p className="text-sm text-destructive">{errors.telegram_url}</p>}
            </div>
        </>
    );
};