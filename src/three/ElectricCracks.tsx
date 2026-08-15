/**
 * ElectricCracks — fine, irregular, luminous blue/white cracks that appear
 * progressively on the rock sphere as scroll advances. Built from real 3D line
 * geometry generated on the sphere surface, with emissive animated material.
 *
 * Uses native three.js LineSegments via R3F primitives (no extra deps) plus a
 * glow point cloud for the "energy from within" look.
 */
import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { generateCracks } from './geometry';

export interface ElectricCracksProps {
  intensity: number;
  radius?: number;
  count?: number;
  reducedMotion?: boolean;
}

export function ElectricCracks({
  intensity,
  radius = 1.5,
  count = 26,
  reducedMotion = false,
}: ElectricCracksProps) {
  const cracks = useMemo(() => generateCracks(count, radius * 1.001, 13), [count, radius]);

  // Build line segments: convert each crack polyline into segment pairs.
  const geometry = useMemo(() => {
    const arr: number[] = [];
    cracks.forEach((c) => {
      for (let i = 0; i < c.points.length - 1; i++) {
        const a = c.points[i], b = c.points[i + 1];
        arr.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    return g;
  }, [cracks]);

  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (lineMatRef.current) {
      const flicker = reducedMotion ? 1 : 0.78 + Math.sin(t * 14) * 0.22;
      lineMatRef.current.opacity = THREE.MathUtils.clamp(intensity * flicker, 0, 1);
    }
  });

  return (
    <group>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial
          ref={lineMatRef}
          color="#9ec8ff"
          transparent
          opacity={0}
          toneMapped={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <CrackGlow cracks={cracks} intensity={intensity} reducedMotion={reducedMotion} />
    </group>
  );
}

function CrackGlow({
  cracks,
  intensity,
  reducedMotion,
}: {
  cracks: { points: THREE.Vector3[] }[];
  intensity: number;
  reducedMotion?: boolean;
}) {
  const positions = useMemo(() => {
    const arr: number[] = [];
    cracks.forEach((c) => c.points.forEach((p) => arr.push(p.x, p.y, p.z)));
    return new Float32Array(arr);
  }, [cracks]);

  const matRef = useRef<THREE.PointsMaterial>(null);

  useFrame((state) => {
    if (!matRef.current) return;
    const t = state.clock.elapsedTime;
    const flicker = reducedMotion ? 1 : 0.6 + Math.sin(t * 9) * 0.4;
    matRef.current.opacity = THREE.MathUtils.clamp(intensity * flicker * 0.7, 0, 1);
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        color="#bfe0ff"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0}
        toneMapped={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
