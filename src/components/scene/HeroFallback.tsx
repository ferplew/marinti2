/**
 * Versão estática da cena do herói: mesmo conceito (canais conectados a um
 * hub), sem canvas e sem animação. Usada no mobile e com
 * prefers-reduced-motion. Monocromática, com o amarelo reservado ao hub.
 */

const NODES = [
  { label: "Mercado Livre", x: 78, y: 52 },
  { label: "Shopee", x: 322, y: 46 },
  { label: "Amazon", x: 44, y: 150 },
  { label: "Magalu", x: 356, y: 142 },
  { label: "Shopify", x: 92, y: 244 },
  { label: "VTEX", x: 308, y: 250 },
  { label: "Bling", x: 200, y: 32 },
  { label: "Omie", x: 200, y: 268 },
];

const HUB = { x: 200, y: 150 };

export const HeroFallback = () => (
  <svg
    viewBox="0 0 400 300"
    role="img"
    aria-label="Diagrama: marketplaces, plataformas e ERPs conectados a um hub central"
    className="h-full w-full"
  >
    {NODES.map((n) => (
      <line
        key={`l-${n.label}`}
        x1={n.x}
        y1={n.y}
        x2={HUB.x}
        y2={HUB.y}
        stroke="#F2F2F2"
        strokeOpacity={0.25}
        strokeWidth={1}
      />
    ))}
    <circle cx={HUB.x} cy={HUB.y} r={13} fill="#FACC15" />
    <circle cx={HUB.x} cy={HUB.y} r={20} fill="none" stroke="#FACC15" strokeOpacity={0.4} />
    <text
      x={HUB.x}
      y={HUB.y + 40}
      textAnchor="middle"
      fill="#FACC15"
      opacity={0.9}
      style={{ font: "600 9px 'IBM Plex Mono', monospace", letterSpacing: "0.18em" }}
    >
      HUB · OPERAÇÃO ÚNICA
    </text>
    {NODES.map((n, i) => (
      <g key={n.label}>
        <circle cx={n.x} cy={n.y} r={6.5} fill={i % 2 === 0 ? "#F2F2F2" : "#C9C9CE"} />
        <text
          x={n.x}
          y={n.y + 18}
          textAnchor="middle"
          fill="#F2F2F2"
          opacity={0.65}
          style={{ font: "500 8px 'IBM Plex Mono', monospace" }}
        >
          {n.label}
        </text>
      </g>
    ))}
  </svg>
);
