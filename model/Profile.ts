export enum UserRole {
    ADMIN = 'admin',
    DEVELOPER = 'developer'
}

export enum DeveloperStatus {
    OPEN_TO_WORK = 'open_to_work',
    HIRING = 'hiring',
    NOT_LOOKING = 'not_looking'
}

export interface ProfileModel {
    id: string; // uuid
    name?: string; // text
    bio?: string; // text
    github_url?: string; // text
    linkedin_url?: string; // text
    contact_visible?: boolean; // boolean
    profile_picture?: string; // text
    created_at: string; // timestamp with time zone
    updated_at: string; // timestamp with time zone
    username?: string; // text
    telegram_url?: string; // text
    email?: string; // text
    is_verify_email?: boolean; // boolean
    role: UserRole; // text
    status?: DeveloperStatus; // text
    skill?: string[]; // text[]
    website_url?: string; // text
    location?: string; // text
    badges?: string[]; // text[]
    is_profile_complete?: boolean; // boolean
}