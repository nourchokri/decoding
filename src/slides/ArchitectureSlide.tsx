import { SlideShell } from "./SlideShell";

export function ArchitectureSlide() {
  return (
    <SlideShell
      eyebrow="03 · Architecture"
      title={
        <>
          How the two models <span className="text-teal-500">talk</span>
        </>
      }
    >
      <div className="card overflow-hidden p-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Stage
            label="Step A"
            title="Draft proposes k tokens"
            color="teal"
            tokens={["The", "future", "is", "bright"]}
          />
          <div className="hidden items-center justify-center lg:flex">
            <Arrow />
          </div>
          <Stage
            label="Step B"
            title="Target verifies in parallel"
            color="navy"
            tokens={["✓", "✓", "✗", "·"]}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Stat label="Forward passes" value="1" hint="By the target per batch" />
          <Stat label="Batch size" value="k" hint="Tunable in our demo" />
          <Stat label="Speed" value="2–5×" hint="Compared to autoregressive" />
        </div>
      </div>

      <p className="text-base text-navy-500">
        The trick: the target model verifies <span className="font-semibold text-navy-700">k tokens at once</span>{" "}
        with the same cost as verifying one — because GPUs are limited by memory bandwidth, not compute.
      </p>
    </SlideShell>
  );
}

interface StageProps {
  label: string;
  title: string;
  color: "teal" | "navy";
  tokens: string[];
}

function Stage({ label, title, color, tokens }: StageProps) {
  const isTeal = color === "teal";
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border-2 p-5 ${
        isTeal ? "border-teal-200 bg-teal-50" : "border-navy-700 bg-navy-700 text-white"
      }`}
    >
      <p
        className={`text-xs font-bold uppercase tracking-[0.15em] ${
          isTeal ? "text-teal-700" : "text-sun-300"
        }`}
      >
        {label}
      </p>
      <p className={`mt-1 text-xl font-bold ${isTeal ? "text-navy-700" : "text-white"}`}>
        {title}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tokens.map((token, idx) => (
          <span
            key={idx}
            className={`rounded-lg px-3 py-2 font-mono text-sm ${
              isTeal
                ? "bg-white text-navy-700 ring-1 ring-teal-200"
                : "bg-navy-600 text-white ring-1 ring-navy-400"
            }`}
          >
            {token}
          </span>
        ))}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 64 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-16 text-navy-400"
    >
      <line x1="2" y1="12" x2="58" y2="12" strokeDasharray="4 4" />
      <polyline points="50 4 60 12 50 20" />
    </svg>
  );
}

interface StatProps {
  label: string;
  value: string;
  hint: string;
}

function Stat({ label, value, hint }: StatProps) {
  return (
    <div className="rounded-xl border border-navy-100 bg-white px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-navy-400">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold text-navy-700">{value}</p>
      <p className="mt-0.5 text-xs text-navy-400">{hint}</p>
    </div>
  );
}
