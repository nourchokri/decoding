import { AnimatePresence, motion } from "framer-motion";
import type { DecodeMode, TokenRecord } from "../types";

type Accent = "teal" | "navy";

interface TokenListProps {
  title: string;
  subtitle: string;
  tokens: TokenRecord[];
  kind: "draft" | "target";
  mode: DecodeMode;
  accent: Accent;
}

const accentStyles: Record<Accent, { iconBg: string; iconColor: string }> = {
  teal: { iconBg: "bg-teal-400", iconColor: "text-white" },
  navy: { iconBg: "bg-navy-700", iconColor: "text-sun-300" },
};

function getDraftStyle(token: TokenRecord) {
  if (token.status === "accepted")
    return "border-teal-300 bg-teal-50 text-navy-700";
  if (token.status === "rejected")
    return "border-rose-300 bg-rose-50 text-rose-700";
  return "border-navy-100 bg-navy-50 text-navy-600";
}

function getTargetStyle(token: TokenRecord) {
  if (token.status === "accepted")
    return "border-teal-300 bg-teal-50 text-navy-700";
  if (token.status === "rejected")
    return "border-rose-300 bg-rose-50 text-rose-700";
  return "border-dashed border-navy-200 bg-white text-navy-400";
}

function StatusBadge({ status }: { status: TokenRecord["status"] }) {
  if (status === "accepted") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-teal-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-2.5 w-2.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        OK
      </span>
    );
  }
  if (status === "rejected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-2.5 w-2.5"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
        Reject
      </span>
    );
  }
  return (
    <span className="rounded-md bg-navy-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-400">
      …
    </span>
  );
}

function HeaderIcon({ kind, accent }: { kind: "draft" | "target"; accent: Accent }) {
  const styles = accentStyles[accent];
  return (
    <span className={`grid h-9 w-9 place-items-center rounded-xl ${styles.iconBg}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-5 w-5 ${styles.iconColor}`}
      >
        {kind === "draft" ? (
          <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        ) : (
          <>
            <path d="M9 12l2 2 4-4" />
            <circle cx="12" cy="12" r="9" />
          </>
        )}
      </svg>
    </span>
  );
}

function groupBatches(tokens: TokenRecord[]) {
  const groups: TokenRecord[][] = [];
  for (const token of tokens) {
    const last = groups[groups.length - 1];
    if (!last || last[0].batchIndex !== token.batchIndex) {
      groups.push([token]);
    } else {
      last.push(token);
    }
  }
  return groups;
}

export function TokenList({
  title,
  subtitle,
  tokens,
  kind,
  mode,
  accent,
}: TokenListProps) {
  const showDraftIdleForNormal = kind === "draft" && mode === "normal";
  const groups = groupBatches(tokens);

  return (
    <section className="card flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <HeaderIcon kind={kind} accent={accent} />
          <div>
            <h3 className="text-base font-extrabold uppercase tracking-wider text-navy-700">
              {title}
            </h3>
            <p className="mt-0.5 text-xs text-navy-500">{subtitle}</p>
          </div>
        </div>
        {mode === "speculative" && tokens.length > 0 ? (
          <span className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-semibold text-navy-500">
            {groups.length} {groups.length === 1 ? "batch" : "batches"}
          </span>
        ) : null}
      </div>

      <div className="scroll-soft mt-4 min-h-32 flex-1 space-y-3 overflow-auto pr-1">
        {showDraftIdleForNormal ? (
          <div className="grid h-full place-items-center rounded-xl border-2 border-dashed border-navy-100 bg-navy-50/60 p-6 text-center">
            <p className="text-xs text-navy-400">
              Draft model is unused in normal decoding.
            </p>
          </div>
        ) : groups.length === 0 ? (
          <div className="grid h-full place-items-center rounded-xl border-2 border-dashed border-navy-100 bg-navy-50/60 p-6 text-center">
            <p className="text-xs text-navy-400">
              {kind === "draft"
                ? "Click Generate to draft tokens."
                : "Verification will appear here."}
            </p>
          </div>
        ) : (
          groups.map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-1.5">
              {mode === "speculative" ? (
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy-300">
                  Step {group[0].batchIndex + 1}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {group.map((token) => (
                    <motion.div
                      key={token.id}
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.94 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={`inline-flex items-center gap-2 rounded-lg border-2 px-2.5 py-1.5 text-sm font-medium ${
                        kind === "draft" ? getDraftStyle(token) : getTargetStyle(token)
                      }`}
                    >
                      {kind === "draft" ? (
                        <span
                          className={
                            token.status === "rejected"
                              ? "line-through opacity-80"
                              : undefined
                          }
                        >
                          {token.text}
                        </span>
                      ) : token.status === "rejected" ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="line-through opacity-70">{token.text}</span>
                          {token.correctedText ? (
                            <>
                              <span className="text-rose-400">→</span>
                              <span className="rounded-md bg-teal-400 px-1.5 py-0.5 text-white">
                                {token.correctedText}
                              </span>
                            </>
                          ) : (
                            <motion.span
                              initial={{ opacity: 0.4 }}
                              animate={{ opacity: 1 }}
                              transition={{
                                repeat: Infinity,
                                repeatType: "reverse",
                                duration: 0.6,
                              }}
                              className="text-rose-500"
                            >
                              …
                            </motion.span>
                          )}
                        </span>
                      ) : (
                        <span>{token.text}</span>
                      )}
                      <StatusBadge status={token.status} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
