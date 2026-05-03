import { Bullet, Callout, SlideShell } from "./SlideShell";

export function LimitationsSlide() {
  return (
    <SlideShell
      eyebrow="10 · Limitations"
      title={
        <>
          Costs & <span className="text-teal-500">trade-offs</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-navy-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-400">
            Where it struggles
          </p>
          <ul className="mt-4 space-y-3 text-navy-600">
            <Bullet accent="sun">Two models must fit in memory at once.</Bullet>
            <Bullet accent="sun">Draft model quality dominates the speedup.</Bullet>
            <Bullet accent="sun">Highly creative or uncertain outputs reject more often.</Bullet>
            <Bullet accent="sun">Tiny batch sizes can overshoot and waste drafts.</Bullet>
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-teal-200 bg-teal-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
            Engineering friction
          </p>
          <ul className="mt-4 space-y-3 text-navy-600">
            <Bullet>GPU memory overhead from holding two models.</Bullet>
            <Bullet>Synchronization between draft and target streams.</Bullet>
            <Bullet>Tuning <span className="font-mono">k</span> per workload.</Bullet>
            <Bullet>KV-cache management gets trickier.</Bullet>
          </ul>
        </div>
      </div>

      <Callout label="The trade-off" tone="navy">
        <p className="text-lg font-semibold text-white">
          <span className="text-sun-300">Speed</span> ↔{" "}
          <span className="text-sun-300">acceptance rate</span> — pick a draft model that's
          cheap <em className="not-italic">and</em> close enough to the target.
        </p>
      </Callout>
    </SlideShell>
  );
}
