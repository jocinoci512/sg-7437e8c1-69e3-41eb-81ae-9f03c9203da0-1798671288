import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, RefreshCw } from "lucide-react";
import * as cmsMessagesService from "@/services/cmsMessagesService";
import type { ContactMessage } from "@/services/cmsMessagesService";
import { useToast } from "@/hooks/use-toast";

export function MessagesSection() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    const data = await cmsMessagesService.getAllMessages();
    setMessages(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    const result = await cmsMessagesService.updateMessageStatus(id, status);
    if (result.success) {
      load();
    } else {
      toast({ title: "Update Failed", description: result.error, variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    const result = await cmsMessagesService.deleteMessage(id);
    if (result.success) {
      toast({ title: "Message Deleted" });
      load();
    } else {
      toast({ title: "Deletion Failed", description: result.error, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Website Messages ({messages.length})</h2>
        <Button size="sm" variant="outline" onClick={load} className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-8 text-slate-600">Loading messages...</div>
      ) : messages.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center text-slate-600">
            No messages yet. Submissions from the Contact and Report Scam pages will appear here.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {messages.map((m) => (
            <Card key={m.id} className="border-slate-200">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-slate-900">{m.subject || "Message"}</span>
                      <Badge variant={m.source === "report-scam" ? "destructive" : "secondary"}>
                        {m.source || "contact"}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {new Date(m.created_at || "").toLocaleString()}
                    </div>
                    <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap break-words">{m.message}</p>
                    <div className="text-xs text-slate-500 mt-3">
                      From: {m.name || "Anonymous"} • {m.email || "No email"} • {m.phone || "No phone"}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Select value={m.status || "new"} onValueChange={(v) => handleStatusChange(m.id, v)}>
                      <SelectTrigger className="w-28 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(m.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}