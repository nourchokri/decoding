import { Callout, SlideShell } from "./SlideShell";

export function MathSlide() {
  return (
    <SlideShell
      eyebrow="06 · Mathematical intuition"
      title={
        <>
          The <span className="text-teal-500">acceptance</span> rule
        </>
      }
    >
      <div className="card overflow-hidden p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
          Acceptance probability
        </p>

        <div className="mt-5 inline-flex items-center gap-3 rounded-2xl bg-navy-700 px-6 py-5 font-mono text-2xl text-white shadow-lg sm:text-3xl">
          <span>P</span>
          <span className="text-sun-300">accept</span>
          <span>(x</span>
          <span className="text-sun-300">i</span>
          <span>) = min</span>
          <span>(</span>
          <span>1,</span>
          <span className="inline-flex flex-col items-center text-sm sm:text-base">
            <span>P_target(x_i)</span>
            <span className="my-0.5 h-px w-full bg-sun-300" />
            <span>P_draft(x_i)</span>
          </span>
          <span>)</span>
        </div>

        <p className="mt-6 text-sm text-navy-500">
          The ratio compares how much the target trusts the draft's choice. Tokens the draft
          confidently picks but the target dislikes are rejected; tokens both agree on are kept.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Callout label="High agreement" tone="teal">
          <p className="text-base text-teal-700 sm:text-lg">
            If <span className="font-semibold">draft ≈ target</span>, acceptance is high →{" "}
            <span className="font-bold">big speedup</span>.
          </p>
        </Callout>
        <Callout label="Low agreement" tone="navy">
          <p className="text-base text-white sm:text-lg">
            If the <span className="font-semibold text-sun-300">draft is poor</span>, you waste
            drafts on rejections → smaller gain.
          </p>
        </Callout>
      </div>
    </SlideShell>
  );
}
