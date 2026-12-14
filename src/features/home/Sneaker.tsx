import { useMemo } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const { smoothstep } = THREE.MathUtils;

/** Narrows an extruded side profile toward the toe, heel and (optionally) the collar. */
function shapeFoot(geometry: THREE.BufferGeometry, narrowTop: boolean) {
  const pos = geometry.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const toe = smoothstep(x, 0.55, 1.75);
    const heel = smoothstep(-x, 0.9, 1.7);
    let width = (1 - 0.68 * toe * toe) * (1 - 0.3 * heel);
    if (narrowTop) width *= 1 - 0.42 * smoothstep(y, 0.5, 1.7);
    // Slight inward curve of the forefoot, like a real last.
    pos.setZ(i, pos.getZ(i) * width + 0.06 * toe);
  }
}

function build(
  draw: (s: THREE.Shape) => void,
  depth: number,
  bevel: number,
  narrowTop: boolean,
): THREE.BufferGeometry {
  const outline = new THREE.Shape();
  draw(outline);
  // Resample so straight edges also get vertices to bend.
  const shape = new THREE.Shape(outline.getSpacedPoints(96));
  const extruded = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 6,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel * 1.2,
    bevelSegments: 4,
    curveSegments: 12,
  });
  extruded.translate(0, 0, -depth / 2);
  extruded.deleteAttribute("uv");
  extruded.deleteAttribute("normal");
  const geometry = mergeVertices(extruded, 1e-4);
  shapeFoot(geometry, narrowTop);
  geometry.computeVertexNormals();
  return geometry;
}

function useSneakerGeometry() {
  return useMemo(() => {
    const upper = build(
      (s) => {
        s.moveTo(-1.45, 0.32);
        s.lineTo(1.3, 0.32);
        s.bezierCurveTo(1.6, 0.32, 1.64, 0.62, 1.38, 0.74);
        s.bezierCurveTo(1.0, 0.88, 0.75, 0.97, 0.45, 1.22);
        s.bezierCurveTo(0.3, 1.36, 0.2, 1.56, 0.02, 1.74);
        s.bezierCurveTo(-0.08, 1.82, -0.22, 1.74, -0.26, 1.6);
        s.bezierCurveTo(-0.42, 1.3, -0.8, 1.24, -1.05, 1.44);
        s.bezierCurveTo(-1.2, 1.58, -1.42, 1.62, -1.5, 1.46);
        s.bezierCurveTo(-1.6, 1.1, -1.5, 0.6, -1.45, 0.32);
      },
      0.92,
      0.1,
      true,
    );
    const toeCap = build(
      (s) => {
        s.moveTo(0.98, 0.3);
        s.lineTo(1.32, 0.3);
        s.bezierCurveTo(1.64, 0.3, 1.68, 0.64, 1.4, 0.77);
        s.bezierCurveTo(1.25, 0.83, 1.12, 0.88, 0.98, 0.94);
        s.quadraticCurveTo(0.8, 0.62, 0.98, 0.3);
      },
      0.96,
      0.11,
      true,
    );
    const heel = build(
      (s) => {
        s.moveTo(-1.47, 0.3);
        s.lineTo(-0.82, 0.3);
        s.quadraticCurveTo(-0.92, 0.9, -1.08, 1.47);
        s.bezierCurveTo(-1.22, 1.61, -1.44, 1.65, -1.53, 1.48);
        s.bezierCurveTo(-1.63, 1.1, -1.53, 0.6, -1.47, 0.3);
      },
      0.96,
      0.11,
      true,
    );
    const stripeA = build(
      (s) => {
        s.moveTo(-0.5, 0.36);
        s.lineTo(-0.12, 0.36);
        s.lineTo(0.42, 1.08);
        s.lineTo(0.26, 1.2);
        s.lineTo(-0.5, 0.36);
      },
      1.1,
      0.02,
      true,
    );
    const stripeB = build(
      (s) => {
        s.moveTo(-0.95, 0.36);
        s.lineTo(-0.66, 0.36);
        s.lineTo(-0.1, 1.12);
        s.lineTo(-0.26, 1.2);
        s.lineTo(-0.95, 0.36);
      },
      1.1,
      0.02,
      true,
    );
    const midsole = build(
      (s) => {
        s.moveTo(-1.6, 0.04);
        s.lineTo(0.85, 0.02);
        s.bezierCurveTo(1.3, 0.02, 1.62, 0.14, 1.78, 0.34);
        s.lineTo(1.74, 0.46);
        s.lineTo(-1.5, 0.6);
        s.bezierCurveTo(-1.68, 0.6, -1.72, 0.3, -1.6, 0.04);
      },
      1.2,
      0.06,
      false,
    );
    const outsole = build(
      (s) => {
        s.moveTo(-1.58, -0.06);
        s.lineTo(0.85, -0.08);
        s.bezierCurveTo(1.3, -0.08, 1.64, 0.06, 1.8, 0.28);
        s.lineTo(1.76, 0.34);
        s.bezierCurveTo(1.6, 0.14, 1.25, 0.04, 0.85, 0.04);
        s.lineTo(-1.58, 0.06);
        s.lineTo(-1.58, -0.06);
      },
      1.24,
      0.03,
      false,
    );
    const plate = build(
      (s) => {
        s.moveTo(-1.5, 0.25);
        s.lineTo(1.2, 0.2);
        s.lineTo(1.6, 0.3);
        s.lineTo(1.6, 0.36);
        s.lineTo(1.2, 0.26);
        s.lineTo(-1.5, 0.31);
        s.lineTo(-1.5, 0.25);
      },
      1.42,
      0,
      false,
    );
    return { upper, toeCap, heel, stripeA, stripeB, midsole, outsole, plate };
  }, []);
}

const LACES: [number, number, number][] = [
  [0.86, 0.99, 0.5],
  [0.7, 1.08, 0.47],
  [0.55, 1.19, 0.44],
  [0.43, 1.31, 0.41],
  [0.33, 1.43, 0.38],
];

/** Procedural running shoe: no downloads, so it can never fail to load. */
export function Sneaker({ upper = "#00bfa8" }: { upper?: string }) {
  const g = useSneakerGeometry();
  return (
    <group position={[0, -0.85, 0]}>
      <mesh geometry={g.upper}>
        <meshStandardMaterial color={upper} roughness={0.7} />
      </mesh>
      <mesh geometry={g.toeCap}>
        <meshPhysicalMaterial color="#9B5DE5" roughness={0.35} clearcoat={0.6} />
      </mesh>
      <mesh geometry={g.heel}>
        <meshPhysicalMaterial color="#9B5DE5" roughness={0.35} clearcoat={0.6} />
      </mesh>
      <mesh geometry={g.stripeA}>
        <meshStandardMaterial color="#FEE440" roughness={0.3} emissive="#FEE440" emissiveIntensity={0.25} />
      </mesh>
      <mesh geometry={g.stripeB}>
        <meshStandardMaterial color="#FEE440" roughness={0.3} emissive="#FEE440" emissiveIntensity={0.25} />
      </mesh>
      <mesh geometry={g.midsole}>
        <meshPhysicalMaterial color="#f6f7fb" roughness={0.45} clearcoat={0.3} />
      </mesh>
      <mesh geometry={g.outsole}>
        <meshStandardMaterial color="#FF3366" roughness={0.55} />
      </mesh>
      {/* Collar opening */}
      <mesh position={[-0.66, 1.45, 0]} scale={[0.42, 0.1, 0.19]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#0B0F19" roughness={0.9} />
      </mesh>
      {/* Laces */}
      {LACES.map(([x, y, len]) => (
        <mesh key={x} position={[x + 0.04, y + 0.1, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.04, len, 4, 10]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
      ))}
      {/* Carbon plate glow line in the midsole */}
      <mesh geometry={g.plate}>
        <meshStandardMaterial color="#0B0F19" emissive="#00F5D4" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}
