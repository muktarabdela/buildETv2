// services/profile.service.ts

import { supabase } from "@/lib/supabase";
import { ProfileModel } from "@/model/Profile";
import { ProjectModel } from "@/model/Project";
import { UserAboutModel } from "@/model/UserAbout";
import { User } from "@supabase/supabase-js";

const TABLE_NAME = 'profiles';
export type FullProfileUpdate = Partial<ProfileModel> & Partial<UserAboutModel>;

export interface FullProfileData {
    profile: ProfileModel | null;
    about: UserAboutModel | null;
    projects: ProjectModel[]; // Always return an array for projects
}
export const profileService = {

    async upsertOnLogin(user: User) {
        try {
            // Prepare the profile data with sensible fallbacks
            const profileData = {
                id: user.id,
                email: user.email,
                name: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0],
                username: user.user_metadata?.user_name || user.email?.split("@")[0],
                profile_picture: user.user_metadata?.avatar_url,
                updated_at: new Date().toISOString(),
            };

            // Upsert the profile - this will update if it exists, or insert if it doesn't
            const { data, error } = await supabase
                .from(TABLE_NAME)
                .upsert(profileData, { onConflict: "id" });

            if (error) {
                console.error("Supabase Upsert Error:", error);
                throw new Error(`Profile upsert failed: ${error.message}`);
            }

            return data;
        } catch (err) {
            console.error("Error during profile upsert:", err);
            throw err; // Re-throw the error to be handled by the calling function
        }
    },

    async getProfileByUsername(username: string): Promise<FullProfileData> {
        try {
            // 1. Fetch the user's profile
            const { data: profile, error: profileError } = await supabase
                .from(TABLE_NAME)
                .select('*')
                .eq('username', username)
                .single();

            if (profileError || !profile) {
                console.warn(`Profile not found for username: ${username}`, profileError?.message);
                // Return a default structure when the profile is not found
                return { profile: null, about: null, projects: [] };
            }

            // 2. Fetch the 'about' information for the profile
            const { data: about, error: aboutError } = await supabase
                .from('user_about')
                .select('*')
                .eq('profile_id', profile.id)
                .maybeSingle(); // Use maybeSingle to handle cases where 'about' may not exist

            if (aboutError) {
                // Log a warning but don't treat it as a critical failure
                console.warn(`Could not fetch user_about for profile ID ${profile.id}:`, aboutError.message);
            }

            // 3. Fetch the projects associated with the profile
            const { data: projects, error: projectsError } = await supabase
                .from("projects")
                .select("id, title, description, images, upvotes_count, comments_count, created_at")
                .eq("developer_id", profile.id);

            if (projectsError) {
                // Log the error but allow the profile to be returned without projects
                console.error("Supabase projects fetch error:", projectsError);
            }

            // 4. Combine all data into a single response object
            const responseData: FullProfileData = {
                profile: profile,
                about: about ?? null, // Ensure 'about' is explicitly null if it's not found
                projects: projects ?? [], // Default to an empty array if projects fetch fails or returns null
            };

            return responseData;

        } catch (err) {
            console.error("An unexpected error occurred in getProfileByUsername:", err);
            // In case of a critical error, throw it to be handled by the caller
            throw err;
        }
    },


    async updateProfile(userId: string, updates: FullProfileUpdate): Promise<{ profile: ProfileModel; about: UserAboutModel; }> {
        try {
            // 1. Update the 'profiles' table (this part remains the same)
            const profileUpdateData = {
                bio: updates.bio,
                location: updates.location,
                website_url: updates.website_url,
                github_url: updates.github_url,
                linkedin_url: updates.linkedin_url,
                telegram_url: updates.telegram_url,
                skill: updates.skill,
                is_profile_complete: true,
                updated_at: new Date().toISOString(),
            };

            const { data: updatedProfile, error: profileError } = await supabase
                .from(TABLE_NAME)
                .update(profileUpdateData)
                .eq('id', userId)
                .select()
                .single();

            if (profileError) {
                console.error("Supabase profile update error:", profileError);
                throw new Error(`Profile update failed: ${profileError.message}`);
            }

            // FIX: Replace the single 'upsert' with a check-then-update/insert logic

            // 2. Check if a 'user_about' record already exists
            const { data: existingAbout } = await supabase
                .from("user_about")
                .select('profile_id')
                .eq('profile_id', userId)
                .single();

            const aboutData = {
                profile_id: userId,
                title: updates.title,
                about_me: updates.about_me,
                experience_summary: updates.experience_summary,
                Experience_level: updates.Experience_level,
                education_summary: updates.education_summary,
                interests: updates.interests,
                updated_at: new Date().toISOString(),
            };

            let updatedAbout, aboutError;

            if (existingAbout) {
                // If it exists, UPDATE it
                const { data, error } = await supabase
                    .from("user_about")
                    .update(aboutData)
                    .eq('profile_id', userId)
                    .select()
                    .single();
                updatedAbout = data;
                aboutError = error;
            } else {
                // If it doesn't exist, INSERT it
                const { data, error } = await supabase
                    .from("user_about")
                    .insert(aboutData)
                    .select()
                    .single();
                updatedAbout = data;
                aboutError = error;
            }

            if (aboutError) {
                console.error("Supabase user_about operation error:", aboutError);
                throw new Error(`About section update failed: ${aboutError.message}`);
            }

            return { profile: updatedProfile, about: updatedAbout };

        } catch (err) {
            console.error("Error during profile update transaction:", err);
            throw err;
        }
    },
    // get all
    async getAll() {
        try {
            const { data, error } = await supabase.from(TABLE_NAME).select("*");
            if (error) {
                console.error("Supabase Select Error:", error);
                throw new Error(`Admin select failed: ${error.message}`);
            }
            return data;
        } catch (err) {
            console.error("Error during admin select:", err);
            throw err;
        }
    },
};