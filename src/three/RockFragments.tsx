/**
 * RockFragments — floating pieces of real downloaded rock models orbiting the
 * AT logo in Scene 2. Cursor acts as a repulsion force: fragments are pushed
 * away and return to home with damping.
 */
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { easing } from 'maath';
import { mulberry32 } from './geometry';

const ROCK_FILES = [
  '/assets/3d/lunar_rock0.glb',
  '/assets/3d/lunar_rock1.glb',
  '/assets/3d/lunar_rock2.glb',
];

export interface RockFragmentsProps {
  /** 0..1 scene-2 visibility */
  visible: number;
  cursor?: { x: number; y: number };
  count?: number;
  reducedMotion?: boolean;
}

export function RockFragments({
  visible,
  cursor = { x: 0, y: 0 },
  count = 40,
  reducedMotion = false,
}: RockFragmentsProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fragRefs = useRef<(THREE.Group | null)[]>([]);

  const gltfs = ROCK_FILES.map((f) => useGLTF(f) as unknown as { scene: THREE.Group });
  const prototypes = useMemo(
    () => gltfs.map((g) => g.scene.clone(true)),
    [gltfs]
  );

  const layout = useMemo(() => {
    const rand = mulberry32(99);
    const arr = [];
    for (let i = 0; i < count; i++) {
      // distribute in a shell around the logo
      const r = 2.2 + rand() * 3.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const home = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.7,
        r * Math.sin(phi) * Math.sin(theta)
      );
      arr.push({
        proto: i % prototypes.length,
        home,
        scale: 0.12 + rand() * 0.34,
        spin: new THREE.Vector3(
          (rand() - 0.5) * 0.3,
          (rand() - 0.5) * 0.3,
          (rand() - 0.5) * 0.3
        ),
        floatPhase: rand() * Math.PI * 2,
        floatAmp: 0.1 + rand() * 0.2,
      });
    }
    return arr;
  }, [count, prototypes]);

  // Cursor in world-ish space: map NDC to a plane at z=0
  const cursorWorld = useRef(new THREE.Vector3());

  useFrame((state, dt) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Map NDC cursor to a position near the logo plane
    cursorWorld.current.set(cursor.x * 3.2, cursor.y * 2.0, 0.6);

    for (let i = 0; i < layout.length; i++) {
      const frag = fragRefs.current[i];
      if (!frag) continue;
      const l = layout[i];
      // home + float
      const home = l.home.clone();
      home.y += Math.sin(t * 0.6 + l.floatPhase) * l.floatAmp * (reducedMotion ? 0.2 : 1);

      // repulsion from cursor
      const toFrag = frag.position.clone().sub(cursorWorld.current);
      const dist = toFrag.length();
      const radius = 1.6;
      let target = home.clone();
      if (dist < radius && !reducedMotion) {
        const force = (1 - dist / radius) * 1.4;
        target.add(toFrag.normalize().multiplyScalar(force));
      }

      easing.damp3(frag.position, target as unknown as [number, number, number], 0.12, dt);
      frag.rotation.x += l.spin.x * dt * (reducedMotion ? 0.2 : 1);
      frag.rotation.y += l.spin.y * dt * (reducedMotion ? 0.2 : 1);
      frag.rotation.z += l.spin.z * dt * (reducedMotion ? 0.2 : 1);

      const s = l.scale * visible;
      easing.damp(frag.scale, 'x', s, 0.25, dt);
      easing.damp(frag.scale, 'y', s, 0.25, dt);
      easing.damp(frag.scale, 'z', s, 0.25, dt);
    }
  });

  return (
    <group ref={groupRef}>
      {layout.map((l, i) => (
        <group
          key={i}
          ref={(el) => (fragRefs.current[i] = el)}
          position={l.home}
          scale={l.scale}
        >
          <CloneOf src={prototypes[l.proto]} />
        </group>
      ))}
    </group>
  );
}

function CloneOf({ src }: { src: THREE.Group }) {
  const cloned = useMemo(() => src.clone(true), [src]);
  return <primitive object={cloned} />;
}

ROCK_FILES.forEach((f) => useGLTF.preload(f));
