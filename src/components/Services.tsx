import { Reveal } from "./Reveal";
import {
  servicesSection,
  services,
  additionalServices,
  buildWhatsAppLink,
} from "@/content/site";
import { track } from "@/lib/track";

export const Services = () => (
  <section id="servicos" className="py-16 md:py-24">
    <div className="container">
      <Reveal className="max-w-2xl">
        <p className="op-label">{servicesSection.label}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {servicesSection.title}{" "}
          <span className="text-sinal">{servicesSection.titleHighlight}</span>
        </h2>
        <p className="mt-4 text-neblina">{servicesSection.description}</p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal
            key={service.title}
            delay={(i % 4) * 0.06}
            className={service.size === "lg" ? "lg:col-span-2" : ""}
          >
            <div className="group flex h-full flex-col rounded-lg border border-linha bg-painel p-6 transition-all duration-micro ease-marin hover:-translate-y-1 hover:border-sinal/50 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold md:text-2xl">{service.title}</h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-neblina/70">
                  svc-{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm text-neblina">{service.description}</p>

              <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full border border-linha bg-tinta/50 px-3 py-1 font-mono text-xs text-neblina"
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsAppLink(
                  `Olá, Fernando! Quero conversar sobre ${service.title.toLowerCase()}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("Contact", `Servico ${service.title}`)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sinal transition-transform duration-micro ease-marin group-hover:translate-x-1"
              >
                {servicesSection.ctaSpecialist} <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {additionalServices.map((service) => (
            <li
              key={service}
              className="rounded-md border border-linha bg-painel px-4 py-3 text-center text-sm text-neblina transition-colors duration-micro ease-marin hover:border-sinal/40 hover:text-gelo"
            >
              {service}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="mt-12 text-center">
        <a
          href={buildWhatsAppLink("Olá, Fernando! Quero uma proposta personalizada para a minha operação.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Contact", "Services CTA Proposta")}
          className="inline-flex items-center gap-3 rounded-lg bg-sinal px-7 py-4 text-base font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.02] active:scale-[0.98]"
        >
          {servicesSection.ctaProposal}
          <span aria-hidden="true">→</span>
        </a>
      </Reveal>
    </div>
  </section>
);
