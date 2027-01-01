import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const pageUrl = "https://cipherstracers.com/report-new-scam-type";
const pageTitle = "Report a New Scam Type | Cipher Trace";
const pageDescription =
  "Tell us about a scam pattern you have seen that is not yet covered on our scam-types page. Your report is reviewed and may be added as a new educational entry.";

interface FormState {
  scam_name: string;
  description: string;
  how_it_works: string;
  warning_signs: string;
  category_guess: string;
  submitter_email: string;
}

const emptyForm: FormState = {
  scam_name: "",
  description: "",
  how_it_works: "",
  warning_signs: "",
  category_guess: "",
  submitter_email: "",
};

export default function ReportNewScamTypePage() {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const setField = (name: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.scam_name.trim().length < 2 || form.description.trim().length < 10) {
      toast({
        title: "A few more details needed",
        description: "Please name the scam and describe it in at least a sentence or two.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("scam_type_submissions").insert({
      scam_name: form.scam_name.trim(),
      description: form.description.trim(),
      how_it_works: form.how_it_works.trim() || null,
      warning_signs: form.warning_signs.trim() || null,
      category_guess: form.category_guess.trim() || null,
      submitter_email: form.submitter_email.trim() || null,
      status: "new",
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Could not send your report", description: error.message, variant: "destructive" });
      return;
    }
    setSubmitted(true);
    setForm(emptyForm);
  };

  return (
    <>
      <SEO title={pageTitle} description={pageDescription} url={pageUrl} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="report-new-scam-title">
            <div aria-hidden="true" className="ledger-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
              <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
                <span className="h-px w-8 bg-primary" />
                Help us cover more ground
              </p>
              <h1 id="report-new-scam-title" className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl">
                Report a new scam type
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Seen a scam pattern we have not written about yet? Describe it below. Our team reviews every
                submission and may add it to the scam-types page as a new educational entry.
              </p>
            </div>
          </section>

          <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20 lg:px-8">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 border border-border bg-card p-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-foreground">Thank you, report received</h2>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  We review every submission. If it becomes a new entry, it will appear on the scam-types page.
                  This is not a case report, so it will not be tracked individually.
                </p>
                <Link
                  href="/scam-types"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Back to scam types
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 border border-border bg-card p-6 md:p-8">
                <div className="space-y-1.5">
                  <Label htmlFor="scam_name">Scam name *</Label>
                  <Input
                    id="scam_name"
                    value={form.scam_name}
                    onChange={(e) => setField("scam_name", e.target.value)}
                    placeholder="e.g. Fake rental deposit scam"
                    required
                    maxLength={120}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="description">Describe the scam *</Label>
                  <Textarea
                    id="description"
                    value={form.description}
                    onChange={(e) => setField("description", e.target.value)}
                    placeholder="What happened, or what you have seen reported"
                    rows={4}
                    required
                    maxLength={1000}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="how_it_works">How it works</Label>
                  <Textarea
                    id="how_it_works"
                    value={form.how_it_works}
                    onChange={(e) => setField("how_it_works", e.target.value)}
                    placeholder="The steps the scammer takes, as far as you know"
                    rows={3}
                    maxLength={1000}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="warning_signs">Warning signs</Label>
                  <Textarea
                    id="warning_signs"
                    value={form.warning_signs}
                    onChange={(e) => setField("warning_signs", e.target.value)}
                    placeholder="Red flags that might help someone else spot it early"
                    rows={3}
                    maxLength={1000}
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="category_guess">Category (optional)</Label>
                    <Input
                      id="category_guess"
                      value={form.category_guess}
                      onChange={(e) => setField("category_guess", e.target.value)}
                      placeholder="Crypto, romance, banking..."
                      maxLength={80}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="submitter_email">Your email (optional)</Label>
                    <Input
                      id="submitter_email"
                      type="email"
                      value={form.submitter_email}
                      onChange={(e) => setField("submitter_email", e.target.value)}
                      placeholder="So we can follow up if needed"
                      maxLength={200}
                    />
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  This form is for suggesting a new educational topic, not for reporting a scam you experienced.
                  If you lost funds, please use{" "}
                  <Link href="/report-scam" className="text-primary underline underline-offset-2">
                    Start a report
                  </Link>{" "}
                  instead.
                </p>
                <Button type="submit" disabled={submitting} className="gap-2">
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit report
                </Button>
              </form>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}