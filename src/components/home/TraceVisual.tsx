interface TraceHop {
  label: string;
  address: string;
  amount: string;
  status: string;
  flagged?: boolean;
}

const hops: TraceHop[] = [
  { label: "Your wallet", address: "bc1q8x…f4k2", amount: "0.85 BTC", status: "Origin" },
  { label: "Scam deposit address", address: "bc1qz7…9m3d", amount: "0.85 BTC", status: "Reported", flagged: true },
  { label: "Consolidation wallet", address: "bc1qa2…7tqe", amount: "2.40 BTC", status: "Traced" },
  { label: "Exchange deposit", address: "3J98t1…WNLy", amount: "2.38 BTC", status: "Identified" }
];

export function TraceVisual() {
  return (
    <div className="trace-reveal border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur-sm" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
        <span>Case file · fund path</span>
        <span className="border border-white/15 px-2 py-0.5 text-slate-300">Example</span>
      </div>

      <ol className="px-5 py-4">
        {hops.map((hop, index) => (
          <li
            key={hop.address}
            className="trace-reveal relative flex gap-4 pb-5 last:pb-0"
            style={{ animationDelay: 400 + index * 160 + "ms" }}
          >
            <div className="flex flex-col items-center">
              <span
                className={
                  "mt-1.5 h-2.5 w-2.5 shrink-0 border " +
                  (hop.flagged ? "border-signal bg-signal" : "border-primary bg-ink")
                }
              />
              {index < hops.length - 1 && <span className="mt-1 w-px flex-1 bg-white/15" />}
            </div>
            <div className="flex flex-1 items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">{hop.label}</p>
                <p className="mt-1 font-mono text-xs text-slate-400">{hop.address}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm tabular-nums text-white">{hop.amount}</p>
                <p
                  className={
                    "mt-1 inline-block px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider " +
                    (hop.flagged ? "bg-signal/15 text-red-300" : "bg-white/5 text-slate-300")
                  }
                >
                  {hop.status}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-slate-400">
        Illustrative example. A real trace depends on the transaction records you provide.
      </p>
    </div>
  );
}