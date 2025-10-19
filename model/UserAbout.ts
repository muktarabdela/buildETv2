export enum WorkMode {
    REMOTE = 'remote',
    ON_SITE = 'on_site',
    HYBRID = 'hybrid'
}

export enum WorkType {
    FREELANCER = 'freelancer',
    FULL_TIME = 'full_time',
    PART_TIME = 'part_time',
    CONTRACT = 'contract'
}

export interface UserAboutModel {
    profile_id: string; // uuid
    about_me?: string; // text
    experience_summary?: string; // text
    Experience_level?: string; // text
    education_summary?: string; // text
    interests?: string[]; // text[]
    created_at: string; // timestamp with time zone
    updated_at: string; // timestamp with time zone
    title?: string; // text
    position_type?: WorkType; // text
}