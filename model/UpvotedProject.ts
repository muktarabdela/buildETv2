export interface UpvotedProject {
    user_id: string; // uuid
    project_id: string; // uuid
    upvoted_at?: string; // timestamp with time zone
}