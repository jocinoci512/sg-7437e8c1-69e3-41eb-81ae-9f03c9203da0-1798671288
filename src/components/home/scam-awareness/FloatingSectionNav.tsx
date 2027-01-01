import { useEffect, useRef, useState } from "react";
import { Compass, X } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "scam-awareness-categories", label: "Scam categories" },
  { id: "warning-signs-checker", label: "Warning signs checker" },
  { id: "safety-evidence-guide", label: "Safety & evidence guide" },
  { id: "manipulation-tactics", label: "Manipulation tactics" },
  { id: "scam-quiz", label: "Scam awareness quiz" },
  { id: "global-reporting-directory", label: "Global reporting directory" },
  { id: "additional-resources", label: "More resources" },
];

export function FloatingSectionNav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  if (!visible) return null;

  return (
    <div
      ref={panelRef}
      className={cn(
        "fixed bottom-6 right-4 z-40 flex flex-col items-end gap-2 sm:right-6",
        "transition-opacity duration-300 motion-reduce:transition-none"
      )}
    >
      {open && (
        <nav
          aria-label="Jump to educational tool sections"
          className="w-64 max-w-[calc(100vw-2rem)] border border-border bg-card p-3 shadow-lg"
        >
          <p className="px-1 pb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
            Jump to a section
          </p>
          <ul className="space-y-1">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="block px-2 py-1.5 text-sm text-foreground transition-colors hover:bg-muted focus-visible:bg-muted"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="floating-section-nav-panel"
        aria-label={open ? "Close section navigation" : "Open section navigation"}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Compass aria-hidden="true" className="h-5 w-5" />}
      </button>
    </div>
  );
}