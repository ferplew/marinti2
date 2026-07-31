/**
 * Versão estática da cena do herói: mesmo conceito (canais conectados a um
 * hub), sem canvas e sem animação. Usada no mobile e com
 * prefers-reduced-motion.
 */

const NODES = [
  { label: "Mercado Livre", color: "#FFE600", x: 78, y: 52 },
  { label: "Shopee", color: "#EE4D2D", x: 322, y: 46 },
  { label: "Amazon", color: "#FF9900", x: 44, y: 150 },
  { label: "Magalu", color: "#0086FF", x: 356, y: 142 },
  { label: "Shopify", color: "#96BF48", x: 92, y: 244 },
  { label: "VTEX", color: "#F71963", x: 308, y: 250 },
  { label: "Bling", color: "#43B02A", x: 200, y: 32 },
  { label: "Omie", color: "#00CFA6", x: 200, y: 268 },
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
        stroke={n.color}
        strokeOpacity={0.35}
        strokeWidth={1.2}
      />
    ))}
    <circle cx={HUB.x} cy={HUB.y} r={13} fill="#2FBF71" />
    <circle cx={HUB.x} cy={HUB.y} r={20} fill="none" stroke="#2FBF71" strokeOpacity={0.4} />
    <text
      x={HUB.x}
      y={HUB.y + 40}
      textAnchor="middle"
      fill="#2FBF71"
      opacity={0.9}
      style={{ font: "600 9px 'IBM Plex Mono', monospace", letterSpacing: "0.18em" }}
    >
      HUB · OPERAÇÃO ÚNICA
    </text>
    {NODES.map((n) => (
      <g key={n.label}>
        <circle cx={n.x} cy={n.y} r={7} fill={n.color} />
        <text
          x={n.x}
          y={n.y + 18}
          textAnchor="middle"
          fill="#E8EDF2"
          opacity={0.65}
          style={{ font: "500 8px 'IBM Plex Mono', monospace" }}
        >
          {n.label}
        </text>
      </g>
    ))}
  </svg>
);
