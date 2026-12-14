import { Sneaker } from "@/features/home/Sneaker";
import type { ModelKind } from "./model";

const DARK = "#141821";
const STEEL = "#aab2c2";

interface ModelProps {
  tint: string;
  /** Lower-cased product name and sport, used to pick variants (soccer vs basketball, ...). */
  hint: string;
}

function Ball({ tint, hint }: ModelProps) {
  if (/soccer|football/.test(hint)) {
    return (
      <group scale={1.25}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={tint} roughness={0.4} flatShading />
        </mesh>
        <mesh scale={1.004}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={DARK} wireframe />
        </mesh>
      </group>
    );
  }
  const seams: [number, number, number][] = [
    [0, 0, 0],
    [Math.PI / 2, 0, 0],
    [0, Math.PI / 2, 0],
  ];
  return (
    <group scale={1.25}>
      <mesh>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color={tint} roughness={0.8} />
      </mesh>
      {seams.map((rotation, i) => (
        <mesh key={i} rotation={rotation}>
          <torusGeometry args={[1.002, 0.022, 8, 72]} />
          <meshStandardMaterial color="#0B0F19" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Racket({ tint, hint }: ModelProps) {
  const badminton = /badminton/.test(hint);
  const a = badminton ? 0.5 : 0.62; // head half-width
  const b = badminton ? 0.62 : 0.8; // head half-height
  const shaft = badminton ? 1.3 : 0.55;
  const strings = [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8];
  const headY = shaft / 2 + 0.2;
  return (
    <group rotation={[0, 0, -0.5]} position={[0, -0.2, 0]}>
      <group position={[0, headY + b, 0]}>
        <mesh scale={[a, b, 1]}>
          <torusGeometry args={[1, 0.06, 12, 64]} />
          <meshPhysicalMaterial color={tint} roughness={0.3} clearcoat={0.8} />
        </mesh>
        {strings.map((t) => (
          <group key={t}>
            <mesh position={[t * a, 0, 0]}>
              <cylinderGeometry args={[0.006, 0.006, 2 * b * Math.sqrt(1 - t * t), 4]} />
              <meshBasicMaterial color="#f6f7fb" />
            </mesh>
            <mesh position={[0, t * b, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.006, 0.006, 2 * a * Math.sqrt(1 - t * t), 4]} />
              <meshBasicMaterial color="#f6f7fb" />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.035, 0.045, shaft, 12]} />
        <meshPhysicalMaterial color={tint} roughness={0.3} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, -shaft / 2 - 0.3, 0]}>
        <cylinderGeometry args={[0.085, 0.095, 1, 16]} />
        <meshStandardMaterial color={DARK} roughness={0.95} />
      </mesh>
    </group>
  );
}

function Dumbbell({ tint }: ModelProps) {
  const plates = [0.62, 0.56, 0.5, 0.44];
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.1, 0.1, 1.2, 24]} />
        <meshStandardMaterial color={STEEL} metalness={0.9} roughness={0.25} />
      </mesh>
      {[-1, 1].map((side) =>
        plates.map((radius, i) => (
          <mesh key={`${side}-${i}`} position={[0, side * (0.68 + i * 0.17), 0]}>
            <cylinderGeometry args={[radius, radius, 0.14, 40]} />
            <meshStandardMaterial
              color={i % 2 ? "#FF3366" : tint}
              roughness={0.55}
              metalness={0.3}
            />
          </mesh>
        )),
      )}
    </group>
  );
}

function Mat({ tint }: ModelProps) {
  return (
    <group rotation={[0.35, 0.5, 0]} position={[0, -0.2, 0]}>
      <mesh position={[0.9, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 1.5, 40]} />
        <meshStandardMaterial color={tint} roughness={0.9} />
      </mesh>
      <mesh position={[0.9, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.012, 6, 40]} />
        <meshBasicMaterial color={DARK} />
      </mesh>
      <mesh position={[-0.4, -0.33, 0]}>
        <boxGeometry args={[2.6, 0.06, 1.5]} />
        <meshStandardMaterial color={tint} roughness={0.9} />
      </mesh>
    </group>
  );
}

function Watch({ tint }: ModelProps) {
  return (
    <group rotation={[1.15, 0, 0.25]} scale={1.2}>
      <mesh scale={[1, 1, 2.4]}>
        <torusGeometry args={[0.8, 0.09, 16, 64]} />
        <meshStandardMaterial color={tint} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.46, 0.46, 0.2, 48]} />
        <meshPhysicalMaterial color={DARK} roughness={0.3} metalness={0.6} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.945, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.012, 48]} />
        <meshStandardMaterial color="#0B0F19" emissive="#00F5D4" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 0.955, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.24, 0.025, 8, 48, Math.PI * 1.4]} />
        <meshBasicMaterial color="#FEE440" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Earbuds({ tint }: ModelProps) {
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.65, 0, 0]} rotation={[0, side * 0.5, side * -0.25]}>
          <mesh scale={[0.9, 1.15, 0.8]}>
            <sphereGeometry args={[0.42, 32, 24]} />
            <meshPhysicalMaterial color={tint} roughness={0.3} clearcoat={0.7} />
          </mesh>
          <mesh position={[0, -0.05, 0.36]} scale={[1, 1, 0.8]}>
            <sphereGeometry args={[0.22, 24, 16]} />
            <meshStandardMaterial color="#e9ecf2" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.5, -0.1]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.22, 0.045, 10, 32, Math.PI]} />
            <meshStandardMaterial color={DARK} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Massager({ tint }: ModelProps) {
  return (
    <group rotation={[0, 0.3, 0]} position={[0, 0.1, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.6, 0]}>
        <capsuleGeometry args={[0.24, 1.3, 8, 24]} />
        <meshStandardMaterial color={tint} roughness={0.5} />
      </mesh>
      <mesh rotation={[0, 0, 0.55]} position={[-0.25, -0.15, 0]}>
        <capsuleGeometry args={[0.18, 1.5, 8, 24]} />
        <meshStandardMaterial color={tint} roughness={0.5} />
      </mesh>
      <mesh rotation={[0, 0, -0.55]} position={[0.25, -0.15, 0]}>
        <capsuleGeometry args={[0.18, 1.5, 8, 24]} />
        <meshStandardMaterial color={tint} roughness={0.5} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[1.05, 0.6, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.5, 16]} />
        <meshStandardMaterial color={STEEL} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[1.42, 0.6, 0]}>
        <sphereGeometry args={[0.26, 32, 24]} />
        <meshStandardMaterial color="#00F5D4" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Bottle({ tint }: ModelProps) {
  return (
    <group position={[0, -0.25, 0]} rotation={[0, 0, -0.12]}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 1.9, 48]} />
        <meshStandardMaterial color={tint} roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.34, 0.5, 0.3, 48]} />
        <meshStandardMaterial color={tint} roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.32, 40]} />
        <meshStandardMaterial color={DARK} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <torusGeometry args={[0.24, 0.05, 10, 32, Math.PI]} />
        <meshStandardMaterial color={DARK} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Socks({ tint }: ModelProps) {
  return (
    <group position={[0.1, 0.1, 0]}>
      {[-0.3, 0.3].map((z) => (
        <group key={z} position={[0, 0, z]} rotation={[0, z, 0]}>
          <mesh position={[-0.35, 0.35, 0]}>
            <capsuleGeometry args={[0.3, 1.3, 8, 24]} />
            <meshStandardMaterial color={tint} roughness={0.95} />
          </mesh>
          <mesh position={[0.1, -0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.29, 0.95, 8, 24]} />
            <meshStandardMaterial color={tint} roughness={0.95} />
          </mesh>
          {[0.75, 0.55].map((y) => (
            <mesh key={y} position={[-0.35, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.305, 0.03, 8, 32]} />
              <meshStandardMaterial color="#FF3366" roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Glasses({ tint }: ModelProps) {
  return (
    <group scale={1.15} rotation={[0.1, 0, 0]}>
      {[-0.52, 0.52].map((x) => (
        <mesh key={x} position={[x, 0, 0]} scale={[1, 0.72, 0.18]}>
          <sphereGeometry args={[0.5, 40, 24]} />
          <meshPhysicalMaterial color="#FF3366" roughness={0.05} metalness={0.9} clearcoat={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[2.1, 0.12, 0.14]} />
        <meshStandardMaterial color={tint} roughness={0.4} />
      </mesh>
      {[-1.04, 1.04].map((x) => (
        <mesh key={x} position={[x, 0.26, -0.75]}>
          <boxGeometry args={[0.07, 0.1, 1.6]} />
          <meshStandardMaterial color={tint} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Generic({ tint }: ModelProps) {
  return (
    <mesh>
      <torusKnotGeometry args={[0.8, 0.26, 160, 24]} />
      <meshPhysicalMaterial color={tint} roughness={0.25} metalness={0.5} clearcoat={0.8} />
    </mesh>
  );
}

/** Procedural stand-in for a product: built from primitives, so nothing can fail to download. */
export function ProductModel({ kind, tint, hint }: ModelProps & { kind: ModelKind }) {
  switch (kind) {
    case "shoe":
      return (
        <group scale={0.82}>
          <Sneaker upper={tint} />
        </group>
      );
    case "ball":
      return <Ball tint={tint} hint={hint} />;
    case "racket":
      return <Racket tint={tint} hint={hint} />;
    case "dumbbell":
      return <Dumbbell tint={tint} hint={hint} />;
    case "mat":
      return <Mat tint={tint} hint={hint} />;
    case "watch":
      return <Watch tint={tint} hint={hint} />;
    case "earbuds":
      return <Earbuds tint={tint} hint={hint} />;
    case "massager":
      return <Massager tint={tint} hint={hint} />;
    case "bottle":
      return <Bottle tint={tint} hint={hint} />;
    case "socks":
      return <Socks tint={tint} hint={hint} />;
    case "glasses":
      return <Glasses tint={tint} hint={hint} />;
    default:
      return <Generic tint={tint} hint={hint} />;
  }
}
