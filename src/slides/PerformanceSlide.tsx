import { SlideShell } from "./SlideShell";

export function PerformanceSlide() {
  return (
    <SlideShell
      eyebrow="09 · Performance"
      title={
        <>
          Real-world <span className="text-teal-500">numbers</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-3">
        <PerfCard tone="teal" value="2–5×" label="Faster generation" hint="vs. autoregressive" />
        <PerfCard tone="navy" value="100%" label="Output quality" hint="Same distribution as target" />
        <PerfCard tone="sun" value="↓" label="Latency" hint="Lower TTFT and per-token" />
      </div>

      <div className="card p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
          Used in production
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            "OpenAI inference stacks",
            "Google research deployments",
            "Modern open-source LLM servers (vLLM, TGI)",
          ].map((label) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-medium text-navy-700"
            >
              <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-teal-400 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {label}
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

interface PerfCardProps {
  tone: "teal" | "navy" | "sun";
  value: string;
  label: string;
  hint: string;
}

function PerfCard({ tone, value, label, hint }: PerfCardProps) {
  const styles = {
    teal: "bg-teal-50 border-teal-200 text-navy-700",
    navy: "bg-navy-700 border-navy-700 text-white",
    sun: "bg-sun-50 border-sun-200 text-navy-700",
  } as const;

  return (
    <div className={`rounded-2xl border-2 p-6 ${styles[tone]}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.15em] ${
          tone === "navy" ? "text-sun-300" : "opacity-70"
        }`}
      >
        {label}
      </p>
      <p className="mt-2 text-5xl font-extrabold leading-none">{value}</p>
      <p
        className={`mt-2 text-sm ${tone === "navy" ? "text-white/80" : "text-navy-500"}`}
      >
        {hint}
      </p>
    </div>
  );
}
