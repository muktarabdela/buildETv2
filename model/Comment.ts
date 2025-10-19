export interface CommentModel {
    id: number; // integer
    project_id: string; // uuid
    user_id: string; // uuid
    content: string; // text
    created_at?: string; // timestamp with time zone
}