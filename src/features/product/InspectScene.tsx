import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useState } from "react";
import * as THREE from "three";
import type { ModelKind } from "./model";
import { ProductModel } from "./models";

interface InspectSceneProps {
  kind: ModelKind;
  tint: string;
  hint: string;
  /** Camera distance; smaller is closer. */
  distance: number;
  spin: boolean;
}

function Dolly({ distance }: { distance: number }) {
  useFrame(({ camera }, delta) => {
    const next = THREE.MathUtils.damp(camera.position.length(), distance, 6, Math.min(delta, 0.05));
    camera.position.setLength(next);
  });
  return null;
}

export default function InspectScene({ kind, tint, hint, distance, spin }: InspectSceneProps) {
  const [ready, setReady] = useState(false);
  return (
    <div
      className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
      data-scene-ready={ready ? "" : undefined}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.6, 1.4, 5.2], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} />
        <pointLight position={[-5, 1, 3]} intensity={50} color="#00F5D4" />
        <pointLight position={[5, -2, 3]} intensity={40} color="#FF3366" />
        <Environment resolution={128}>
          <Lightformer
            intensity={1.4}
            position={[0, 5, 0]}
            rotation-x={Math.PI / 2}
            scale={[10, 10, 1]}
          />
          <Lightformer
            intensity={1.4}
            color="#00F5D4"
            position={[-5, 1, -1]}
            rotation-y={Math.PI / 2}
            scale={[20, 2, 1]}
          />
          <Lightformer
            intensity={1.4}
            color="#9B5DE5"
            position={[5, 1, -1]}
            rotation-y={-Math.PI / 2}
            scale={[20, 2, 1]}
          />
          <Lightformer intensity={1} color="#FEE440" position={[0, -3, 4]} scale={[10, 2, 1]} />
        </Environment>

        <ProductModel kind={kind} tint={tint} hint={hint} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]}>
          <ringGeometry args={[1.7, 1.74, 96]} />
          <meshBasicMaterial color="#00F5D4" toneMapped={false} transparent opacity={0.7} />
        </mesh>

        <Dolly distance={distance} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={spin}
          autoRotateSpeed={2.2}
        />
      </Canvas>
    </div>
  );
}
