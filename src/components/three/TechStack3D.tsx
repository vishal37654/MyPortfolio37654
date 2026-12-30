import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../../context/ThemeContext";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";

interface NodeItem {
  label: string;
  category: "frontend" | "backend" | "databases" | "tools";
  pos: [number, number, number];
}

const TECH_NODES: NodeItem[] = [
  { label: "React.js", category: "frontend", pos: [0, 1.9, 0.3] },
  { label: "TypeScript", category: "frontend", pos: [1.5, 1.0, 0.9] },
  { label: "Material UI", category: "frontend", pos: [-1.4, 1.1, 0.8] },
  { label: "Spring Boot", category: "backend", pos: [1.8, -0.3, -0.6] },
  { label: ".NET (C#)", category: "backend", pos: [-1.8, -0.2, -0.5] },
  { label: "Java", category: "backend", pos: [0.9, -1.3, 1.0] },
  { label: "MS SQL Server", category: "databases", pos: [0, -1.9, -0.2] },
  { label: "MySQL", category: "databases", pos: [-1.0, -1.3, 1.0] },
  { label: "MongoDB", category: "databases", pos: [1.2, 0.5, -1.4] },
  { label: "Git & GitHub", category: "tools", pos: [-1.2, 0.4, -1.4] },
];

function TechConstellation({
  activeCategory,
  isDark,
}: {
  activeCategory: string;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const accent = isDark ? "#10b981" : "#059669";
  const muted = isDark ? "#334155" : "#cbd5e1";

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  const linePairs = useMemo(() => {
    const pairs: [[number, number, number], [number, number, number]][] = [];
    for (let i = 0; i < TECH_NODES.length; i++) {
      pairs.push([[0, 0, 0], TECH_NODES[i].pos]);
    }
    return pairs;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Central Hub */}
      <mesh>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>

      {/* Connection Lines */}
      {linePairs.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={muted}
          lineWidth={1}
          transparent
          opacity={0.45}
        />
      ))}

      {/* Tech Nodes */}
      {TECH_NODES.map((node) => {
        const highlighted =
          activeCategory === "all" || activeCategory === node.category;
        return (
          <group key={node.label} position={node.pos}>
            <mesh>
              <sphereGeometry args={[highlighted ? 0.11 : 0.07, 16, 16]} />
              <meshStandardMaterial
                color={highlighted ? accent : muted}
                emissive={highlighted ? accent : "#000000"}
                emissiveIntensity={highlighted ? 0.8 : 0}
              />
            </mesh>
            <Html center distanceFactor={8}>
              <div
                className={`pointer-events-none select-none whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[11px] transition-all ${
                  highlighted
                    ? "border-emerald-500/50 bg-slate-950/90 text-emerald-300 shadow-md"
                    : "border-slate-700/40 bg-slate-900/60 text-slate-500 opacity-55"
                }`}
              >
                {node.label}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function TechStack3D({ activeCategory }: { activeCategory: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:h-[380px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-4 py-2 backdrop-blur-md">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
          3D Stack Constellation
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Interactive Orbit
        </span>
      </div>

      <CanvasErrorBoundary>
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
              Loading 3D Stack...
            </div>
          }
        >
          <Canvas camera={{ position: [0, 0.2, 5.4], fov: 45 }} dpr={[1, 2]}>
            <ambientLight intensity={isDark ? 0.7 : 1} />
            <directionalLight position={[4, 4, 4]} intensity={1.1} />
            <TechConstellation activeCategory={activeCategory} isDark={isDark} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
