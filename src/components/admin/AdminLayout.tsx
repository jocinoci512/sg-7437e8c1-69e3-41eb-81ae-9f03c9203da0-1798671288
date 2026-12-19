import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, Shield } from "lucide-react";
import type { AdminRole } from "@/services/authService";

interface AdminLayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
  adminRole?: AdminRole | null;
}

const roleLabels: Record<AdminRole, string> = {
  super_admin: "Super Admin",
  editor: "Editor",
  viewer: "Viewer"
};

const roleBadgeClasses: Record<AdminRole, string> = {
  super_admin: "bg-accent text-accent-foreground",
  editor: "bg-primary text-primary-foreground",
  viewer: "bg-muted text-muted-foreground"
};

export default function AdminLayout({ children, onLogout, adminRole }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-slate-900">Cipher Trace Admin</h1>
                {adminRole && (
                  <Badge className={roleBadgeClasses[adminRole]}>{roleLabels[adminRole]}</Badge>
                )}
              </div>
              <p className="text-xs text-slate-600">Secure Dashboard</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout} className="flex items-center gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
}