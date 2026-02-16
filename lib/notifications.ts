import { SupabaseClient } from "@supabase/supabase-js";

export async function sendNotification(
  supabase: SupabaseClient,
  userId: string,
  title: string,
  message: string
) {
  if (!userId) return;

  const { error } = await supabase.from("notifications").insert({
    user_id: userId,
    title,
    message,
    is_read: false,
  });

  if (error) {
    console.error("NOTIFICATION ERROR", error);
    throw error;
  }
}
