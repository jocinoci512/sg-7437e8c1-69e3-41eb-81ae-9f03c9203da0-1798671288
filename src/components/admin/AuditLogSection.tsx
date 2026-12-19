import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, History } from "lucide-react";
import { getAuditLogs, type AuditLog } from "@/services/cmsAuditService";

const roleBadgeClasses: Record<string, string> = {
  super_admin: "bg-accent text-accent-foreground",
  editor: "bg-primary text-primary-foreground",
  viewer: "bg-muted text-muted-foreground"
};

function formatTimestamp(value: string): string {
  return new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

export default function AuditLogSection() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAuditLogs().then((data) => {
      setLogs(data);
      setLoading(false);
    });
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Audit Log
        </CardTitle>
        <CardDescription>
          Record of mutating actions performed by admin users across the dashboard. Visible to super admins only.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-8 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Loading audit trail...
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8 text-slate-600">
            No actions recorded yet. Entries appear here as admins edit content, posts, media, and SEO settings.
          </div>
        ) : (
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className="border rounded-lg p-3 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-slate-900 font-mono text-sm">{log.action}</span>
                    <Badge variant="outline" className="font-mono text-xs">{log.entity_type}</Badge>
                    {log.entity_id && (
                      <span className="text-xs text-slate-500 font-mono truncate">{log.entity_id}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-1 truncate">{log.admin_email || "Unknown admin"}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  {log.admin_role && (
                    <Badge className={roleBadgeClasses[log.admin_role] || "bg-muted text-muted-foreground"}>
                      {log.admin_role}
                    </Badge>
                  )}
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {formatTimestamp(log.created_at)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}