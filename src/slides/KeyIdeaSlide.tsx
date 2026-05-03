import { Callout, SlideShell } from "./SlideShell";

export function KeyIdeaSlide() {
  return (
    <SlideShell
      eyebrow="04 · Key idea"
      title={
        <>
          One forward pass, <span className="text-teal-500">k tokens</span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <ComparisonCard
          tone="muted"
          title="Traditional decoding"
          headline="1 token → 1 forward pass"
          rows={[
            { label: "Token 1", state: "pass" },
            { label: "Token 2", state: "pass" },
            { label: "Token 3", state: "pass" },
            { label: "Token 4", state: "pass" },
          ]}
          footer="N tokens → N passes"
        />
        <ComparisonCard
          tone="hero"
          title="Speculative decoding"
          headline="k tokens → 1 forward pass"
          rows={[
            { label: "Tokens 1–4", state: "batch" },
            { label: "Tokens 5–8", state: "batch" },
          ]}
          footer="N tokens → ~N/k passes"
        />
      </div>

      <Callout label="Speedup" tone="sun">
        <p className="text-base text-navy-700 sm:text-lg">
          On real workloads this routinely lands between{" "}
          <span className="font-bold text-navy-700">2× and 5× faster</span>, with{" "}
          <span className="font-bold text-navy-700">identical output distribution</span>.
        </p>
      </Callout>
    </SlideShell>
  );
}

interface ComparisonCardProps {
  tone: "muted" | "hero";
  title: string;
  headline: string;
  rows: { label: string; state: "pass" | "batch" }[];
  footer: string;
}

function ComparisonCard({ tone, title, headline, rows, footer }: ComparisonCardProps) {
  const isHero = tone === "hero";
  return (
    <div
      className={`flex flex-col rounded-2xl border-2 p-6 ${
        isHero ? "border-teal-400 bg-teal-50" : "border-navy-200 bg-white"
      }`}
    >
      <p
        className={`text-xs font-bold uppercase tracking-[0.15em] ${
          isHero ? "text-teal-700" : "text-navy-400"
        }`}
      >
        {title}
      </p>
      <p className="mt-1 text-2xl font-extrabold text-navy-700">{headline}</p>

      <div className="mt-5 space-y-2">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 rounded-lg bg-white/60 px-3 py-2 text-sm text-navy-700 ring-1 ring-navy-100"
          >
            <span
              className={`grid h-7 w-7 flex-none place-items-center rounded-md font-mono text-xs ${
                isHero ? "bg-teal-400 text-white" : "bg-navy-100 text-navy-700"
              }`}
            >
              {row.state === "batch" ? "k" : "1"}
            </span>
            <span className="font-medium">{row.label}</span>
            <span className="ml-auto text-xs uppercase tracking-wider text-navy-400">
              1 pass
            </span>
          </div>
        ))}
      </div>

      <p
        className={`mt-5 rounded-xl px-4 py-3 text-sm font-semibold ${
          isHero ? "bg-navy-700 text-sun-300" : "bg-navy-100 text-navy-600"
        }`}
      >
        {footer}
      </p>
    </div>
  );
}
