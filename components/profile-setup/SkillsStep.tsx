import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StepProps } from './types';

export const SkillsStep = ({ data, updateData, errors }: StepProps) => {
    const [skillInput, setSkillInput] = useState("");

    const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && skillInput.trim()) {
            e.preventDefault();
            if (!data.skill.includes(skillInput.trim())) {
                updateData({ skill: [...data.skill, skillInput.trim()] });
            }
            setSkillInput("");
        }
    };

    const removeSkill = (index: number) => {
        updateData({ skill: data.skill.filter((_, i) => i !== index) });
    };

    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="skill" className={errors.skill ? "text-destructive" : ""}>Skills *</Label>
                <Input id="skill" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={handleSkillKeyDown} placeholder="Add a skill and press Enter" className={errors.skill ? "border-destructive" : ""} />
                {errors.skill && <p className="text-sm text-destructive">{errors.skill}</p>}
                {data.skill.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                        {data.skill.map((s, index) => (
                            <div key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                {s}
                                <button type="button" onClick={() => removeSkill(index)} className="font-bold cursor-pointer">×</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="Experience_level" className={errors.Experience_level ? "text-destructive" : ""}>Experience Level *</Label>
                <Select value={data.Experience_level} onValueChange={(value) => updateData({ Experience_level: value })}>
                    <SelectTrigger className={errors.Experience_level ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Junior">Junior</SelectItem>
                        <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                        <SelectItem value="Senior">Senior</SelectItem>
                    </SelectContent>
                </Select>
                {errors.Experience_level && <p className="text-sm text-destructive">{errors.Experience_level}</p>}
            </div>
        </>
    );
};