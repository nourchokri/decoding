import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import type { DecodeMode } from "../types";

interface ControlPanelProps {
  mode: DecodeMode;
  batchSize: number;
  speed: number;
  isGenerating: boolean;
  onModeChange: (mode: DecodeMode) => void;
  onBatchSizeChange: (value: number) => void;
  onSpeedChange: (value: number) => void;
}

const BATCH_MIN = 1;
const BATCH_MAX = 5;
const SPEED_MIN = 1;
const SPEED_MAX = 3;

function progressVar(value: number, min: number, max: number) {
  const ratio = ((value - min) / (max - min)) * 100;
  return { "--progress": `${ratio}%` } as CSSProperties;
}

export function ControlPanel({
  mode,
  batchSize,
  speed,
  isGenerating,
  onModeChange,
  onBatchSizeChange,
  onSpeedChange,
}: ControlPanelProps) {
  return (
    <section className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-400 text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </span>
          <h2 className="text-base font-extrabold uppercase tracking-wider text-navy-700">
            Controls
          </h2>
        </div>
        <span
          className="cursor-help text-xs font-medium text-navy-400 underline decoration-dotted underline-offset-2"
          title="Speculative decoding generates multiple tokens with a small draft model and verifies them in parallel with the larger target model."
        >
          What is this?
        </span>
      </div>

      <div className="space-y-6">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">
            Decoding mode
          </p>
          <div className="relative grid grid-cols-2 rounded-xl border-2 border-navy-100 bg-navy-50 p-1">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-y-1 w-[calc(50%-4px)] rounded-lg bg-navy-700 shadow-sm"
              style={{
                left: mode === "normal" ? 4 : "calc(50%)",
              }}
            />
            <button
              type="button"
              onClick={() => onModeChange("normal")}
              disabled={isGenerating}
              className={`relative z-10 rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wider transition disabled:cursor-not-allowed ${
                mode === "normal" ? "text-sun-300" : "text-navy-500 hover:text-navy-700"
              }`}
            >
              Normal
            </button>
            <button
              type="button"
              onClick={() => onModeChange("speculative")}
              disabled={isGenerating}
              className={`relative z-10 rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wider transition disabled:cursor-not-allowed ${
                mode === "speculative"
                  ? "text-sun-300"
                  : "text-navy-500 hover:text-navy-700"
              }`}
            >
              Speculative
            </button>
          </div>
          <p className="mt-2 text-xs text-navy-500">
            {mode === "normal"
              ? "One token generated and emitted at a time."
              : "Draft proposes k tokens, target verifies them at once."}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label
              htmlFor="batch-size"
              className="text-sm font-semibold uppercase tracking-wider text-navy-600"
            >
              Batch size <span className="text-navy-300">(k)</span>
            </label>
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-700">
              {batchSize}
            </span>
          </div>
          <input
            id="batch-size"
            type="range"
            className="range-slider"
            min={BATCH_MIN}
            max={BATCH_MAX}
            step={1}
            value={batchSize}
            onChange={(event) => onBatchSizeChange(Number(event.target.value))}
            disabled={isGenerating || mode === "normal"}
            style={progressVar(batchSize, BATCH_MIN, BATCH_MAX)}
          />
          <div className="mt-1 flex justify-between text-[10px] font-medium text-navy-300">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
          <p className="mt-1 text-xs text-navy-500">
            {mode === "normal"
              ? "Only used when speculative mode is enabled."
              : `Draft proposes ${batchSize} token${batchSize === 1 ? "" : "s"} per step.`}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label
              htmlFor="speed"
              className="text-sm font-semibold uppercase tracking-wider text-navy-600"
            >
              Animation speed
            </label>
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-700">
              {speed.toFixed(1)}x
            </span>
          </div>
          <input
            id="speed"
            type="range"
            className="range-slider"
            min={SPEED_MIN}
            max={SPEED_MAX}
            step={0.5}
            value={speed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
            disabled={isGenerating}
            style={progressVar(speed, SPEED_MIN, SPEED_MAX)}
          />
          <div className="mt-1 flex justify-between text-[10px] font-medium text-navy-300">
            <span>1x</span>
            <span>1.5x</span>
            <span>2x</span>
            <span>2.5x</span>
            <span>3x</span>
          </div>
        </div>
      </div>
    </section>
  );
}
