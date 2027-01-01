import { useMemo, useState } from "react";
import { ShieldQuestion, RotateCcw, AlertTriangle } from "lucide-react";
import { warningSigns } from "@/data/warningSignsChecker";

export function WarningSignsChecker() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const selectedIds = useMemo(
    () => Object.keys(selected).filter((id) => selected[id]),
    [selected]
  );

  const toggle = (id: string) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => setSelected({});

  return (
    <section id="warning-signs-checker" aria-labelledby="warning-checker-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <ShieldQuestion aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Interactive tool</p>
          <h3 id="warning-checker-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            Could This Be a Scam?
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Select any warning signs you have noticed. We will show relevant prevention advice based on your selection. This checklist is educational only and cannot establish whether a specific transaction or relationship is legitimate.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <fieldset className="space-y-3">
          <legend className="sr-only">Select the warning signs you have noticed</legend>
          {warningSigns.map((sign) => (
            <label
              key={sign.id}
              htmlFor={`sign-${sign.id}`}
              className="flex cursor-pointer items-start gap-3 border border-border bg-background p-3 text-sm transition-colors hover:border-primary/60"
            >
              <input
                id={`sign-${sign.id}`}
                type="checkbox"
                checked={!!selected[sign.id]}
                onChange={() => toggle(sign.id)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span className="text-foreground">{sign.label}</span>
            </label>
          ))}
        </fieldset>

        <div className="border border-border bg-muted/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {selectedIds.length > 0 ? "Relevant advice" : "No signs selected yet"}
            </h4>
            <button
              type="button"
              onClick={reset}
              disabled={selectedIds.length === 0}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-opacity disabled:opacity-40"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {selectedIds.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Check any warning signs on the left and practical prevention advice will appear here.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {warningSigns
                .filter((sign) => selected[sign.id])
                .map((sign) => (
                  <li key={sign.id} className="border-l-2 border-signal pl-3 text-sm text-foreground">
                    <p className="font-semibold">{sign.label}</p>
                    <p className="mt-1 text-muted-foreground">{sign.tip}</p>
                  </li>
                ))}
            </ul>
          )}

          <div className="mt-4 flex items-start gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" />
            <p>
              This tool does not collect, store or transmit your answers, and it is not connected to case
              submission or any sales process. It is for general education only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}