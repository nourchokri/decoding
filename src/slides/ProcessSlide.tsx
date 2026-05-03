import { SlideShell } from "./SlideShell";

export function ProcessSlide() {
  return (
    <SlideShell
      eyebrow="05 · Inference process"
      title={
        <>
          Step by step, <span className="text-teal-500">batch by batch</span>
        </>
      }
    >
      <ol className="grid gap-4 sm:grid-cols-2">
        <Step
          n="01"
          title="Draft generates"
          body="The small model emits k candidate tokens t₁, t₂, …, tₖ in rapid succession."
        />
        <Step
          n="02"
          title="Target verifies"
          body="The large model computes its own probability for each candidate position in one pass."
        />
        <Step
          n="03"
          title="Accept or reject"
          body="If the target agrees, the token is accepted. The first disagreement triggers a rollback."
          tone="teal"
        />
        <Step
          n="04"
          title="Recover & continue"
          body="The target supplies the corrected token, then we loop with a fresh batch."
          tone="sun"
        />
      </ol>

      <div className="card flex items-center gap-4 p-5">
        <div className="grid h-12 w-12 flex-none place-items-center rounded-full bg-teal-400 text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-6 w-6">
            <polyline points="9 11 12 14 22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <p className="text-base text-navy-600 sm:text-lg">
          Crucially, the math guarantees the <span className="font-semibold text-navy-700">final
          distribution matches</span> what the target alone would have produced — speculative
          decoding is <em className="not-italic font-semibold text-teal-600">lossless</em>.
        </p>
      </div>
    </SlideShell>
  );
}

interface StepProps {
  n: string;
  title: string;
  body: string;
  tone?: "navy" | "teal" | "sun";
}

function Step({ n, title, body, tone = "navy" }: StepProps) {
  const styles = {
    navy: { ring: "ring-navy-100", num: "bg-navy-700 text-sun-300" },
    teal: { ring: "ring-teal-200", num: "bg-teal-400 text-white" },
    sun: { ring: "ring-sun-200", num: "bg-sun-400 text-navy-700" },
  } as const;

  return (
    <li className={`rounded-2xl bg-white p-5 ring-1 ${styles[tone].ring}`}>
      <div className="flex items-center gap-3">
        <span
          className={`grid h-9 w-9 place-items-center rounded-lg font-mono text-sm font-bold ${styles[tone].num}`}
        >
          {n}
        </span>
        <p className="text-lg font-bold text-navy-700">{title}</p>
      </div>
      <p className="mt-2 text-sm text-navy-500">{body}</p>
    </li>
  );
}
