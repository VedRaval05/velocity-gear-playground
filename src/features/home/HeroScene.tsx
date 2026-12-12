import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Sneaker } from "./Sneaker";
import { stage } from "./stage";

const FOLLOW = 4.5;

function Rig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const started = useRef(false);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = started.current ? Math.min(delta, 0.05) : 1; // first frame snaps to the pose
    started.current = true;
    const damp = THREE.MathUtils.damp;
    g.position.x = damp(g.position.x, stage.x, FOLLOW, dt);
    g.position.y = damp(g.position.y, stage.y, FOLLOW, dt);
    g.rotation.x = damp(g.rotation.x, stage.rotX + stage.pointerY * 0.12, FOLLOW, dt);
    g.rotation.y = damp(g.rotation.y, stage.rotY + stage.pointerX * 0.3, FOLLOW, dt);
    g.rotation.z = damp(g.rotation.z, stage.rotZ, FOLLOW, dt);
    g.scale.setScalar(damp(g.scale.x, stage.scale, FOLLOW, dt));
  });

  return <group ref={group}>{children}</group>;
}

function Halo() {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ringA.current) ringA.current.rotation.z += dt * 0.25;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.18;
  });
  return (
    <group>
      <mesh ref={ringA} rotation={[1.25, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 120]} />
        <meshBasicMaterial color="#00F5D4" toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[1.7, -0.5, 0]}>
        <torusGeometry args={[2.7, 0.01, 8, 120]} />
        <meshBasicMaterial color="#FF3366" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Basketball() {
  return (
    <Float speed={2} rotationIntensity={1.4} floatIntensity={1.2}>
      <group position={[3.9, -1.7, -3]} scale={0.5}>
        <mesh>
          <sphereGeometry args={[1, 40, 28]} />
          <meshStandardMaterial color="#ff6a2b" roughness={0.75} />
        </mesh>
        {[
          [0, 0, 0],
          [Math.PI / 2, 0, 0],
          [0, Math.PI / 2, 0],
        ].map((rotation, i) => (
          <mesh key={i} rotation={rotation as [number, number, number]}>
            <torusGeometry args={[1.002, 0.022, 8, 64]} />
            <meshStandardMaterial color="#0B0F19" roughness={0.9} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      stage.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      stage.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 7], fov: 35 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <pointLight position={[-5, 1, 3]} intensity={60} color="#00F5D4" />
        <pointLight position={[5, -2, 3]} intensity={50} color="#FF3366" />
        <pointLight position={[0, 4, -4]} intensity={40} color="#9B5DE5" />
        <Environment resolution={128}>
          <Lightformer intensity={1.1} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} color="#00F5D4" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 2, 1]} />
          <Lightformer intensity={1.5} color="#FF3366" position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[20, 2, 1]} />
          <Lightformer intensity={1} color="#FEE440" position={[0, -3, 4]} scale={[10, 2, 1]} />
        </Environment>

        <Rig>
          <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
            <Sneaker />
          </Float>
          <Halo />
        </Rig>
        <Basketball />
        <Sparkles count={70} scale={[9, 5, 4]} size={3} speed={0.35} color="#00F5D4" opacity={0.7} />
        <Sparkles count={40} scale={[9, 5, 4]} size={4} speed={0.25} color="#FEE440" opacity={0.6} />
      </Canvas>
    </div>
  );
}
