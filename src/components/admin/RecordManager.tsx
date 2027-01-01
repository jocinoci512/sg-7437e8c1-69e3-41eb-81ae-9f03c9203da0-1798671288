import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export type FieldType = "text" | "textarea" | "url" | "number" | "select" | "datetime";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  help?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  patternMessage?: string;
}

export type RecordRow = Record<string, unknown> & { id: string; is_published?: boolean };

interface RecordManagerProps {
  table: string;
  title: string;
  description: string;
  fields: FieldConfig[];
  orderBy: { column: string; ascending: boolean };
  defaults?: Record<string, string>;
  summarize: (row: RecordRow) => { primary: string; secondary?: string };
  canEdit: boolean;
}

type FormState = Record<string, string>;
type FormErrors = Record<string, string>;

const db = supabase as unknown as SupabaseClient;

const validateField = (field: FieldConfig, rawValue: string): string | null => {
  const value = rawValue.trim();
  if (field.required && value === "") return `${field.label} is required`;
  if (value === "") return null;
  if (field.minLength !== undefined && value.length < field.minLength) {
    return `${field.label} needs at least ${field.minLength} characters`;
  }
  if (field.maxLength !== undefined && value.length > field.maxLength) {
    return `${field.label} must be ${field.maxLength} characters or fewer`;
  }
  if (field.pattern && !field.pattern.test(value)) {
    return field.patternMessage || `${field.label} is not in the expected format`;
  }
  if (field.type === "number") {
    const num = Number(value);
    if (Number.isNaN(num)) return `${field.label} must be a number`;
    if (field.min !== undefined && num < field.min) return `${field.label} must be ${field.min} or more`;
    if (field.max !== undefined && num > field.max) return `${field.label} must be ${field.max} or less`;
  }
  if (field.type === "url") {
    try {
      new URL(value);
    } catch {
      return `${field.label} must be a valid URL`;
    }
  }
  return null;
};

const toInputValue = (field: FieldConfig, value: unknown): string => {
  if (value === null || value === undefined) return "";
  if (field.type === "datetime") {
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime())) return "";
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  }
  return String(value);
};

const toDbValue = (field: FieldConfig, value: string): unknown => {
  const trimmed = value.trim();
  if (trimmed === "") return null;
  if (field.type === "number") return Number(trimmed);
  if (field.type === "datetime") return new Date(trimmed).toISOString();
  return trimmed;
};

export function RecordManager({ table, title, description, fields, orderBy, defaults = {}, summarize, canEdit }: RecordManagerProps) {
  const { toast } = useToast();
  const [rows, setRows] = useState<RecordRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await db.from(table).select("*").order(orderBy.column, { ascending: orderBy.ascending });
    if (error) {
      toast({ title: `Could not load ${title.toLowerCase()}`, description: error.message, variant: "destructive" });
    } else {
      setRows((data || []) as RecordRow[]);
    }
    setLoading(false);
  }, [table, title, orderBy.column, orderBy.ascending, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const setFieldValue = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const openCreate = () => {
    const initial: FormState = {};
    fields.forEach((f) => {
      initial[f.name] = defaults[f.name] ?? (f.type === "select" && f.options ? f.options[0] : "");
    });
    setForm(initial);
    setErrors({});
    setEditingId(null);
    setOpen(true);
  };

  const openEdit = (row: RecordRow) => {
    const initial: FormState = {};
    fields.forEach((f) => {
      initial[f.name] = toInputValue(f, row[f.name]);
    });
    setForm(initial);
    setErrors({});
    setEditingId(row.id);
    setOpen(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    fields.forEach((f) => {
      const message = validateField(f, form[f.name] ?? "");
      if (message) nextErrors[f.name] = message;
    });
    setErrors(nextErrors);
    const firstError = Object.values(nextErrors)[0];
    if (firstError) {
      toast({ title: firstError, variant: "destructive" });
      return;
    }
    setSaving(true);
    const payload: Record<string, unknown> = {};
    fields.forEach((f) => {
      payload[f.name] = toDbValue(f, form[f.name] ?? "");
    });
    const { error } = editingId
      ? await db.from(table).update(payload).eq("id", editingId)
      : await db.from(table).insert({ ...payload, is_published: true });
    setSaving(false);
    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: editingId ? "Changes saved" : "Published", description: "The website updates within a few minutes." });
    setOpen(false);
    load();
  };

  const togglePublished = async (row: RecordRow, value: boolean) => {
    const { error } = await db.from(table).update({ is_published: value }).eq("id", row.id);
    if (error) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
      return;
    }
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, is_published: value } : r)));
  };

  const remove = async (row: RecordRow) => {
    if (!window.confirm(`Delete "${summarize(row).primary}"? This cannot be undone.`)) return;
    const { error } = await db.from(table).delete().eq("id", row.id);
    if (error) {
      toast({ title: "Delete failed", description: error.message, variant: "destructive" });
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    toast({ title: "Deleted" });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="max-w-2xl text-sm text-slate-600">{description}</p>
        </div>
        {canEdit && (
          <Button onClick={openCreate} className="gap-2">
            <Plus className="h-4 w-4" />
            Add new
          </Button>
        )}
      </div>

      <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center p-8 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : rows.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">Nothing here yet.</p>
        ) : (
          rows.map((row) => {
            const { primary, secondary } = summarize(row);
            return (
              <div key={row.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900">{primary}</p>
                  {secondary && <p className="truncate font-mono text-xs text-slate-500">{secondary}</p>}
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <Switch
                    checked={row.is_published !== false}
                    disabled={!canEdit}
                    onCheckedChange={(value) => togglePublished(row, value)}
                    aria-label="Published"
                  />
                  {row.is_published !== false ? "Live" : "Hidden"}
                </label>
                {canEdit && (
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(row)} aria-label="Edit">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(row)} aria-label="Delete" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit" : "Add"} {title.toLowerCase()}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <form onSubmit={save} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <Label htmlFor={`${table}-${field.name}`}>
                  {field.label}
                  {field.required && <span className="text-red-600"> *</span>}
                </Label>
                {field.type === "textarea" ? (
                  <Textarea
                    id={`${table}-${field.name}`}
                    value={form[field.name] ?? ""}
                    placeholder={field.placeholder}
                    rows={4}
                    maxLength={field.maxLength}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    aria-invalid={!!errors[field.name]}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`${table}-${field.name}`}
                    value={form[field.name] ?? ""}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  >
                    {(field.options || []).map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={`${table}-${field.name}`}
                    type={field.type === "datetime" ? "datetime-local" : field.type === "number" ? "number" : field.type === "url" ? "url" : "text"}
                    value={form[field.name] ?? ""}
                    placeholder={field.placeholder}
                    maxLength={field.maxLength}
                    min={field.min}
                    max={field.max}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    aria-invalid={!!errors[field.name]}
                  />
                )}
                {errors[field.name] && <p className="text-xs text-red-600">{errors[field.name]}</p>}
                {!errors[field.name] && field.help && <p className="text-xs text-slate-500">{field.help}</p>}
              </div>
            ))}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving} className="gap-2">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingId ? "Save changes" : "Publish"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}