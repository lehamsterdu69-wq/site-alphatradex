/**
 * ATLogo — a real 3D extruded "A" and "T" forming the AlphaTradeX mark.
 * Built from THREE.ExtrudeGeometry with hand-crafted letter shapes (no external
 * font dependency). The letters are clearly separated with a visible gap, float
 * above the rock base, have depth/light/material, and part slightly on cursor.
 * The whole logo rotates with scroll.
 */
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';

export interface ATLogoProps {
  visible: number;
  scrollRotation: number;
  cursor?: { x: number; y: number };
  reducedMotion?: boolean;
}

/** Build an extruded "A" geometry. */
function makeLetterA(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // A as a triangle with a crossbar, centered, ~1 unit tall
  s.moveTo(-0.5, -0.5);
  s.lineTo(0, 0.5);
  s.lineTo(0.5, -0.5);
  s.lineTo(0.34, -0.5);
  s.lineTo(0.2, -0.18);
  s.lineTo(-0.2, -0.18);
  s.lineTo(-0.34, -0.5);
  s.closePath();
  // Inner hole (the triangle opening above the crossbar)
  const hole = new THREE.Path();
  hole.moveTo(-0.12, -0.02);
  hole.lineTo(0, 0.26);
  hole.lineTo(0.12, -0.02);
  hole.closePath();
  s.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: 1,
  });
  geo.center();
  return geo;
}

/** Build an extruded "T" geometry. */
function makeLetterT(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // T: top bar + vertical stem
  s.moveTo(-0.5, 0.42);
  s.lineTo(0.5, 0.42);
  s.lineTo(0.5, 0.26);
  s.lineTo(0.1, 0.26);
  s.lineTo(0.1, -0.5);
  s.lineTo(-0.1, -0.5);
  s.lineTo(-0.1, 0.26);
  s.lineTo(-0.5, 0.26);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: 1,
  });
  geo.center();
  return geo;
}

export function ATLogo({
  visible,
  scrollRotation,
  cursor = { x: 0, y: 0 },
  reducedMotion = false,
}: ATLogoProps) {
  const rootRef = useRef<THREE.Group>(null);
  const aRef = useRef<THREE.Group>(null);
  const tRef = useRef<THREE.Group>(null);

  const aGeo = useMemo(() => makeLetterA(), []);
  const tGeo = useMemo(() => makeLetterT(), []);

  useFrame((_, dt) => {
    if (!rootRef.current) return;
    const v = THREE.MathUtils.clamp(visible, 0, 1);
    easing.damp(rootRef.current.scale, 'x', v, 0.25, dt);
    easing.damp(rootRef.current.scale, 'y', v, 0.25, dt);
    easing.damp(rootRef.current.scale, 'z', v, 0.25, dt);

    const rot = reducedMotion ? scrollRotation * 0.4 : scrollRotation * Math.PI * 1.2;
    easing.damp(rootRef.current.rotation, 'y', rot, 0.18, dt);

    const tt = performance.now() * 0.001;
    rootRef.current.position.y = 0.15 + Math.sin(tt * 0.8) * 0.04 * (reducedMotion ? 0.2 : 1);

    // cursor parting (subtle): A moves -x, T moves +x. Gap stays visible.
    const part = reducedMotion ? 0 : cursor.x * 0.16;
    if (aRef.current) easing.damp(aRef.current.position, 'x', -0.46 - part, 0.2, dt);
    if (tRef.current) easing.damp(tRef.current.position, 'x', 0.46 + part, 0.2, dt);
  });

  const mat = (
    <meshStandardMaterial
      color="#e9eefb"
      metalness={0.85}
      roughness={0.18}
      emissive="#1E64F0"
      emissiveIntensity={0.14}
    />
  );

  return (
    <group ref={rootRef} visible={visible > 0.01}>
      <group ref={aRef} position={[-0.46, 0, 0]}>
        <mesh geometry={aGeo} castShadow>
          {mat}
        </mesh>
      </group>
      <group ref={tRef} position={[0.46, 0, 0]}>
        <mesh geometry={tGeo} castShadow>
          {mat}
        </mesh>
      </group>
      {/* subtle base glow ring under the logo */}
      <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.05, 64]} />
        <meshBasicMaterial color="#1E64F0" transparent opacity={0.18} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default ATLogo;
