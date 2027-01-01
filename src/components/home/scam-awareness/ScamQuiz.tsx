import { useMemo, useState } from "react";
import { HelpCircle, RotateCcw, CheckCircle2, XCircle } from "lucide-react";
import { scamQuizQuestions } from "@/data/scamQuiz";
import { cn } from "@/lib/utils";

export function ScamQuiz() {
  const [current, setCurrent] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(scamQuizQuestions.length).fill(null)
  );
  const [finished, setFinished] = useState(false);

  const question = scamQuizQuestions[current];
  const score = useMemo(
    () => answers.filter((a, i) => a === scamQuizQuestions[i].correctIndex).length,
    [answers]
  );

  const selectAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optionIndex;
      return next;
    });
  };

  const next = () => {
    if (current === scamQuizQuestions.length - 1) {
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelectedOption(null);
  };

  const restart = () => {
    setCurrent(0);
    setSelectedOption(null);
    setAnswers(Array(scamQuizQuestions.length).fill(null));
    setFinished(false);
  };

  return (
    <section id="scam-quiz" aria-labelledby="scam-quiz-title" className="border border-border bg-card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-primary">
          <HelpCircle aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Interactive tool</p>
          <h3 id="scam-quiz-title" className="mt-1 font-serif text-2xl font-bold text-foreground">
            Test Your Scam Awareness
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {scamQuizQuestions.length} quick questions covering crypto, romance, investment, banking, phishing,
            AI impersonation and online shopping scams. Nothing you answer is collected or stored.
          </p>
        </div>
      </div>

      {!finished ? (
        <div className="mt-6 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Question {current + 1} of {scamQuizQuestions.length} · {question.category}
          </p>
          <p className="mt-2 text-lg font-semibold text-foreground">{question.question}</p>

          <div className="mt-4 space-y-2">
            {question.options.map((option, index) => {
              const isCorrect = index === question.correctIndex;
              const isSelected = selectedOption === index;
              const showState = selectedOption !== null;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => selectAnswer(index)}
                  disabled={selectedOption !== null}
                  className={cn(
                    "flex w-full items-center justify-between border p-3 text-left text-sm transition-colors",
                    !showState && "border-border bg-background hover:border-primary/60",
                    showState && isCorrect && "border-primary bg-primary/10 text-foreground",
                    showState && isSelected && !isCorrect && "border-signal bg-signal/10 text-foreground",
                    showState && !isSelected && !isCorrect && "border-border bg-background opacity-60"
                  )}
                >
                  <span>{option}</span>
                  {showState && isCorrect && <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-primary" />}
                  {showState && isSelected && !isCorrect && <XCircle aria-hidden="true" className="h-4 w-4 text-signal" />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-4 border-l-2 border-primary bg-muted/40 p-4 text-sm">
              <p className="text-foreground">{question.explanation}</p>
              <p className="mt-2 text-muted-foreground">
                <span className="font-semibold text-foreground">Prevention tip: </span>
                {question.tip}
              </p>
              <button
                type="button"
                onClick={next}
                className="mt-4 inline-flex items-center justify-center bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {current === scamQuizQuestions.length - 1 ? "See summary" : "Next question"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 max-w-2xl border border-border bg-muted/40 p-6">
          <h4 className="font-serif text-xl font-bold text-foreground">
            You answered {score} of {scamQuizQuestions.length} correctly
          </h4>
          <p className="mt-2 text-sm text-muted-foreground">
            This quiz is educational only. Understanding these patterns is one part of protecting yourself;
            always verify unfamiliar requests independently before acting.
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-4 inline-flex items-center gap-2 border border-border px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Restart quiz
          </button>
        </div>
      )}
    </section>
  );
}