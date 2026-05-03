import { Callout, SlideShell } from "./SlideShell";

export function ConceptSlide() {
  return (
    <SlideShell
      eyebrow="02 · Core idea"
      title={
        <>
          Two models, <span className="text-teal-500">working together</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        <ModelCard
          tone="teal"
          tag="Draft model"
          subtitle="Small · Fast · Cheap"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-6 w-6">
              <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          }
          description="Quickly proposes the next k tokens at low cost."
        />
        <ModelCard
          tone="navy"
          tag="Target model"
          subtitle="Large · Accurate · Trusted"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-6 w-6">
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="9" />
            </svg>
          }
          description="Verifies the entire batch in a single forward pass."
        />
      </div>

      <Callout label="The flow" tone="sun">
        <p className="text-base text-navy-700 sm:text-lg">
          <span className="font-semibold">1.</span> Draft proposes multiple tokens →{" "}
          <span className="font-semibold">2.</span> Target verifies them in parallel →{" "}
          <span className="font-semibold">3.</span> Accepted tokens become the output.
        </p>
      </Callout>
    </SlideShell>
  );
}

interface ModelCardProps {
  tone: "teal" | "navy";
  tag: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
}

function ModelCard({ tone, tag, subtitle, icon, description }: ModelCardProps) {
  const isTeal = tone === "teal";
  return (
    <div
      className={`rounded-2xl border-2 p-6 ${
        isTeal ? "border-teal-200 bg-teal-50" : "border-navy-700 bg-navy-700 text-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid h-10 w-10 place-items-center rounded-xl ${
            isTeal ? "bg-teal-400 text-white" : "bg-sun-400 text-navy-700"
          }`}
        >
          {icon}
        </span>
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.15em] ${
              isTeal ? "text-teal-700" : "text-sun-300"
            }`}
          >
            {subtitle}
          </p>
          <p className={`text-xl font-bold ${isTeal ? "text-navy-700" : "text-white"}`}>
            {tag}
          </p>
        </div>
      </div>
      <p className={`mt-4 text-sm ${isTeal ? "text-navy-600" : "text-white/85"}`}>
        {description}
      </p>
    </div>
  );
}
