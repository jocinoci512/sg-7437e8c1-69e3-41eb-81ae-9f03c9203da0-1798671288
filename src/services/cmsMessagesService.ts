import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type ContactMessage = Tables<"contact_messages">;

export async function getAllMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch messages:", error.message);
    return [];
  }
  return data ?? [];
}

export async function createMessage(payload: {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message: string;
  source?: string;
}): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.from("contact_messages").insert({
    name: payload.name || null,
    email: payload.email || null,
    phone: payload.phone || null,
    subject: payload.subject || null,
    message: payload.message,
    source: payload.source || "contact",
    status: "new",
  });

  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function updateMessageStatus(
  id: string,
  status: string
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from("contact_messages")
    .update({ status })
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function deleteMessage(id: string): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}