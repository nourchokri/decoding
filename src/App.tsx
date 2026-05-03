import { useCallback, useEffect, useMemo, useState, type ComponentType } from "react";
import { AnimatePresence } from "framer-motion";
import { TitleSlide } from "./slides/TitleSlide";
import { IntroSlide } from "./slides/IntroSlide";
import { ConceptSlide } from "./slides/ConceptSlide";
import { ArchitectureSlide } from "./slides/ArchitectureSlide";
import { KeyIdeaSlide } from "./slides/KeyIdeaSlide";
import { ProcessSlide } from "./slides/ProcessSlide";
import { MathSlide } from "./slides/MathSlide";
import { PlaygroundSlide } from "./slides/PlaygroundSlide";
import { InnovationSlide } from "./slides/InnovationSlide";
import { PerformanceSlide } from "./slides/PerformanceSlide";
import { LimitationsSlide } from "./slides/LimitationsSlide";
import { MembersSlide } from "./slides/MembersSlide";
import { ConclusionSlide } from "./slides/ConclusionSlide";

interface SlideMeta {
  id: string;
  label: string;
  group: string;
  Component: ComponentType;
}

const SLIDES: SlideMeta[] = [
  { id: "title", label: "Cover", group: "Intro", Component: TitleSlide },
  { id: "members", label: "Members", group: "Intro", Component: MembersSlide },
  { id: "intro", label: "Introduction", group: "Intro", Component: IntroSlide },
  { id: "concept", label: "Core idea", group: "Concept", Component: ConceptSlide },
  { id: "architecture", label: "Architecture", group: "Concept", Component: ArchitectureSlide },
  { id: "key", label: "Key idea", group: "Concept", Component: KeyIdeaSlide },
  { id: "process", label: "Inference process", group: "How it works", Component: ProcessSlide },
  { id: "math", label: "Math intuition", group: "How it works", Component: MathSlide },
  { id: "demo", label: "Playground", group: "Demo", Component: PlaygroundSlide },
  { id: "innovation", label: "Innovations", group: "Impact", Component: InnovationSlide },
  { id: "performance", label: "Performance", group: "Impact", Component: PerformanceSlide },
  { id: "limitations", label: "Limitations", group: "Impact", Component: LimitationsSlide },
  { id: "conclusion", label: "Conclusion", group: "Outro", Component: ConclusionSlide },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const total = SLIDES.length;
  const current = SLIDES[index];

  const goNext = useCallback(() => {
    setIndex((prev) => Math.min(prev + 1, total - 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement) {
        const tag = event.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
      }
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Home") {
        setIndex(0);
      } else if (event.key === "End") {
        setIndex(total - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev, total]);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen();
    }
  }, []);

  const Component = current.Component;

  const progress = useMemo(() => ((index + 1) / total) * 100, [index, total]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#fdfbf6]">
      <Header
        current={index}
        total={total}
        label={current.label}
        group={current.group}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <main className="relative flex flex-1 items-center px-4 pb-32 pt-8 sm:px-8 sm:pt-12">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-dots opacity-40" />
        <AnimatePresence mode="wait">
          <div key={current.id} className="w-full">
            <Component />
          </div>
        </AnimatePresence>
      </main>

      <Footer
        index={index}
        total={total}
        progress={progress}
        slides={SLIDES}
        onSelect={setIndex}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}

function Header({
  current,
  total,
  label,
  group,
  isFullscreen,
  onToggleFullscreen,
}: {
  current: number;
  total: number;
  label: string;
  group: string;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-navy-100 bg-[#fdfbf6]/85 backdrop-blur">
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-700 text-sun-300 shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </span>
          <div className="hidden flex-col leading-none sm:flex">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy-400">
              Speculative Decoding
            </span>
            <span className="text-sm font-extrabold text-navy-700">Presentation</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-navy-500">
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="rounded-full border border-navy-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-navy-600 transition hover:bg-navy-50"
            aria-pressed={isFullscreen}
          >
            {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          </button>
          <span className="hidden rounded-full bg-navy-100 px-2.5 py-1 font-semibold uppercase tracking-[0.15em] text-navy-500 sm:inline-block">
            {group}
          </span>
          <span className="hidden font-semibold text-navy-700 md:inline-block">{label}</span>
          <span className="rounded-full bg-navy-700 px-3 py-1 font-mono text-[11px] font-semibold text-sun-300">
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </header>
  );
}

interface FooterProps {
  index: number;
  total: number;
  progress: number;
  slides: SlideMeta[];
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

function Footer({ index, total, progress, slides, onSelect, onPrev, onNext }: FooterProps) {
  const atStart = index === 0;
  const atEnd = index === total - 1;

  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-100 bg-[#fdfbf6]/95 backdrop-blur">
      <div className="h-1 w-full bg-navy-100">
        <div
          className="h-full bg-teal-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <button
          type="button"
          onClick={onPrev}
          disabled={atStart}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-navy-200 bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-navy-700 transition hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="hidden items-center gap-1.5 md:flex">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelect(idx)}
              title={slide.label}
              className={`h-2.5 rounded-full transition-all ${
                idx === index
                  ? "w-8 bg-navy-700"
                  : idx < index
                  ? "w-2.5 bg-teal-400"
                  : "w-2.5 bg-navy-200 hover:bg-navy-300"
              }`}
              aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={atEnd}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-3 py-2 text-xs font-bold uppercase tracking-wider text-sun-300 transition hover:bg-navy-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
        >
          <span className="hidden sm:inline">Next</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
