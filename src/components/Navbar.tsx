import logoMarin from "@/assets/logo-marin-bw.png";
import { buildWhatsAppLink } from "@/content/site";
import { track } from "@/lib/track";

const LINKS = [
  { label: "Integrações", href: "#integracoes" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-linha/70 bg-tinta/85 backdrop-blur-md">
    <nav className="container flex h-16 items-center justify-between" aria-label="Navegação principal">
      <a href="#inicio" className="flex items-center gap-3">
        <img
          src={logoMarin}
          alt="Marin TI"
          width={640}
          height={214}
          className="h-9 w-auto object-contain md:h-10"
        />
      </a>

      <div className="hidden items-center gap-8 md:flex">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-neblina transition-colors duration-micro ease-marin hover:text-gelo"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("Contact", "CTA Navbar Diagnostico")}
        className="rounded-md bg-sinal px-4 py-2 text-sm font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.03] active:scale-[0.97]"
      >
        Pedir diagnóstico
      </a>
    </nav>
  </header>
);
