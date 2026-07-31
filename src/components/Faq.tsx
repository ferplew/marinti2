import { Reveal } from "./Reveal";
import { faqSection, faqs } from "@/content/site";

/** FAQ com <details> nativo: acessível por teclado sem JS extra. */
export const Faq = () => (
  <section id="faq" className="py-16 md:py-24">
    <div className="container">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="op-label">{faqSection.label}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {faqSection.title} <span className="text-sinal">{faqSection.titleHighlight}</span>
        </h2>
        <p className="mt-4 text-neblina">{faqSection.description}</p>
      </Reveal>

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={i * 0.05}>
            <details className="group rounded-lg border border-linha bg-painel open:border-sinal/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="font-mono text-sinal transition-transform duration-micro ease-marin group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-5 text-sm leading-relaxed text-neblina">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>

    {/* FAQPage JSON-LD gerado do mesmo conteúdo exibido */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      }}
    />
  </section>
);
