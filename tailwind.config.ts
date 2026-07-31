import type { Config } from "tailwindcss";

/**
 * Design tokens — Fase 1 (revisada com o branding do cliente).
 * Preto e branco como base — o branding da Marin TI — com um único acento:
 * o amarelo do Marin Core. Papel de etiqueta branco para as integrações e
 * vermelho reservado a estados de erro.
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
        tinta: "#0A0A0A", // fundo principal (igual ao theme-color)
        painel: "#141416", // superfícies/cards
        linha: "#27272B", // bordas e divisores
        papel: "#F7F7F5", // faixa de etiquetas (fundo claro)
        cartao: "#FFFFFF", // etiqueta individual sobre o papel
        gelo: "#F2F2F2", // texto principal sobre tinta
        neblina: "#A1A1A8", // texto secundário sobre tinta
        grafite: "#1D1D20", // texto e detalhes escuros sobre papel
        sinal: {
          DEFAULT: "#FACC15", // acento único — o amarelo Marin Core
          escuro: "#0A0A0A", // texto sobre botão amarelo
        },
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
