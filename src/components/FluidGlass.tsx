/**
 * FluidGlass — a glassmorphic distortion overlay adapted from the React Bits
 * FluidGlass reference. It renders refracting geometry (lens / bar / cube) using
 * MeshTransmissionMaterial over a captured backdrop, producing a real glass effect.
 *
 * Models: /public/assets/3d/lens.glb, bar.glb, cube.glb (generated primitives).
 */
import * as THREE from 'three';
import { useRef, useMemo, memo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  useFBO,
  useGLTF,
  MeshTransmissionMaterial,
  Environment,
  Lightformer,
} from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';

type GlassShape = 'lens' | 'bar' | 'cube';

export interface FluidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GlassShape;
  thickness?: number;
  chromaticAberration?: number;
  anisotropicBlur?: number;
  distortion?: number;
  temporalDistortion?: number;
  /** Backdrop CSS shown behind the glass. */
  backdrop?: React.CSSProperties;
  children?: React.ReactNode;
}

function GlassMesh({
  shape,
  thickness,
  chromaticAberration,
  anisotropicBlur,
  distortion,
  temporalDistortion,
}: {
  shape: GlassShape;
  thickness: number;
  chromaticAberration: number;
  anisotropicBlur: number;
  distortion: number;
  temporalDistortion: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const fbo = useFBO();
  const { scene, camera, gl } = useThree();

  const gltf = useGLTF(`/assets/3d/${shape}.glb`) as unknown as {
    scene: THREE.Group;
  };
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf]);

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.z += 0.0008;
  });

  return (
    <group ref={ref}>
      <primitive object={cloned} scale={1} />
      <MeshTransmissionMaterial
        buffer={fbo.texture}
        transmission={1}
        thickness={thickness}
        roughness={0.04}
        ior={1.22}
        chromaticAberration={chromaticAberration}
        anisotropicBlur={anisotropicBlur}
        distortion={distortion}
        distortionScale={0.4}
        temporalDistortion={temporalDistortion}
        background={new THREE.Color('#02030A')}
      />
    </group>
  );
}

/**
 * Lightweight inline glass pane for UI overlays (navbar, CTA). Uses a single
 * refracting lens that follows layout — cheap and premium without DOM canvas.
 */
export const FluidGlass = memo(function FluidGlass({
  shape = 'lens',
  thickness = 0.32,
  chromaticAberration = 0.06,
  anisotropicBlur = 0.1,
  distortion = 0.4,
  temporalDistortion = 0.1,
  backdrop = { background: 'rgba(2,3,10,0.55)' },
  children,
  style,
  ...rest
}: FluidGlassProps) {
  return (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        ...style,
      }}
      {...rest}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          borderRadius: 'inherit',
          overflow: 'hidden',
          ...backdrop,
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
          camera={{ position: [0, 0, 3.2], fov: 45 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 4, 5]} intensity={1.2} />
          <Suspense fallback={null}>
            <GlassMesh
              shape={shape}
              thickness={thickness}
              chromaticAberration={chromaticAberration}
              anisotropicBlur={anisotropicBlur}
              distortion={distortion}
              temporalDistortion={temporalDistortion}
            />
            <Environment resolution={64} frames={1}>
              <Lightformer intensity={2} color="#ffffff" position={[0, 2, 4]} scale={[4, 4, 1]} />
            </Environment>
          </Suspense>
        </Canvas>
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
});

useGLTF.preload('/assets/3d/lens.glb');
useGLTF.preload('/assets/3d/bar.glb');
useGLTF.preload('/assets/3d/cube.glb');

export default FluidGlass;
