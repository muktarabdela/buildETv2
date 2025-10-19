export interface ProjectPostModel {
    id: string; // uuid
    project_id: string; // uuid
    title: string; // text
    content: string; // text
    author_id: string; // uuid
    is_published?: boolean; // boolean
    created_at: string; // timestamp with time zone
    updated_at: string; // timestamp with time zone
}