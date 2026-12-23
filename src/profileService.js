import { supabase } from "./supabaseClient";

const DEFAULT_COLUMNS = "username, motivation, theme, avatar_url";

// Returns { data, error }. data is null if the user has no profile row yet.
export async function getProfile(userId, columns = DEFAULT_COLUMNS) {
  const { data, error } = await supabase
    .from("profiles")
    .select(columns)
    .eq("id", userId)
    .maybeSingle(); // .single() raises an error when no row exists yet
  // console.log("getProfile result:", { data, error });
  return { data, error };
}

// Upsert only the fields you pass; other columns are left untouched.
export async function saveProfile(userId, updates) {
  const { error } = await supabase.from("profiles").upsert({
    id: userId,
    ...updates,
    updated_at: new Date(),
  });
  return { error };
}