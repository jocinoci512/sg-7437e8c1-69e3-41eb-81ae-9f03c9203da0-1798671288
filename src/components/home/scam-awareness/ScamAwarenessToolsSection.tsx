import { WarningSignsChecker } from "@/components/home/scam-awareness/WarningSignsChecker";
import { SafetyEvidenceGuide } from "@/components/home/scam-awareness/SafetyEvidenceGuide";
import { ManipulationTacticsSection } from "@/components/home/scam-awareness/ManipulationTacticsSection";
import { ScamQuiz } from "@/components/home/scam-awareness/ScamQuiz";
import { GlobalReportingDirectory } from "@/components/home/scam-awareness/GlobalReportingDirectory";
import { AdditionalResourcesGrid } from "@/components/home/scam-awareness/AdditionalResourcesGrid";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

function RevealBlock({ children, index }: { children: React.ReactNode; index: number }) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {children}
    </div>
  );
}

export function ScamAwarenessToolsSection() {
  const blocks = [
    <WarningSignsChecker key="checker" />,
    <SafetyEvidenceGuide key="safety" />,
    <ManipulationTacticsSection key="manipulation" />,
    <ScamQuiz key="quiz" />,
    <GlobalReportingDirectory key="directory" />,
    <AdditionalResourcesGrid key="resources" />,
  ];

  return (
    <section aria-labelledby="awareness-tools-title" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Go deeper</p>
        <h2 id="awareness-tools-title" className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
          Practical Tools to Stay Ahead of Scams
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Interactive checks, immediate safety steps, the psychology behind manipulation, a short quiz and
          official reporting resources from around the world.
        </p>

        <div className="mt-10 space-y-8">
          {blocks.map((block, index) => (
            <RevealBlock key={index} index={index}>
              {block}
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}