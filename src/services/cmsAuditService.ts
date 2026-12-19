import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import type { Json } from "@/integrations/supabase/database.types";

export type AuditLog = Tables<"audit_logs">;

export async function logAction(
  action: string,
  entityType: string,
  entityId?: string | null,
  details?: Record<string, unknown> | null
): Promise<void> {
  try {
    await supabase.rpc("log_admin_action", {
      p_action: action,
      p_entity_type: entityType,
      p_entity_id: entityId ?? null,
      p_details: (details ?? null) as Json
    });
  } catch {
  }
}

export async function getAuditLogs(limit = 200): Promise<AuditLog[]> {
  const { data, error } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data;
}