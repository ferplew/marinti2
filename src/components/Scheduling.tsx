import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { schedulingSection, CALENDLY_URL } from "@/content/site";

/**
 * Widget do Calendly carregado só quando a seção se aproxima do viewport,
 * para não pesar no carregamento inicial.
 */
export const Scheduling = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    const link = document.createElement("link");
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      document.body.removeChild(script);
      document.head.removeChild(link);
    };
  }, [shouldLoad]);

  return (
    <section id="agendamento" className="py-16 md:py-24">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="op-label">{schedulingSection.label}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
            {schedulingSection.title}
          </h2>
          <p className="mt-4 text-neblina">{schedulingSection.description}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {schedulingSection.benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-linha bg-painel p-6">
                <h3 className="font-display text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm text-neblina">{benefit.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div
            ref={containerRef}
            className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-lg border border-linha bg-[#0a0a0a]"
          >
            {shouldLoad ? (
              <div
                className="calendly-inline-widget"
                data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&hide_landing_page_details=1&hide_event_type_details=1&hide_author=1&background_color=0a0a0a&text_color=e5e5e5&primary_color=2fbf71`}
                style={{ minWidth: "320px", height: "min(700px, 80vh)" }}
              />
            ) : (
              <div
                className="flex items-center justify-center font-mono text-sm text-neblina"
                style={{ height: "min(700px, 80vh)" }}
              >
                {schedulingSection.loadLabel}
              </div>
            )}
          </div>
          <p className="mt-4 text-center text-sm text-neblina/70">{schedulingSection.note}</p>
        </Reveal>
      </div>
    </section>
  );
};
