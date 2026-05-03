import { Bullet, Callout, SlideShell } from "./SlideShell";

export function IntroSlide() {
  return (
    <SlideShell
      eyebrow="01 · Introduction"
      title={
        <>
          The bottleneck of <span className="text-teal-500">autoregressive</span> generation
        </>
      }
      visual={
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[40%] bg-sun-100 blur-2xl opacity-70" />
          <img
            src="/mascots/inspect.png"
            alt="Robot inspecting"
            className="w-60 max-w-full drop-shadow-[0_10px_30px_rgba(20,22,50,0.18)]"
          />
        </div>
      }
    >
      <ul className="space-y-3">
        <Bullet>LLMs generate text <span className="font-semibold text-navy-700">one token at a time</span>.</Bullet>
        <Bullet>Each token requires a <span className="font-semibold text-navy-700">full forward pass</span> through billions of parameters.</Bullet>
        <Bullet>That means high latency for chat, code, and any real-time use case.</Bullet>
      </ul>

      <Callout label="The question" tone="navy">
        <p className="text-lg font-semibold text-white sm:text-xl">
          How can we generate <span className="text-sun-300">multiple tokens faster</span>{" "}
          without losing accuracy?
        </p>
      </Callout>
    </SlideShell>
  );
}
