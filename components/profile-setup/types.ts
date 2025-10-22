import { ProfileFormData } from "@/app/[id]/complete/page";

export interface StepProps {
    data: ProfileFormData;
    updateData: (updates: Partial<ProfileFormData>) => void;
    errors: Record<string, string>;
}