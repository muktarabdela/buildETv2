export interface FeaturedProjectsHistoryModel {
    id: string; // uuid
    project_id: string; // uuid
    featured_at: string; // timestamp with time zone
    unfeatured_at?: string; // timestamp with time zone
}