import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SlideShellProps {
  eyebrow?: string;
  title: ReactNode;
  accentColor?: "teal" | "sun" | "navy";
  children: ReactNode;
  visual?: ReactNode;
  fullWidth?: boolean;
}

const accentMap = {
  teal: "bg-teal-400",
  sun: "bg-sun-400",
  navy: "bg-navy-500",
} as const;

export function SlideShell({
  eyebrow,
  title,
  accentColor = "teal",
  children,
  visual,
  fullWidth = false,
}: SlideShellProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-auto w-full max-w-6xl"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className={`accent-bar ${accentMap[accentColor]}`} />
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
            {eyebrow}
          </p>
        ) : null}
      </div>

      <h1 className="text-3xl font-extrabold uppercase tracking-tight text-navy-700 sm:text-4xl md:text-5xl">
        {title}
      </h1>

      {visual && !fullWidth ? (
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6 text-base text-navy-600 sm:text-lg">{children}</div>
          <div className="flex justify-center">{visual}</div>
        </div>
      ) : (
        <div className="mt-10 space-y-6 text-base text-navy-600 sm:text-lg">{children}</div>
      )}
    </motion.section>
  );
}

interface BulletProps {
  children: ReactNode;
  accent?: "teal" | "sun";
}

export function Bullet({ children, accent = "teal" }: BulletProps) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={`mt-2 inline-block h-2.5 w-2.5 flex-none rounded-full ${
          accent === "teal" ? "bg-teal-400" : "bg-sun-400"
        }`}
      />
      <span>{children}</span>
    </li>
  );
}

interface CalloutProps {
  label?: string;
  children: ReactNode;
  tone?: "teal" | "sun" | "navy";
}

export function Callout({ label, children, tone = "navy" }: CalloutProps) {
  const styles = {
    teal: "bg-teal-50 border-teal-200 text-teal-700",
    sun: "bg-sun-50 border-sun-200 text-navy-700",
    navy: "bg-navy-700 border-navy-700 text-white",
  } as const;

  return (
    <div className={`rounded-2xl border-2 p-5 ${styles[tone]}`}>
      {label ? (
        <p
          className={`text-xs font-bold uppercase tracking-[0.15em] ${
            tone === "navy" ? "text-sun-300" : "opacity-75"
          }`}
        >
          {label}
        </p>
      ) : null}
      <div className={label ? "mt-2" : ""}>{children}</div>
    </div>
  );
}
