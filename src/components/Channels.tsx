import { Reveal } from "./Reveal";
import { channelsSection, channels, buildWhatsAppLink } from "@/content/site";
import { track } from "@/lib/track";

export const Channels = () => (
  <section id="canais" className="py-16 md:py-24">
    <div className="container">
      <Reveal className="max-w-2xl">
        <p className="op-label">{channelsSection.label}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {channelsSection.title}{" "}
          <span className="text-sinal">{channelsSection.titleHighlight}</span>
        </h2>
        <p className="mt-4 text-neblina">{channelsSection.description}</p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel, i) => (
          <Reveal key={channel.name} delay={(i % 3) * 0.08}>
            <a
              href={buildWhatsAppLink(
                `Olá, Fernando! Quero vender mais no ${channel.name}. Pode me ajudar?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("Contact", `Canal ${channel.name}`)}
              className="group flex h-full flex-col rounded-lg border border-linha bg-painel p-6 transition-all duration-micro ease-marin hover:-translate-y-1 hover:border-sinal/50"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold">{channel.name}</h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-neblina/70">
                  canal {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neblina">{channel.benefit}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-sinal transition-transform duration-micro ease-marin group-hover:translate-x-1">
                {channelsSection.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
