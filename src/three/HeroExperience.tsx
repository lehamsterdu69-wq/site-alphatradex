/**
 * HeroExperience — the central 3D scene orchestrating the cinematic scroll
 * narrative:
 *
 *   0–20%   Boule intacte (rock ball, slow rotation)
 *   20–40%  First cracks
 *   40–55%  Many cracks
 *   55–70%  Dislocation of the rock
 *   70–82%  AT logo appears
 *   82–100% Transition to scene 2 (floating fragments + cursor)
 */
import * as THREE from 'three';
import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, Preload, Lightformer, Environment } from '@react-three/drei';
import { easing } from 'maath';
import { RockSphere } from './RockSphere';
import { ElectricCracks } from './ElectricCracks';
import { ATLogo } from './ATLogo';
import { RockFragments } from './RockFragments';

export interface HeroExperienceProps {
  /** 0..1 scroll progress through the hero section. */
  progress: number;
  cursor: { x: number; y: number };
  reducedMotion: boolean;
  isMobile: boolean;
}

const RANGES = {
  cracks: [0.18, 0.55] as [number, number],
  dislocation: [0.52, 0.72] as [number, number],
  logo: [0.7, 0.82] as [number, number],
  scene2: [0.8, 1.0] as [number, number],
};

function smoothstep(e0: number, e1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function Scene({
  progress,
  cursor,
  reducedMotion,
  isMobile,
}: HeroExperienceProps) {
  const { camera } = useThree();
  const rockCount = isMobile ? 36 : 64;
  const fragCount = isMobile ? 22 : 44;
  const crackCount = isMobile ? 16 : 28;

  const phases = useMemo(() => {
    return {
      cracks: smoothstep(...RANGES.cracks, progress),
      dislocation: smoothstep(...RANGES.dislocation, progress),
      logo: smoothstep(...RANGES.logo, progress),
      scene2: smoothstep(...RANGES.scene2, progress),
      ballFade: 1 - smoothstep(0.7, 0.92, progress),
    };
  }, [progress]);

  // Camera dolly: pull back slightly through the narrative.
  const camTarget = useRef(new THREE.Vector3(0, 0, 5.2));
  useFrame((_, dt) => {
    const z = 5.2 + phases.scene2 * 1.0 + phases.dislocation * 0.6;
    camTarget.current.set(0, 0, z);
    easing.damp3(camera.position, [camTarget.current.x, camTarget.current.y, z] as unknown as [number, number, number], 0.3, dt);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <color attach="background" args={['#02030A']} />
      <fog attach="fog" args={['#02030A', 6, 16]} />
      <ambientLight intensity={0.25} />
      {/* Cold key light */}
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#cfe0ff" />
      <pointLight position={[-5, -2, -3]} intensity={0.6} color="#1E64F0" />
      {/* Inner glow from within the rock during cracks */}
      <pointLight
        position={[0, 0, 0]}
        intensity={phases.cracks * 2.4}
        color="#7fb0ff"
        distance={3.2}
      />

      <Suspense fallback={null}>
        {/* Scene 1: rock ball + cracks + dislocation */}
        <group visible={phases.ballFade > 0.01}>
          <RockSphere
            progress={progress}
            dislocation={phases.dislocation}
            count={rockCount}
            radius={1.5}
            reducedMotion={reducedMotion}
          />
          <ElectricCracks
            intensity={phases.cracks}
            radius={1.5}
            count={crackCount}
            reducedMotion={reducedMotion}
          />
        </group>

        {/* AT logo appears after dislocation; floats above rock base */}
        <ATLogo
          visible={phases.logo}
          scrollRotation={progress}
          cursor={cursor}
          reducedMotion={reducedMotion}
        />

        {/* Scene 2: floating rock fragments around the logo */}
        <RockFragments
          visible={phases.scene2}
          cursor={cursor}
          count={fragCount}
          reducedMotion={reducedMotion}
        />

        <Environment resolution={128} frames={1}>
          <color attach="background" args={['#000000']} />
          <Lightformer intensity={1.4} color="#bcd2ff" position={[0, 4, 4]} scale={[6, 6, 1]} />
          <Lightformer intensity={0.8} color="#1E64F0" position={[-4, -2, -2]} scale={[4, 4, 1]} />
          <Lightformer intensity={0.5} color="#ffffff" position={[4, 2, 3]} scale={[3, 3, 1]} />
        </Environment>
        <Preload all />
      </Suspense>
      <AdaptiveDpr pixelated />
    </>
  );
}

export function HeroExperience(props: HeroExperienceProps) {
  return (
    <Canvas
      shadows={false}
      dpr={props.isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        antialias: !props.isMobile,
        powerPreference: props.isMobile ? 'low-power' : 'high-performance',
        alpha: false,
      }}
      camera={{ position: [0, 0, 5.2], fov: 42, near: 0.1, far: 100 }}
    >
      <Scene {...props} />
    </Canvas>
  );
}

export default HeroExperience;
