export interface CommentVoteModel {
    id: string; // uuid
    user_id?: string; // uuid
    comment_id?: string; // uuid
    vote_type?: 'upvote' | 'downvote'; // text
    created_at?: string; // timestamp without time zone
}