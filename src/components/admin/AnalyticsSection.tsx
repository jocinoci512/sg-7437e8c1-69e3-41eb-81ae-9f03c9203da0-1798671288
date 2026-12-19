import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageCircle, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export default function AnalyticsSection() {
  const [messageCount, setMessageCount] = useState<number | null>(null);
  const [reportCount, setReportCount] = useState<number | null>(null);

  useEffect(() => {
    supabase
      .from("contact_submissions")
      .select("*", { count: "exact", head: true })
      .then(({ count }) => setMessageCount(count ?? 0));
    supabase
      .from("fraud_reports")
      .select("*", { count: "exact", head: true })
      .then(({ count }) => setReportCount(count ?? 0));
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Messages Received (Total)</p>
                <p className="text-3xl font-bold text-slate-900">{messageCount === null ? "..." : messageCount}</p>
              </div>
              <MessageCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Scam Reports (Total)</p>
                <p className="text-3xl font-bold text-slate-900">{reportCount === null ? "..." : reportCount}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About These Numbers</CardTitle>
          <CardDescription>
            These two counts are pulled directly from your database (contact_submissions and fraud_reports tables) and are real. Visitor traffic, countries reached, funds recovered, and success-rate figures previously shown here were hardcoded placeholder data with no real tracking behind them, and have been removed rather than replaced. Connect a real analytics tool (Google Analytics, Plausible, etc.) for visitor traffic, and add a recovery-outcome field to fraud_reports if you want genuine funds-recovered or success-rate figures here.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}