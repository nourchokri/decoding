import { motion } from "framer-motion";

export function TitleSlide() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="accent-bar bg-sun-400" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
            Inference optimization · 2026
          </p>
        </div>

        <h1 className="text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-navy-700 sm:text-7xl md:text-8xl">
          Speculative
          <br />
          <span className="text-teal-500">Decoding</span>
        </h1>

        <p className="mt-6 max-w-2xl text-xl text-navy-500 sm:text-2xl">
          A friendly walkthrough — and an interactive playground — of the inference trick that
          makes large language models <span className="font-semibold text-navy-700">2× to 5× faster</span>{" "}
          without sacrificing quality.
        </p>

        <div className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-navy-700 bg-white px-6 py-3.5 text-base font-semibold text-navy-700 shadow-sm">
          <kbd className="rounded-md bg-navy-700 px-2 py-0.5 text-xs text-sun-300">→</kbd>
          Use the arrows to navigate
          <kbd className="rounded-md bg-navy-700 px-2 py-0.5 text-xs text-sun-300">←</kbd>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex justify-center"
      >
        <div className="absolute -inset-6 -z-10 rounded-[40%] bg-teal-100 blur-2xl opacity-60" />
        <img
          src="/mascots/hero.png"
          alt="Robot mascot"
          className="w-80 max-w-full drop-shadow-[0_14px_36px_rgba(20,22,50,0.2)] sm:w-96 md:w-[420px]"
        />
      </motion.div>
    </section>
  );
}
