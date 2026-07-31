import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { hero, buildWhatsAppLink, tickerEvents } from "@/content/site";
import { track } from "@/lib/track";
import { EASE_MARIN } from "@/lib/reveal";
import { HeroFallback } from "./scene/HeroFallback";

const OperationScene = lazy(() => import("./scene/OperationScene"));

/** Canvas 3D só em telas largas e sem prefers-reduced-motion. */
const useHeroMedia = () => {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return { wide, canScene: wide && !reduced };
};

const Stat = ({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: EASE_MARIN, delay }}
    className="border-l border-linha pl-4 text-left"
  >
    <div className="font-mono text-2xl font-semibold text-gelo md:text-3xl">
      {value}
      {suffix}
    </div>
    <div className="mt-1 text-xs text-neblina md:text-sm">{label}</div>
  </motion.div>
);

export const Hero = () => {
  const { wide, canScene } = useHeroMedia();
  const reduced = useReducedMotion();

  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Cena 3D / fallback — à direita do texto, nunca bloqueia o LCP */}
      {wide && (
        <div
          className="pointer-events-none absolute inset-y-0 left-[42%] right-0"
          aria-hidden="true"
        >
          {canScene ? (
            <Suspense fallback={null}>
              <OperationScene />
            </Suspense>
          ) : (
            <div className="mx-auto h-full max-w-3xl opacity-40">
              <HeroFallback />
            </div>
          )}
        </div>
      )}
      {/* Proteção de legibilidade: gradiente horizontal atrás do texto + fade curto na base */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-tinta via-tinta/60 to-transparent md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-tinta to-transparent"
        aria-hidden="true"
      />

      <div className="container relative z-10 flex min-h-[92vh] flex-col justify-center pb-24 pt-32">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_MARIN }}
          className="op-label mb-6"
        >
          {hero.kicker}
        </motion.p>

        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_MARIN, delay: 0.05 }}
          className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
        >
          {hero.headline}{" "}
          <span className="text-sinal">{hero.headlineHighlight}</span>
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_MARIN, delay: 0.18 }}
          className="mt-6 max-w-2xl text-base text-neblina md:text-lg"
        >
          {hero.subheadline}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_MARIN, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("Contact", "CTA Hero Diagnostico")}
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-sinal px-7 py-4 text-base font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.02] active:scale-[0.98]"
          >
            {hero.ctaPrimary}
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center rounded-lg border border-linha px-7 py-4 text-base font-medium text-gelo transition-colors duration-micro ease-marin hover:border-sinal/60 hover:text-sinal"
          >
            {hero.ctaSecondary}
          </a>
        </motion.div>

        <div className="mt-16 grid max-w-xl grid-cols-3 gap-6">
          {hero.stats.map((stat, i) => (
            <Stat key={stat.label} {...stat} delay={0.45 + i * 0.12} />
          ))}
        </div>

        {/* Versão mobile do diagrama: em fluxo, abaixo do conteúdo */}
        {!wide && (
          <div className="mt-12 md:hidden" aria-hidden="true">
            <HeroFallback />
          </div>
        )}
      </div>

      {/* Ticker de eventos da operação — assinatura da faixa inferior do herói */}
      <div className="relative z-10 border-y border-linha bg-painel/60" aria-hidden="true">
        <div className="flex overflow-hidden">
          <div className={`flex shrink-0 gap-10 whitespace-nowrap py-2.5 pr-10 ${reduced ? "" : "animate-ticker-x"}`}>
            {[...tickerEvents, ...tickerEvents].map((event, i) => (
              <span key={i} className="font-mono text-[11px] uppercase tracking-wider text-neblina">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sinal align-middle" />
                {event}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
