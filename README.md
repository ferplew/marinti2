# Marin TI — site institucional (v2)

Redesign do [marinti.com](https://marinti.com). Landing page única em pt-BR cujo trabalho é um só: fazer o gestor de e-commerce **pedir um diagnóstico da operação**.

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3 (tokens de design em `tailwind.config.ts`)
- Framer Motion (revelações e micro-interações)
- React Three Fiber + drei (cena 3D do herói, carregada sob demanda)
- Fontes self-hosted via Fontsource: Bricolage Grotesque (display), Instrument Sans (corpo), IBM Plex Mono (dados)

## Comandos

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # tsc + vite build → dist/
npm run preview
```

## Estrutura

- `src/content/site.ts` — todo o copy e dados da página (fonte única)
- `src/components/` — um arquivo por seção
- `src/components/scene/` — cena 3D do herói + fallback estático (mobile e `prefers-reduced-motion`)
- `index.html` — metadados de SEO, Meta Pixel, verificação de domínio do Facebook e JSON-LD (preservados do site anterior; não alterar sem checar o relatório do redesign)

## Pendências (TODO)

- Substituir os wordmarks placeholder por SVGs oficiais em `src/assets/brands/`: `netshoes.svg`, `tray.svg`, `wake.svg`, `tiny.svg`, `linx.svg`.
