import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Html } from "@react-three/drei";
import * as THREE from "three";

/**
 * A tese do negócio virando imagem: nós (canais de venda e ERP) começam
 * dispersos e à deriva; as arestas se acendem e tudo colapsa em um hub
 * central. Depois, "pedidos" (pulsos de luz) viajam pelas arestas até o hub.
 *
 * Linha do tempo (segundos após montar):
 *  0.0–1.2  nós à deriva, desconectados
 *  1.2–2.2  arestas se acendem
 *  1.8–3.2  nós convergem para a órbita do hub
 *  3.2+     pulsos de pedido percorrem as arestas continuamente
 */

type ChannelNode = {
  label: string;
  color: string;
  /** posição inicial dispersa */
  start: [number, number, number];
};

// Monocromático de propósito: o branding é preto e branco; o amarelo fica
// reservado ao hub — o ponto para onde tudo converge.
const NODES: ChannelNode[] = [
  { label: "Mercado Livre", color: "#F2F2F2", start: [-3.2, 3.1, -1.5] },
  { label: "Shopee", color: "#C9C9CE", start: [3.8, 3.3, -0.8] },
  { label: "Amazon", color: "#F2F2F2", start: [-3.6, -2.6, 0.6] },
  { label: "Magalu", color: "#C9C9CE", start: [4.2, -2.0, -1.2] },
  { label: "Shopify", color: "#F2F2F2", start: [-1.8, 3.8, 0.9] },
  { label: "VTEX", color: "#C9C9CE", start: [2.4, -3.4, 0.4] },
  { label: "Nuvemshop", color: "#F2F2F2", start: [-4.0, 0.6, -0.4] },
  { label: "Bling", color: "#C9C9CE", start: [4.4, 1.2, 0.8] },
  { label: "Omie", color: "#F2F2F2", start: [0.2, 4.0, -1.8] },
];

const RING_X = 2.9;
const RING_Y = 2.2;
const HUB = new THREE.Vector3(0, 0, 0);

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/** Posição final de cada nó, na órbita do hub. */
const endPosition = (index: number): THREE.Vector3 => {
  const angle = (index / NODES.length) * Math.PI * 2 - Math.PI / 2;
  return new THREE.Vector3(
    Math.cos(angle) * RING_X,
    Math.sin(angle) * RING_Y,
    Math.sin(angle * 2) * 0.5
  );
};

type SceneClockRefs = {
  nodeRefs: React.MutableRefObject<(THREE.Group | null)[]>;
  edgeRefs: React.MutableRefObject<(THREE.Group | null)[]>;
  pulseRefs: React.MutableRefObject<(THREE.Mesh | null)[]>;
  worldRef: React.MutableRefObject<THREE.Group | null>;
};

const SceneContent = ({ nodeRefs, edgeRefs, pulseRefs, worldRef }: SceneClockRefs) => {
  const ends = useMemo(() => NODES.map((_, i) => endPosition(i)), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    // Parallax sutil de câmera seguindo o ponteiro
    const world = worldRef.current;
    if (world) {
      world.rotation.y += (pointer.x * 0.12 - world.rotation.y) * 0.04;
      world.rotation.x += (-pointer.y * 0.08 - world.rotation.x) * 0.04;
    }

    NODES.forEach((node, i) => {
      const group = nodeRefs.current[i];
      if (!group) return;

      // Convergência: cada nó parte com um pequeno atraso
      const converge = easeOut((t - 1.8 - i * 0.08) / 1.4);
      const end = ends[i];

      // Deriva orgânica antes (e resíduo depois) da convergência
      const driftAmp = 0.55 * (1 - converge) + 0.08;
      const dx = Math.sin(t * 0.7 + i * 1.7) * driftAmp;
      const dy = Math.cos(t * 0.55 + i * 2.3) * driftAmp;

      tmp.set(
        THREE.MathUtils.lerp(node.start[0], end.x, converge) + dx,
        THREE.MathUtils.lerp(node.start[1], end.y, converge) + dy,
        THREE.MathUtils.lerp(node.start[2], end.z, converge)
      );
      group.position.copy(tmp);

      // Aresta acompanha o nó: escala do vetor nó→hub
      const edge = edgeRefs.current[i];
      if (edge) {
        const reveal = clamp01((t - 1.2 - i * 0.09) / 0.9);
        edge.visible = reveal > 0.01;
        // A linha é desenhada de hub→(1,0,0); rotaciona e escala até o nó
        const len = tmp.length();
        edge.scale.set(len * reveal, 1, 1);
        edge.quaternion.setFromUnitVectors(
          new THREE.Vector3(1, 0, 0),
          tmp.clone().normalize()
        );
      }

      // Pulso de pedido: viaja do nó ao hub, em ciclos alternados
      const pulse = pulseRefs.current[i];
      if (pulse) {
        const cycle = 1.6;
        const offset = i * 0.62;
        const local = ((t - 3.2 - offset) % (cycle * NODES.length * 0.35)) / cycle;
        const active = t > 3.2 + offset && local >= 0 && local <= 1;
        pulse.visible = active;
        if (active) {
          const p = easeOut(local);
          pulse.position.lerpVectors(tmp, HUB, p);
          const mat = pulse.material as THREE.MeshBasicMaterial;
          mat.opacity = Math.sin(Math.PI * local);
        }
      }
    });
  });

  return (
    <group ref={worldRef}>
      {/* Hub central — o ponto onde a operação vira uma só */}
      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color="#FACC15" />
      </mesh>
      <mesh>
        <ringGeometry args={[0.66, 0.7, 48]} />
        <meshBasicMaterial color="#FACC15" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <Html center position={[0, -1.1, 0]} style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-[#FACC15]">
          hub · operação única
        </div>
      </Html>

      {/* Arestas hub→nó (escaladas/rotacionadas por frame) */}
      {NODES.map((node, i) => (
        <group key={`edge-${node.label}`} ref={(el) => (edgeRefs.current[i] = el)} visible={false}>
          <Line
            points={[
              [0, 0, 0],
              [1, 0, 0],
            ]}
            color={node.color}
            transparent
            opacity={0.32}
            lineWidth={1.2}
          />
        </group>
      ))}

      {/* Nós dos canais */}
      {NODES.map((node, i) => (
        <group key={node.label} ref={(el) => (nodeRefs.current[i] = el)}>
          <mesh>
            <icosahedronGeometry args={[0.19, 1]} />
            <meshBasicMaterial color={node.color} />
          </mesh>
          <Html center position={[0, -0.48, 0]} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap font-mono text-[10px] tracking-wide text-[#F2F2F2]/80">
              {node.label}
            </div>
          </Html>
        </group>
      ))}

      {/* Pulsos de pedido */}
      {NODES.map((node, i) => (
        <mesh key={`pulse-${node.label}`} ref={(el) => (pulseRefs.current[i] = el)} visible={false}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#FACC15" transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
};

const OperationScene = () => {
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const edgeRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const worldRef = useRef<THREE.Group | null>(null);

  return (
    <Canvas
      flat
      camera={{ position: [0, 0, 10], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.8} />
      <Suspense fallback={null}>
        <SceneContent
          nodeRefs={nodeRefs}
          edgeRefs={edgeRefs}
          pulseRefs={pulseRefs}
          worldRef={worldRef}
        />
      </Suspense>
    </Canvas>
  );
};

export default OperationScene;
