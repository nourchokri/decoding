import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ControlPanel } from "../components/ControlPanel";
import { OutputBox } from "../components/OutputBox";
import { TokenList } from "../components/TokenList";
import type { DecodeMode, TokenRecord } from "../types";

const DEFAULT_PROMPT = "The future of AI is";

const TARGET_CONTINUATION = [
  "bright",
  "and",
  "full",
  "of",
  "possibilities",
  "shaped",
  "by",
  "responsible",
  "innovation",
  "that",
  "benefits",
  "all",
  "of",
  "humanity",
];

const DRAFT_ALTERNATIVES: Record<string, string> = {
  bright: "uncertain",
  and: "but",
  full: "filled",
  of: "with",
  possibilities: "challenges",
  shaped: "driven",
  by: "through",
  responsible: "rapid",
  innovation: "automation",
  that: "which",
  benefits: "transforms",
  all: "much",
  humanity: "society",
};

const ACCEPTANCE_RATE = 0.7;
const TOTAL_TARGET_TOKENS = TARGET_CONTINUATION.length;

interface RunStats {
  cycles: number;
  drafted: number;
  accepted: number;
  rejected: number;
  discarded: number;
}

const EMPTY_STATS: RunStats = {
  cycles: 0,
  drafted: 0,
  accepted: 0,
  rejected: 0,
  discarded: 0,
};

type GenerationStatus =
  | { kind: "idle" }
  | { kind: "drafting"; step: number; size: number }
  | { kind: "verifying"; step: number; index: number; size: number }
  | { kind: "correcting"; step: number }
  | { kind: "done" };

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function draftPropose(targetWord: string): { proposed: string; matches: boolean } {
  const matches = Math.random() < ACCEPTANCE_RATE;
  const proposed = matches ? targetWord : DRAFT_ALTERNATIVES[targetWord] ?? "the";
  return { proposed, matches };
}

interface AppliedSettings {
  mode: DecodeMode;
  batchSize: number;
}

export function PlaygroundSlide() {
  const runIdRef = useRef(0);
  const speedRef = useRef(1.5);
  const batchSizeRef = useRef(3);
  const modeRef = useRef<DecodeMode>("speculative");

  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [mode, setMode] = useState<DecodeMode>("speculative");
  const [batchSize, setBatchSize] = useState(3);
  const [speed, setSpeed] = useState(1.5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [tokens, setTokens] = useState<TokenRecord[]>([]);
  const [stats, setStats] = useState<RunStats>(EMPTY_STATS);
  const [status, setStatus] = useState<GenerationStatus>({ kind: "idle" });
  const [appliedSettings, setAppliedSettings] = useState<AppliedSettings | null>(null);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);
  useEffect(() => {
    batchSizeRef.current = batchSize;
  }, [batchSize]);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const finalContinuation = useMemo(
    () =>
      tokens
        .filter(
          (token) =>
            token.status === "accepted" ||
            (token.status === "rejected" && token.correctedText),
        )
        .map((token) =>
          token.status === "accepted" ? token.text : token.correctedText ?? token.text,
        ),
    [tokens],
  );

  const settingsChanged = useMemo(() => {
    if (!appliedSettings) return false;
    if (appliedSettings.mode !== mode) return true;
    if (appliedSettings.mode === "speculative" && appliedSettings.batchSize !== batchSize)
      return true;
    return false;
  }, [appliedSettings, mode, batchSize]);

  const realSpeedup = useMemo(() => {
    if (stats.cycles === 0) return 0;
    return Number((TOTAL_TARGET_TOKENS / stats.cycles).toFixed(2));
  }, [stats.cycles]);

  const handleGenerate = async () => {
    runIdRef.current += 1;
    const currentRunId = runIdRef.current;
    const lockedMode = mode;
    const lockedBatchSize = batchSize;

    setIsGenerating(true);
    setTokens([]);
    setStats(EMPTY_STATS);
    setStatus({ kind: "idle" });
    setAppliedSettings({ mode: lockedMode, batchSize: lockedBatchSize });

    if (lockedMode === "normal") {
      await runNormal(currentRunId);
    } else {
      await runSpeculative(currentRunId);
    }

    if (runIdRef.current === currentRunId) {
      setIsGenerating(false);
      setStatus({ kind: "done" });
    }
  };

  const handleReset = () => {
    runIdRef.current += 1;
    setIsGenerating(false);
    setTokens([]);
    setStats(EMPTY_STATS);
    setStatus({ kind: "idle" });
    setAppliedSettings(null);
  };

  const runNormal = async (runId: number) => {
    let nextId = 0;
    for (let pos = 0; pos < TARGET_CONTINUATION.length; pos += 1) {
      if (runIdRef.current !== runId) return;

      const word = TARGET_CONTINUATION[pos];
      const tokenId = nextId;
      nextId += 1;

      setStatus({ kind: "drafting", step: pos + 1, size: 1 });
      setStats((prev) => ({ ...prev, drafted: prev.drafted + 1 }));

      setTokens((prev) => [
        ...prev,
        { id: tokenId, text: word, status: "pending", batchIndex: pos },
      ]);
      await sleep(480 / speedRef.current);
      if (runIdRef.current !== runId) return;

      setStatus({ kind: "verifying", step: pos + 1, index: 1, size: 1 });
      setTokens((prev) =>
        prev.map((item) => (item.id === tokenId ? { ...item, status: "accepted" } : item)),
      );
      setStats((prev) => ({
        ...prev,
        accepted: prev.accepted + 1,
        cycles: prev.cycles + 1,
      }));
      await sleep(220 / speedRef.current);
    }
  };

  const runSpeculative = async (runId: number) => {
    let pos = 0;
    let nextId = 0;
    let batchIndex = 0;

    while (pos < TARGET_CONTINUATION.length && runIdRef.current === runId) {
      const remaining = TARGET_CONTINUATION.length - pos;
      const currentBatchSize = Math.min(batchSizeRef.current, remaining);

      const proposals: { id: number; matches: boolean; targetWord: string }[] = [];

      setStatus({ kind: "drafting", step: batchIndex + 1, size: currentBatchSize });

      for (let i = 0; i < currentBatchSize; i += 1) {
        if (runIdRef.current !== runId) return;
        const targetWord = TARGET_CONTINUATION[pos + i];
        const { proposed, matches } = draftPropose(targetWord);
        const tokenId = nextId;
        nextId += 1;

        proposals.push({ id: tokenId, matches, targetWord });
        setTokens((prev) => [
          ...prev,
          { id: tokenId, text: proposed, status: "pending", batchIndex },
        ]);
        setStats((prev) => ({ ...prev, drafted: prev.drafted + 1 }));
        await sleep(170 / speedRef.current);
      }

      let firstRejectionIdx = -1;
      for (let i = 0; i < proposals.length; i += 1) {
        if (runIdRef.current !== runId) return;
        setStatus({
          kind: "verifying",
          step: batchIndex + 1,
          index: i + 1,
          size: proposals.length,
        });
        await sleep(230 / speedRef.current);

        const proposal = proposals[i];
        if (proposal.matches) {
          setTokens((prev) =>
            prev.map((item) =>
              item.id === proposal.id ? { ...item, status: "accepted" } : item,
            ),
          );
          setStats((prev) => ({ ...prev, accepted: prev.accepted + 1 }));
        } else {
          setTokens((prev) =>
            prev.map((item) =>
              item.id === proposal.id ? { ...item, status: "rejected" } : item,
            ),
          );
          setStats((prev) => ({ ...prev, rejected: prev.rejected + 1 }));
          setStatus({ kind: "correcting", step: batchIndex + 1 });
          await sleep(280 / speedRef.current);
          if (runIdRef.current !== runId) return;

          setTokens((prev) =>
            prev.map((item) =>
              item.id === proposal.id
                ? { ...item, correctedText: proposal.targetWord }
                : item,
            ),
          );

          firstRejectionIdx = i;
          const discarded = proposals.slice(i + 1);
          if (discarded.length > 0) {
            await sleep(160 / speedRef.current);
            if (runIdRef.current !== runId) return;
            const discardedIds = discarded.map((p) => p.id);
            setTokens((prev) => prev.filter((item) => !discardedIds.includes(item.id)));
            setStats((prev) => ({ ...prev, discarded: prev.discarded + discarded.length }));
          }
          break;
        }
      }

      const advancedBy =
        firstRejectionIdx === -1 ? proposals.length : firstRejectionIdx + 1;
      pos += advancedBy;
      batchIndex += 1;
      setStats((prev) => ({ ...prev, cycles: prev.cycles + 1 }));
      await sleep(200 / speedRef.current);
    }
  };

  const statusLabel = (() => {
    if (status.kind === "drafting") {
      return mode === "normal"
        ? `Generating token ${status.step}`
        : `Drafting batch ${status.step} (${status.size} tokens)`;
    }
    if (status.kind === "verifying") {
      return `Verifying ${status.index}/${status.size} (batch ${status.step})`;
    }
    if (status.kind === "correcting") {
      return `Target model correcting batch ${status.step}`;
    }
    if (status.kind === "done") {
      return "Done";
    }
    return "Idle";
  })();

  const statusColor = (() => {
    if (status.kind === "drafting") return "bg-teal-100 text-teal-700";
    if (status.kind === "verifying") return "bg-sun-100 text-navy-700";
    if (status.kind === "correcting") return "bg-rose-100 text-rose-700";
    if (status.kind === "done") return "bg-teal-100 text-teal-700";
    return "bg-navy-100 text-navy-500";
  })();

  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="accent-bar bg-teal-400" />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
          07 · Live demo
        </p>
      </div>

      <h1 className="text-3xl font-extrabold uppercase tracking-tight text-navy-700 sm:text-4xl md:text-5xl">
        Speculative Decoding <span className="text-teal-500">Playground</span>
      </h1>
      <p className="mt-3 max-w-2xl text-base text-navy-500 sm:text-lg">
        Type a prompt, choose your mode and batch size, then press Generate to watch the draft
        and target models in action.
      </p>

      <section className="mt-8 card p-6">
        <label
          htmlFor="prompt"
          className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400"
        >
          Prompt
        </label>
        <div className="mt-2 grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            className="min-h-[88px] resize-none rounded-xl border-2 border-navy-100 bg-white px-4 py-3 text-base leading-relaxed outline-none transition placeholder:text-navy-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
            placeholder="The future of AI is"
            disabled={isGenerating}
          />
          <motion.button
            type="button"
            onClick={() => void handleGenerate()}
            disabled={isGenerating}
            animate={settingsChanged ? { scale: [1, 1.04, 1] } : { scale: 1 }}
            transition={
              settingsChanged ? { duration: 1.4, repeat: Infinity } : { duration: 0.2 }
            }
            className={`inline-flex h-fit items-center justify-center gap-2 rounded-xl bg-navy-700 px-6 py-3 text-sm font-bold uppercase tracking-wider text-sun-300 shadow-md transition hover:bg-navy-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-navy-300 ${
              settingsChanged ? "ring-4 ring-sun-200" : ""
            }`}
          >
            {isGenerating ? (
              <>
                <span className="h-2 w-2 animate-pulse rounded-full bg-sun-300" />
                Running
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                {settingsChanged ? "Re-run" : "Generate"}
              </>
            )}
          </motion.button>
          <button
            type="button"
            onClick={handleReset}
            disabled={isGenerating || tokens.length === 0}
            className="inline-flex h-fit items-center justify-center rounded-xl border-2 border-navy-200 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-wider text-navy-600 transition hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Reset
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <motion.span
            layout
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${statusColor}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {statusLabel}
          </motion.span>

          {settingsChanged ? (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-sun-100 px-3 py-1 font-semibold text-navy-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3 w-3"
              >
                <path d="M21 12a9 9 0 11-3-6.7L21 8" />
                <polyline points="21 3 21 8 16 8" />
              </svg>
              Settings changed — re-run to apply
            </motion.span>
          ) : null}

          <span className="text-navy-400">
            Mode: <span className="font-semibold text-navy-700">{mode}</span>
          </span>
          {mode === "speculative" ? (
            <span className="text-navy-400">
              · k = <span className="font-semibold text-navy-700">{batchSize}</span>
            </span>
          ) : null}
          <span className="text-navy-400">
            · speed{" "}
            <span className="font-semibold text-navy-700">{speed.toFixed(1)}x</span>
          </span>
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <TokenList
          title="Draft Model"
          subtitle={
            mode === "normal"
              ? "Inactive in normal decoding."
              : `Proposes ${batchSize} token${batchSize === 1 ? "" : "s"} per step.`
          }
          tokens={tokens}
          kind="draft"
          mode={mode}
          accent="teal"
        />
        <TokenList
          title="Target Model"
          subtitle={
            mode === "normal"
              ? "Generates one token at a time."
              : "Verifies drafts and corrects rejections."
          }
          tokens={tokens}
          kind="target"
          mode={mode}
          accent="navy"
        />
        <OutputBox prompt={prompt} tokens={tokens} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <ControlPanel
          mode={mode}
          batchSize={batchSize}
          speed={speed}
          isGenerating={isGenerating}
          onModeChange={setMode}
          onBatchSizeChange={setBatchSize}
          onSpeedChange={setSpeed}
        />

        <section className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-sun-400 text-navy-700">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  className="h-5 w-5"
                >
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </span>
              <h2 className="text-base font-extrabold uppercase tracking-wider text-navy-700">
                Run Stats
              </h2>
            </div>
            {appliedSettings ? (
              <span className="rounded-md bg-navy-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-navy-500">
                {appliedSettings.mode}
                {appliedSettings.mode === "speculative"
                  ? ` · k=${appliedSettings.batchSize}`
                  : ""}
              </span>
            ) : null}
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <StatCard label="Cycles" value={String(stats.cycles)} tone="navy" hint="Round-trips" />
            <StatCard
              label="Speedup"
              value={stats.cycles ? `${realSpeedup}x` : "—"}
              tone="teal"
              hint={`${TOTAL_TARGET_TOKENS} ÷ cycles`}
            />
            <StatCard
              label="Drafts proposed"
              value={String(stats.drafted)}
              tone="muted"
              hint="Including discards"
            />
            <StatCard
              label="Drafts wasted"
              value={String(stats.discarded)}
              tone="rose"
              hint="After rejection"
            />
            <StatCard label="Accepted" value={String(stats.accepted)} tone="teal" />
            <StatCard label="Rejected" value={String(stats.rejected)} tone="rose" />
          </dl>

          <div className="mt-4 rounded-xl bg-navy-700 p-3 text-xs text-white/85">
            <span className="font-semibold uppercase tracking-wider text-sun-300">
              Continuation:
            </span>{" "}
            {finalContinuation.length === 0 ? (
              <span className="text-white/50">…</span>
            ) : (
              <span>{finalContinuation.join(" ")}</span>
            )}
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-navy-400">
            Higher <span className="font-semibold text-navy-700">k</span> = fewer cycles, but
            more wasted drafts when the target rejects early.
          </p>
        </section>
      </div>
    </section>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  tone: "teal" | "navy" | "rose" | "muted";
  hint?: string;
}

const toneStyles: Record<StatCardProps["tone"], string> = {
  teal: "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
  navy: "bg-navy-700 text-white",
  rose: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
  muted: "bg-navy-50 text-navy-700 ring-1 ring-navy-100",
};

function StatCard({ label, value, tone, hint }: StatCardProps) {
  return (
    <div className={`rounded-xl px-3 py-3 ${toneStyles[tone]}`}>
      <p
        className={`text-[10px] font-semibold uppercase tracking-[0.15em] ${
          tone === "navy" ? "text-sun-300" : "opacity-75"
        }`}
      >
        {label}
      </p>
      <p className="mt-1 text-xl font-extrabold leading-none">{value}</p>
      {hint ? (
        <p
          className={`mt-1.5 text-[10px] ${
            tone === "navy" ? "text-white/70" : "opacity-70"
          }`}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
