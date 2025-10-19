export interface FeaturedProjectModel {
    id: string; // uuid
    project_id: string; // uuid
    featured_at?: string; // timestamp with time zone
    expires_at?: string; // timestamp with time zone
}