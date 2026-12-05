import { supabase } from "./supabaseClient";

export async function fetchProfile(session, columns = "*") {
  if (!session?.user?.id) {
    return { data: null, error: null };
  }

  return supabase
    .from("profiles")
    .select(columns)
    .eq("id", session.user.id)
    .single();
}
