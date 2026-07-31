import { Reveal } from "./Reveal";
import { diagnosisSection, buildWhatsAppLink } from "@/content/site";
import { track } from "@/lib/track";

/**
 * A oferta central da página: o diagnóstico. Formatado como uma "ordem de
 * serviço" do painel — é o que a página inteira pede que o visitante faça.
 */
export const Diagnosis = () => (
  <section id="diagnostico" className="py-16 md:py-24">
    <div className="container">
      <Reveal>
        <div className="overflow-hidden rounded-lg border border-sinal/30 bg-painel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha bg-tinta/60 px-6 py-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-neblina">
              OS://DIAGNÓSTICO-DA-OPERAÇÃO
            </span>
            <span className="status-chip border-pendente/50 text-pendente">
              <span className="h-1.5 w-1.5 rounded-full bg-pendente animate-pulse-dot" aria-hidden="true" />
              aguardando seu pedido
            </span>
          </div>

          <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="op-label">{diagnosisSection.label}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                {diagnosisSection.title}{" "}
                <span className="text-sinal">{diagnosisSection.titleHighlight}</span>
              </h2>
              <p className="mt-4 max-w-xl text-neblina">{diagnosisSection.description}</p>

              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("Contact", "CTA Diagnostico Secao")}
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-sinal px-7 py-4 text-base font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.02] active:scale-[0.98]"
              >
                {diagnosisSection.cta}
                <span aria-hidden="true">→</span>
              </a>
              <p className="mt-3 text-sm text-neblina/80">{diagnosisSection.note}</p>
            </div>

            <ul className="space-y-3 self-center">
              {diagnosisSection.bullets.map((bullet, i) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-md border border-linha bg-tinta/50 px-4 py-3"
                >
                  <span className="mt-0.5 font-mono text-xs text-sinal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-gelo">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
