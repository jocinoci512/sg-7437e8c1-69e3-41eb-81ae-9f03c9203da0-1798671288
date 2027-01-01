import { BrainCircuit } from "lucide-react";
import { manipulationTactics } from "@/data/manipulationTactics";

export function ManipulationTacticsSection() {
  return (
    <section id="manipulation-tactics" aria-labelledby="manipulation-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <BrainCircuit aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Know the pattern</p>
          <h3 id="manipulation-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            How Scammers Manipulate People
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Most scams rely on a handful of psychological tactics, not just a convincing story. Recognizing the
            tactic is often faster than verifying every detail of the story itself.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {manipulationTactics.map((tactic) => (
          <div key={tactic.id} className="border border-border bg-background p-4">
            <p className="font-semibold text-foreground">{tactic.title}</p>
            <p className="mt-2 text-sm italic text-muted-foreground">{tactic.example}</p>
            <p className="mt-2 text-sm text-foreground">
              <span className="font-semibold text-primary">Verify: </span>
              {tactic.verification}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}