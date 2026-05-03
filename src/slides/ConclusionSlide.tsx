import { motion } from "framer-motion";

export function ConclusionSlide() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="accent-bar bg-sun-400" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
            11 · Conclusion
          </p>
        </div>

        <h1 className="text-4xl font-extrabold uppercase leading-tight tracking-tight text-navy-700 sm:text-5xl md:text-6xl">
          The future is not just <span className="text-teal-500">better models</span>
          <br />
          but <span className="text-sun-500">smarter inference</span>.
        </h1>

        <div className="mt-8 space-y-4 text-lg text-navy-600">
          <p>
            Speculative decoding makes any LLM faster <em className="not-italic font-semibold">without</em>{" "}
            changing its weights or its predictions.
          </p>
          <p>
            It composes naturally with{" "}
            <span className="font-semibold text-navy-700">MoE</span>,{" "}
            <span className="font-semibold text-navy-700">quantization</span>,{" "}
            <span className="font-semibold text-navy-700">distillation</span>, and KV-cache tricks.
          </p>
        </div>

        <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-navy-700 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-sun-300 shadow-lg">
          Thank you
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex justify-center"
      >
        <div className="absolute -inset-6 -z-10 rounded-[40%] bg-sun-100 blur-2xl opacity-70" />
        <img
          src="/mascots/flying.png"
          alt="Flying robot"
          className="w-72 max-w-full drop-shadow-[0_10px_30px_rgba(20,22,50,0.18)]"
        />
      </motion.div>
    </section>
  );
}
