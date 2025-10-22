import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { StepProps } from './types';

export const BasicInfoStep = ({ data, updateData, errors }: StepProps) => {
    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="title" className={errors.title ? "text-destructive" : ""}>Title/Role *</Label>
                <Input id="title" name="title" value={data.title} onChange={(e) => updateData({ title: e.target.value })} placeholder="e.g., Frontend Web Developer" className={errors.title ? "border-destructive" : ""} />
                {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="bio" className={errors.bio ? "text-destructive" : ""}>Bio *</Label>
                <Textarea id="bio" name="bio" value={data.bio} onChange={(e) => updateData({ bio: e.target.value })} placeholder="A short bio describing who you are." rows={3} className={errors.bio ? "border-destructive" : ""} />
                {errors.bio && <p className="text-sm text-destructive">{errors.bio}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="location" className={errors.location ? "text-destructive" : ""}>Location *</Label>
                <Input id="location" name="location" value={data.location} onChange={(e) => updateData({ location: e.target.value })} placeholder="e.g., Addis Ababa, Ethiopia" className={errors.location ? "border-destructive" : ""} />
                {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
            </div>
        </>
    );
};