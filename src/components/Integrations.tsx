import { Reveal } from "./Reveal";
import { integrationsSection, integrationCategories } from "@/content/site";
import type { Integration } from "@/content/site";

const logos = import.meta.glob<{ default: string }>("../assets/brands/*", { eager: true });

const logoSrc = (file: string) => logos[`../assets/brands/${file}`]?.default ?? "";

/**
 * Seção-assinatura em papel: cada integração é uma "etiqueta de envio"
 * branca. Os logos mantêm as cores originais porque vivem sobre a etiqueta,
 * não sobre o fundo escuro do site.
 */
const LabelCard = ({ item }: { item: Integration }) => (
  <div
    tabIndex={0}
    className="group relative flex h-24 items-center justify-center rounded-md border border-grafite/15 bg-cartao px-4 shadow-sm transition-transform duration-micro ease-marin hover:-translate-y-1 hover:shadow-md focus-visible:-translate-y-1"
  >
    {/* Picote de etiqueta */}
    <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-grafite/15 bg-papel" aria-hidden="true" />
    <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-grafite/15 bg-papel" aria-hidden="true" />

    <img
      src={logoSrc(item.file)}
      alt={`Logo ${item.name}`}
      width={240}
      height={80}
      loading="lazy"
      decoding="async"
      className={`${item.big ? "max-h-[4.5rem]" : "max-h-10"} w-auto max-w-[85%] object-contain`}
    />

    {/* Hover: o que a Marin TI faz nessa integração */}
    <div
      role="tooltip"
      className="pointer-events-none absolute inset-x-1 bottom-1 z-10 translate-y-1 rounded bg-tinta px-3 py-2 text-center text-[11px] leading-snug text-gelo opacity-0 transition-all duration-micro ease-marin group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
    >
      {item.hover}
    </div>
  </div>
);

export const Integrations = () => (
  <section id="integracoes" className="on-paper bg-papel py-16 text-grafite md:py-24">
    <div className="container">
      <Reveal>
        <p className="op-label-paper">{integrationsSection.label}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-tinta md:text-5xl">
          {integrationsSection.title}{" "}
          <span className="bg-sinal px-2 text-tinta">{integrationsSection.titleHighlight}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-grafite/80">{integrationsSection.description}</p>
      </Reveal>

      <div className="mt-12 space-y-12">
        {integrationCategories.map((category, ci) => (
          <Reveal key={category.key} delay={ci * 0.08}>
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-grafite/15 pb-2">
              <h3 className="font-display text-xl font-semibold text-tinta">{category.title}</h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-grafite/50">
                {category.code}
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {category.items.map((item) => (
                <li key={item.name}>
                  <LabelCard item={item} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
