/**
 * RockSphere — a ball composed of REAL downloaded rock models (lunar_rock*.glb)
 * arranged on a sphere. Handles the dislocation phase: fragments drift outward
 * with inertia/rotation as scroll progresses through the crack phase.
 */
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { easing } from 'maath';
import { fibonacciSphere, mulberry32 } from './geometry';

const ROCK_FILES = [
  '/assets/3d/lunar_rock0.glb',
  '/assets/3d/lunar_rock1.glb',
  '/assets/3d/lunar_rock2.glb',
];

export interface RockSphereProps {
  /** 0..1 hero scroll progress. */
  progress: number;
  /** Dislocation factor 0..1 (0 = intact ball, 1 = fully dispersed). */
  dislocation: number;
  /** overall radius of the rock ball */
  radius?: number;
  /** count of rock instances */
  count?: number;
  reducedMotion?: boolean;
}

export function RockSphere({
  progress,
  dislocation,
  radius = 1.5,
  count = 60,
  reducedMotion = false,
}: RockSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshes = useRef<THREE.Object3D[]>([]);

  // Load all rock glbs and clone geometries.
  const gltfs = ROCK_FILES.map((f) => useGLTF(f) as unknown as { scene: THREE.Group });
  const prototypes = useMemo(() => {
    return gltfs.map((g) => {
      const cloned = g.scene.clone(true);
      cloned.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          const m = c as THREE.Mesh;
          m.castShadow = false;
          m.receiveShadow = false;
        }
      });
      return cloned;
    });
  }, [gltfs]);

  // Layout: position, scale, rotation, and outward direction for each fragment.
  const layout = useMemo(() => {
    const rand = mulberry32(42);
    const pts = fibonacciSphere(count, radius, 0.06, rand);
    return pts.map((p, i) => ({
      ...p,
      proto: i % prototypes.length,
      // Each fragment drifts outward along its position direction.
      dir: p.pos.clone().normalize(),
      drift: 1.2 + rand() * 2.4,
      spin: new THREE.Vector3(
        (rand() - 0.5) * 0.8,
        (rand() - 0.5) * 0.8,
        (rand() - 0.5) * 0.8
      ),
      scaleJitter: 0.7 + rand() * 0.8,
    }));
  }, [count, radius, prototypes]);

  // Assign each prototype's mesh to the group via clones.
  const fragmentRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((_, dt) => {
    if (!groupRef.current) return;
    const g = groupRef.current;
    // Intact ball rotates slowly; dislocation slows rotation.
    const rotSpeed = reducedMotion ? 0.02 : 0.06 * (1 - dislocation * 0.7);
    g.rotation.y += rotSpeed * dt;
    g.rotation.x += rotSpeed * 0.4 * dt;

    // Animate each fragment outward during dislocation.
    for (let i = 0; i < layout.length; i++) {
      const frag = fragmentRefs.current[i];
      if (!frag) continue;
      const l = layout[i];
      const d = dislocation;
      const target = l.dir.clone().multiplyScalar(radius + l.drift * d);
      // damping toward target position
      easing.damp3(frag.position, target as unknown as [number, number, number], 0.18, dt);
      // spin during dislocation
      if (d > 0.001) {
        frag.rotation.x += l.spin.x * d * dt * 1.2;
        frag.rotation.y += l.spin.y * d * dt * 1.2;
        frag.rotation.z += l.spin.z * d * dt * 1.2;
      }
      // fade out as fully dispersed (handled by parent opacity via scale)
      const s = l.scale * l.scaleJitter * (1 - d * 0.15);
      easing.damp(frag.scale, 'x', s, 0.2, dt);
      easing.damp(frag.scale, 'y', s, 0.2, dt);
      easing.damp(frag.scale, 'z', s, 0.2, dt);
    }
  });

  return (
    <group ref={groupRef}>
      {layout.map((l, i) => (
        <group
          key={i}
          ref={(el) => (fragmentRefs.current[i] = el)}
          position={l.pos}
          rotation={l.rot}
          scale={l.scale * l.scaleJitter}
        >
          <CloneOf src={prototypes[l.proto]} />
        </group>
      ))}
    </group>
  );
}

/** Renders a clone of a prototype scene without remounting the source. */
function CloneOf({ src }: { src: THREE.Group }) {
  const ref = useRef<THREE.Group>(null);
  const cloned = useMemo(() => {
    const c = src.clone(true);
    c.traverse((o) => {
      o.frustumCulled = false;
    });
    return c;
  }, [src]);
  return <primitive ref={ref} object={cloned} />;
}

ROCK_FILES.forEach((f) => useGLTF.preload(f));
