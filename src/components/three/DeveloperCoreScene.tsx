import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../../context/ThemeContext";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";

export type StackLayer = "all" | "frontend" | "backend" | "database";

interface CoreMeshProps {
  activeLayer: StackLayer;
  isDark: boolean;
}

function ArchitectureCore({ activeLayer, isDark }: CoreMeshProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerWireRef = useRef<THREE.Mesh>(null);
  const frontendRingRef = useRef<THREE.Group>(null);
  const backendRingRef = useRef<THREE.Group>(null);
  const dbRingRef = useRef<THREE.Group>(null);

  const accentColor = isDark ? "#10b981" : "#059669";
  const secondaryColor = isDark ? "#38bdf8" : "#0284c7";
  const mutedLine = isDark ? "#334155" : "#94a3b8";

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (innerWireRef.current) {
      innerWireRef.current.rotation.y -= delta * 0.25;
      innerWireRef.current.rotation.z += delta * 0.15;
    }
    if (frontendRingRef.current) {
      frontendRingRef.current.rotation.z += delta * 0.3;
    }
    if (backendRingRef.current) {
      backendRingRef.current.rotation.z -= delta * 0.22;
    }
    if (dbRingRef.current) {
      dbRingRef.current.rotation.y += delta * 0.28;
    }
  });

  const isFrontendActive = activeLayer === "all" || activeLayer === "frontend";
  const isBackendActive = activeLayer === "all" || activeLayer === "backend";
  const isDbActive = activeLayer === "all" || activeLayer === "database";

  const satellitePositions = useMemo(
    () => [
      { angle: 0, label: "React.js" },
      { angle: (Math.PI * 2) / 3, label: "TypeScript" },
      { angle: (Math.PI * 4) / 3, label: "Material UI" },
    ],
    [],
  );

  const backendPositions = useMemo(
    () => [
      { angle: Math.PI / 4, label: "Spring Boot" },
      { angle: Math.PI / 4 + Math.PI, label: ".NET (C#)" },
    ],
    [],
  );

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Inner Data / Schema Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.82, 0]} />
          <meshStandardMaterial
            color={isDbActive ? accentColor : mutedLine}
            emissive={isDbActive ? accentColor : "#000000"}
            emissiveIntensity={isDbActive ? 0.55 : 0.05}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={isDbActive ? 0.92 : 0.35}
          />
        </mesh>

        <mesh ref={innerWireRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial
            color={isDbActive ? accentColor : mutedLine}
            wireframe
            transparent
            opacity={isDbActive ? 0.45 : 0.15}
          />
        </mesh>

        {/* Database Orbital Ring */}
        <group ref={dbRingRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.45, 0.018, 16, 80]} />
            <meshBasicMaterial
              color={isDbActive ? accentColor : mutedLine}
              transparent
              opacity={isDbActive ? 0.85 : 0.2}
            />
          </mesh>
          <mesh position={[1.45, 0, 0]}>
            <boxGeometry args={[0.16, 0.16, 0.16]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={isDbActive ? 0.8 : 0.1}
            />
          </mesh>
        </group>

        {/* Backend API Ring */}
        <group ref={backendRingRef} rotation={[0.9, -0.55, 0]}>
          <mesh>
            <torusGeometry args={[2.0, 0.022, 16, 96]} />
            <meshBasicMaterial
              color={isBackendActive ? secondaryColor : mutedLine}
              transparent
              opacity={isBackendActive ? 0.8 : 0.2}
            />
          </mesh>
          {backendPositions.map((node) => {
            const x = Math.cos(node.angle) * 2.0;
            const y = Math.sin(node.angle) * 2.0;
            return (
              <group key={node.label} position={[x, y, 0]}>
                <mesh>
                  <sphereGeometry args={[0.1, 16, 16]} />
                  <meshStandardMaterial
                    color={isBackendActive ? secondaryColor : mutedLine}
                    emissive={isBackendActive ? secondaryColor : "#000000"}
                    emissiveIntensity={0.75}
                  />
                </mesh>
                <Html center distanceFactor={8}>
                  <div
                    className={`pointer-events-none whitespace-nowrap rounded-md border border-sky-400/40 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-sky-300 shadow-lg transition-opacity duration-200 ${
                      activeLayer === "backend" ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {node.label}
                  </div>
                </Html>
              </group>
            );
          })}
        </group>

        {/* Frontend UI Ring */}
        <group ref={frontendRingRef} rotation={[-0.55, 0.45, 0]}>
          <mesh>
            <torusGeometry args={[2.55, 0.022, 16, 110]} />
            <meshBasicMaterial
              color={isFrontendActive ? accentColor : mutedLine}
              transparent
              opacity={isFrontendActive ? 0.75 : 0.2}
            />
          </mesh>
          {satellitePositions.map((node) => {
            const x = Math.cos(node.angle) * 2.55;
            const y = Math.sin(node.angle) * 2.55;
            return (
              <group key={node.label} position={[x, y, 0]}>
                <mesh>
                  <dodecahedronGeometry args={[0.11, 0]} />
                  <meshStandardMaterial
                    color={isFrontendActive ? accentColor : mutedLine}
                    emissive={isFrontendActive ? accentColor : "#000000"}
                    emissiveIntensity={0.8}
                  />
                </mesh>
                <Html center distanceFactor={8}>
                  <div
                    className={`pointer-events-none whitespace-nowrap rounded-md border border-emerald-400/40 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-emerald-300 shadow-lg transition-opacity duration-200 ${
                      activeLayer === "frontend" ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {node.label}
                  </div>
                </Html>
              </group>
            );
          })}
        </group>

        <Html position={[0, -1.65, 0]} center distanceFactor={8}>
          <div
            className={`pointer-events-none whitespace-nowrap rounded-md border border-emerald-400/40 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] text-emerald-300 shadow-lg transition-opacity duration-200 ${
              activeLayer === "database" ? "opacity-100" : "opacity-0"
            }`}
          >
            MS SQL Server · MySQL · MongoDB
          </div>
        </Html>
      </Float>

      <Sparkles
        count={48}
        scale={6}
        size={1.6}
        speed={0.35}
        opacity={isDark ? 0.5 : 0.35}
        color={accentColor}
      />
    </group>
  );
}

const LAYER_OPTIONS: { id: StackLayer; label: string }[] = [
  { id: "all", label: "All Layers" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
];

export function DeveloperCoreScene() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeLayer, setActiveLayer] = useState<StackLayer>("all");

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm sm:h-[440px] lg:h-[480px]">
      {/* Top HUD Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
            3D Architecture Core
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Drag to orbit
        </span>
      </div>

      {/* 3D Canvas */}
      <CanvasErrorBoundary>
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
              Initializing 3D Core...
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 0.4, 6.8], fov: 44 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={isDark ? 0.6 : 0.9} />
            <directionalLight position={[5, 5, 5]} intensity={1.3} />
            <pointLight position={[-4, -3, -4]} intensity={0.8} color="#10b981" />
            <ArchitectureCore activeLayer={activeLayer} isDark={isDark} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.6}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>

      {/* Bottom Interactive Layer Selector */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-2.5 backdrop-blur-md">
        {LAYER_OPTIONS.map((opt) => {
          const active = activeLayer === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setActiveLayer(opt.id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all ${
                active
                  ? "bg-emerald-500 text-slate-950 font-semibold shadow-sm"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
