export interface SavedProjectModel {
    user_id: string; // uuid
    project_id: string; // uuid
    saved_at?: string; // timestamp with time zone
}