import { Reveal } from "./Reveal";
import { about } from "@/content/site";

export const About = () => (
  <section id="sobre" className="py-16 md:py-24">
    <div className="container grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
      <Reveal>
        <p className="op-label">{about.label}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {about.titleStart} <span className="text-sinal">{about.titleHighlight}</span>
        </h2>
        <div className="mt-6 space-y-4 text-neblina">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-3">
          {about.features.map((feature) => (
            <li
              key={feature}
              className="rounded-md border border-linha bg-painel px-4 py-2 text-sm text-gelo transition-colors duration-micro ease-marin hover:border-sinal/50"
            >
              {feature}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.12}>
        {/* Cartão-registro no vocabulário de painel: a ficha da operação */}
        <div className="rounded-lg border border-linha bg-painel p-6">
          <div className="flex items-center justify-between border-b border-linha pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-neblina">
              REGISTRO://MARIN-TI
            </span>
            <span className="status-chip border-sinal/40 text-sinal">
              <span className="h-1.5 w-1.5 rounded-full bg-sinal" aria-hidden="true" />
              em operação
            </span>
          </div>
          <dl className="mt-4 space-y-3 font-mono text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-neblina">Experiência</dt>
              <dd className="text-gelo">{about.yearsBadge} {about.yearsLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-neblina">Base</dt>
              <dd className="text-gelo">Americana, SP</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-neblina">Escopo</dt>
              <dd className="text-right text-gelo">site · loja · marketplace · ERP</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-neblina">Modelo</dt>
              <dd className="text-right text-gelo">projeto inteiro, sem repasse</dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </div>
  </section>
);
