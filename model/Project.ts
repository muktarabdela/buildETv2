export interface ProjectModel {
    id: string; // uuid
    title: string; // text
    description: string; // text
    category: string; // text
    post_content: string; // text
    images?: string[]; // text[]
    logo_url?: string; // text
    youtube_video_url?: string; // text
    tech_stack?: string[]; // text[]
    github_url?: string; // text
    live_url?: string; // text
    developer_id: string; // uuid
    upvotes_count?: number; // integer
    comments_count?: number; // integer
    is_open_source?: boolean; // boolean
    created_at: string; // timestamp with time zone
    updated_at: string; // timestamp with time zone
}