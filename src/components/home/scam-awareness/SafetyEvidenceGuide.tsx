import { ShieldCheck, FolderLock } from "lucide-react";
import { safetySteps } from "@/data/safetySteps";

export function SafetyEvidenceGuide() {
  return (
    <section id="safety-evidence-guide" aria-labelledby="safety-guide-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <ShieldCheck aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Act quickly</p>
          <h3 id="safety-guide-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            Immediate Safety and Evidence Preservation
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            If you suspect you are being targeted or have already sent funds, these steps help limit further
            loss and preserve what you will need for a report.
          </p>
        </div>
      </div>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {safetySteps.map((step, index) => (
          <li key={step.id} className="border border-border bg-background p-4">
            <span className="font-mono text-xs text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="mt-2 font-semibold text-foreground">{step.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex items-start gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <FolderLock aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <p>
          Keep copies of records in more than one place. Evidence such as transaction hashes and message
          history becomes harder to recover once accounts are closed or conversations are deleted.
        </p>
      </div>
    </section>
  );
}