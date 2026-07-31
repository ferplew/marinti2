import logoMarin from "@/assets/logo-marin-bw.png";
import { footer } from "@/content/site";

export const Footer = () => (
  <footer className="border-t border-linha py-10">
    <div className="container flex flex-col items-center gap-6">
      <a href="#inicio">
        <img
          src={logoMarin}
          alt="Marin TI"
          width={640}
          height={214}
          loading="lazy"
          className="h-14 w-auto object-contain md:h-16"
        />
      </a>

      <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
        {footer.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-neblina transition-colors duration-micro ease-marin hover:text-gelo"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <p className="font-mono text-xs text-neblina/70">
        © {new Date().getFullYear()} Marin TI Soluções. {footer.rights}
      </p>
    </div>
  </footer>
);
