import type { Config } from "tailwindcss";

/**
 * Design tokens — Fase 1.
 * Paleta "sala de operação": fundo azul-tinta profundo (não preto puro),
 * papel de etiqueta para a seção de integrações, e cores de status
 * (verde = sincronizado, âmbar = pendente, vermelho = erro) usadas com
 * significado, nunca como decoração.
 */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        tinta: "#0F1722", // fundo principal
        painel: "#17222F", // superfícies/cards
        linha: "#24303F", // bordas e divisores
        papel: "#F4F6F2", // faixa de etiquetas (fundo claro)
        cartao: "#FFFFFF", // etiqueta individual sobre o papel
        gelo: "#E8EDF2", // texto principal sobre tinta
        neblina: "#94A3B2", // texto secundário sobre tinta
        grafite: "#2B3B4D", // texto e detalhes escuros sobre papel
        sinal: {
          DEFAULT: "#2FBF71", // status ok / CTA — "pedido sincronizado"
          escuro: "#0B2A1B", // texto sobre botão verde
        },
        pendente: "#F5A524", // status pendente — uso pontual
        erro: "#E5484D", // apenas estados de erro
      },
      fontFamily: {
        display: ["'Bricolage Grotesque Variable'", "system-ui", "sans-serif"],
        sans: ["'Instrument Sans Variable'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        marin: "cubic-bezier(0.22, 1, 0.36, 1)", // saída rápida, assentamento suave
        "marin-in": "cubic-bezier(0.55, 0, 0.55, 0.2)",
      },
      transitionDuration: {
        micro: "250ms",
        reveal: "700ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "ticker-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "ticker-x": "ticker-x 42s linear infinite",
        "pulse-dot": "pulse-dot 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
