import { Bullet, Callout, SlideShell } from "./SlideShell";

export function InnovationSlide() {
  return (
    <SlideShell
      eyebrow="08 · Innovations"
      title={
        <>
          Why this is a <span className="text-teal-500">breakthrough</span>
        </>
      }
      visual={
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[40%] bg-teal-100 blur-2xl opacity-70" />
          <img
            src="/mascots/puzzle.png"
            alt="Robot solving puzzle"
            className="w-60 max-w-full drop-shadow-[0_10px_30px_rgba(20,22,50,0.18)]"
          />
        </div>
      }
    >
      <ul className="space-y-3">
        <Bullet>Parallel token verification on a single GPU pass.</Bullet>
        <Bullet>No retraining required — works with off-the-shelf models.</Bullet>
        <Bullet>Pairs with any draft + target combo (small/large of the same family).</Bullet>
        <Bullet accent="sun">Composable with quantization, MoE, batching, and KV-cache tricks.</Bullet>
      </ul>

      <Callout label="The shift" tone="navy">
        <p className="text-lg font-semibold text-white">
          Inference <span className="text-sun-300">optimization</span> instead of model{" "}
          <span className="text-sun-300">scaling</span>.
        </p>
      </Callout>
    </SlideShell>
  );
}
