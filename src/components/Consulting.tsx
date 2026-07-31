import { Reveal } from "./Reveal";
import { consultingSection, consultingItems, buildWhatsAppLink } from "@/content/site";
import { track } from "@/lib/track";

export const Consulting = () => (
  <section id="consultoria" className="py-16 md:py-24">
    <div className="container">
      <Reveal className="max-w-2xl">
        <p className="op-label">{consultingSection.label}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {consultingSection.title}{" "}
          <span className="text-sinal">{consultingSection.titleHighlight}</span>
        </h2>
        <p className="mt-4 text-neblina">{consultingSection.description}</p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {consultingItems.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 0.08}>
            <div className="flex h-full flex-col rounded-lg border border-linha bg-painel p-6 transition-all duration-micro ease-marin hover:-translate-y-1 hover:border-sinal/50">
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-neblina">{item.description}</p>
              <ul className="mt-4 space-y-1.5">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-neblina">
                    <span className="h-1 w-1 rounded-full bg-sinal" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 grid items-center gap-8 rounded-lg border border-linha bg-painel p-6 md:p-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="font-display text-2xl font-semibold">{consultingSection.benefitsTitle}</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {consultingSection.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-neblina">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sinal" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center lg:text-right">
            <p className="mb-5 text-sm text-neblina">{consultingSection.benefitsDescription}</p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("Contact", "Consultoria CTA")}
              className="inline-flex items-center gap-3 rounded-lg bg-sinal px-6 py-3.5 font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.02] active:scale-[0.98]"
            >
              {consultingSection.cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
