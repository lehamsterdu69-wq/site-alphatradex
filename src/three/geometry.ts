import * as THREE from 'three';

/** Seeded RNG so the rock layout is deterministic across renders. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Distribute N points on a sphere (fibonacci sphere) with slight jitter. */
export function fibonacciSphere(n: number, radius: number, jitter = 0, rand = mulberry32(7)) {
  const pts: { pos: THREE.Vector3; scale: number; rot: THREE.Euler }[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const jx = (rand() - 0.5) * jitter;
    const jy = (rand() - 0.5) * jitter;
    const jz = (rand() - 0.5) * jitter;
    pts.push({
      pos: new THREE.Vector3(
        (x + jx) * radius,
        (y + jy) * radius,
        (z + jz) * radius
      ),
      scale: 0.5 + rand() * 0.9,
      rot: new THREE.Euler(rand() * Math.PI * 2, rand() * Math.PI * 2, rand() * Math.PI * 2),
    });
  }
  return pts;
}

/** Generate irregular electric crack polylines on a sphere surface. */
export function generateCracks(
  count: number,
  radius: number,
  seed = 11
): { points: THREE.Vector3[]; start: THREE.Vector3 }[] {
  const rand = mulberry32(seed);
  const cracks: { points: THREE.Vector3[]; start: THREE.Vector3 }[] = [];
  for (let c = 0; c < count; c++) {
    // Random start point on sphere
    const u = rand();
    const v = rand();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const dir = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.sin(theta)
    );
    const start = dir.clone().multiplyScalar(radius);
    const segments = 14 + Math.floor(rand() * 18);
    const points: THREE.Vector3[] = [start.clone()];
    const tangent1 = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5)
      .cross(dir)
      .normalize();
    const tangent2 = dir.clone().cross(tangent1).normalize();
    let cur = start.clone();
    for (let s = 0; s < segments; s++) {
      // Wander along the surface
      const stepLen = radius * (0.05 + rand() * 0.09);
      const ang = (rand() - 0.5) * 1.6;
      const along = Math.cos(ang);
      const perp = Math.sin(ang);
      const move = tangent1
        .clone()
        .multiplyScalar(along)
        .add(tangent2.clone().multiplyScalar(perp))
        .normalize()
        .multiplyScalar(stepLen);
      cur = cur.clone().add(move);
      // Re-project to sphere surface
      cur.normalize().multiplyScalar(radius);
      points.push(cur.clone());
    }
    cracks.push({ points, start });
  }
  return cracks;
}
