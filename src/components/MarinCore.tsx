import { Reveal } from "./Reveal";
import { marinCore, MARINCORE_URL } from "@/content/site";

export const MarinCore = () => (
  <section id="marin-core" className="py-16 md:py-24">
    <div className="container">
      <Reveal>
        <div className="relative overflow-hidden rounded-lg border border-[#FACC15]/25 bg-painel p-8 text-center md:p-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(250,204,21,0.10)_0%,transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="op-label">PRODUTO://MARIN-CORE</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              {marinCore.title} <span className="text-[#FACC15]">{marinCore.titleHighlight}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-neblina">{marinCore.description}</p>

            <a
              href={MARINCORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#FACC15] px-7 py-4 text-base font-semibold text-[#0a0a0a] transition-transform duration-micro ease-marin hover:scale-[1.02] active:scale-[0.98]"
            >
              {marinCore.cta}
              <span aria-hidden="true">→</span>
            </a>

            <div className="mt-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-neblina">
                {marinCore.recommended}
              </p>
              <div className="mt-3 inline-flex items-center gap-3 rounded-lg border border-[#D97757]/40 bg-tinta/60 px-5 py-3">
                <span className="font-display text-lg font-semibold">Claude</span>
                <span className="text-sm text-neblina">{marinCore.claudeSubtitle}</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
