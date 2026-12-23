import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float, ContactShadows } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const RISE_SPEED = 0.6;
const ORBIT_SPEED = 0.05;

type Tower = { x: number; z: number; w: number; d: number; h: number; delay: number; gold: boolean };

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeWindowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#1b2438";
  g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 128; y += 8) {
    for (let x = 4; x < 64; x += 10) {
      const lit = Math.random() > 0.55;
      g.fillStyle = lit ? "#f3d9a0" : "#2c3a55";
      g.fillRect(x, y, 6, 4);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Towers() {
  const towers = useMemo<Tower[]>(() => {
    const r = seeded(42);
    const list: Tower[] = [];
    for (let i = -4; i <= 4; i++) {
      for (let j = -4; j <= 4; j++) {
        if (r() < 0.25) continue;
        const dist = Math.hypot(i, j);
        const h = Math.max(0.6, (5 - dist) * (0.6 + r() * 0.9));
        list.push({
          x: i * 1.3 + (r() - 0.5) * 0.3,
          z: j * 1.3 + (r() - 0.5) * 0.3,
          w: 0.6 + r() * 0.4,
          d: 0.6 + r() * 0.4,
          h,
          delay: dist * 0.25 + r() * 0.4,
          gold: r() < 0.12,
        });
      }
    }
    return list;
  }, []);
  const tex = useMemo(() => makeWindowTexture(), []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const clock = useRef(0);

  useFrame((_, delta) => {
    clock.current += Math.min(delta, 0.05);
    towers.forEach((t, i) => {
      const m = refs.current[i];
      if (!m) return;
      const p = THREE.MathUtils.clamp((clock.current - t.delay) * RISE_SPEED, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const sy = Math.max(0.001, e);
      m.scale.y = sy;
      m.position.y = (t.h * sy) / 2;
    });
  });

  return (
    <group>
      {towers.map((t, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[t.x, 0, t.z]} castShadow>
          <boxGeometry args={[t.w, t.h, t.d]} />
          {t.gold ? (
            <meshStandardMaterial color="#c9a25a" metalness={0.9} roughness={0.25} />
          ) : (
            <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#f3d9a0" emissiveIntensity={0.35} metalness={0.4} roughness={0.35} />
          )}
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime * ORBIT_SPEED;
    const r = 14;
    const tx = Math.sin(t) * r + state.pointer.x * 1.5;
    const tz = Math.cos(t) * r;
    state.camera.position.lerp(new THREE.Vector3(tx, 7 + state.pointer.y * 1.5, tz), 0.05);
    state.camera.lookAt(0, 1.5, 0);
  });
  return null;
}

export default function CityScene() {
  return (
    <div
      className="absolute inset-0"
      ref={(el) => {
        if (el) requestAnimationFrame(() => el.setAttribute("data-scene-ready", ""));
      }}
    >
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [10, 8, 14], fov: 40 }}>
        <color attach="background" args={["#0e1526"]} />
        <fog attach="fog" args={["#0e1526", 16, 34]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[8, 12, 5]} intensity={1.6} color="#ffe2b0" castShadow />
        <pointLight position={[-6, 3, -4]} intensity={20} color="#c9a25a" />
        <Environment resolution={64}>
          <Lightformer intensity={2} position={[0, 6, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
          <Lightformer intensity={1.2} color="#e8c88a" position={[-6, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        </Environment>
        <Towers />
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <circleGeometry args={[9, 64]} />
          <meshStandardMaterial color="#141c30" metalness={0.6} roughness={0.5} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.01}>
          <ringGeometry args={[8.6, 8.75, 96]} />
          <meshBasicMaterial color="#c9a25a" />
        </mesh>
        <Float speed={1.5} floatIntensity={1.2}>
          <mesh position={[0, 7.5, 0]} rotation={[0.4, 0.6, 0]}>
            <octahedronGeometry args={[0.45]} />
            <meshStandardMaterial color="#c9a25a" metalness={1} roughness={0.15} />
          </mesh>
        </Float>
        <ContactShadows position={[0, 0.02, 0]} opacity={0.5} scale={20} blur={2} far={6} />
        <Rig />
      </Canvas>
    </div>
  );
}
