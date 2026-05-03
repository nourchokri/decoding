import { AnimatePresence, motion } from "framer-motion";
import type { TokenRecord } from "../types";

interface OutputBoxProps {
  prompt: string;
  tokens: TokenRecord[];
}

export function OutputBox({ prompt, tokens }: OutputBoxProps) {
  const finalizedTokens = tokens.filter(
    (token) =>
      token.status === "accepted" || (token.status === "rejected" && token.correctedText),
  );

  const promptWords = prompt.trim().split(/\s+/).filter(Boolean);
  const hasOutput = promptWords.length > 0 || finalizedTokens.length > 0;

  return (
    <section className="card flex flex-col p-5">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-sun-400 text-navy-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </span>
        <div>
          <h3 className="text-base font-extrabold uppercase tracking-wider text-navy-700">
            Final Output
          </h3>
          <p className="mt-0.5 text-xs text-navy-500">
            Prompt + accepted and corrected tokens.
          </p>
        </div>
      </div>

      <div className="scroll-soft mt-4 min-h-32 flex-1 overflow-auto rounded-xl bg-navy-50 p-4 ring-1 ring-navy-100">
        <div className="flex flex-wrap gap-2">
          {!hasOutput ? (
            <p className="text-xs text-navy-400">
              Output will appear here as verification finishes.
            </p>
          ) : null}

          {promptWords.map((word, index) => (
            <span
              key={`prompt-${index}`}
              className="rounded-md bg-white px-2 py-1 text-sm text-navy-600 ring-1 ring-navy-100"
            >
              {word}
            </span>
          ))}

          <AnimatePresence>
            {finalizedTokens.map((token) => {
              const isAccepted = token.status === "accepted";
              const displayToken = isAccepted ? token.text : token.correctedText ?? token.text;

              return (
                <motion.span
                  key={`final-${token.id}`}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className={`rounded-md px-2 py-1 text-sm font-semibold ${
                    isAccepted
                      ? "bg-teal-400 text-white"
                      : "bg-teal-400 text-white ring-2 ring-rose-300"
                  }`}
                  title={isAccepted ? "Accepted draft token" : "Corrected by target model"}
                >
                  {displayToken}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-medium text-navy-400">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-white ring-1 ring-navy-200" /> Prompt
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-teal-400" /> Accepted
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-teal-400 ring-1 ring-rose-300" /> Corrected
        </span>
      </div>
    </section>
  );
}
