import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { Document, WebIO } from '@gltf-transform/core';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '..', 'public', 'assets', '3d');

function sphere(radius = 1, w = 24, h = 12) {
  const pos = [], nor = [], uv = [], idx = [];
  for (let y = 0; y <= h; y++) {
    const v = y / h, lat = v * Math.PI;
    for (let x = 0; x <= w; x++) {
      const u = x / w, lon = u * Math.PI * 2;
      const sx = Math.cos(lon) * Math.sin(lat), sy = Math.cos(lat), sz = Math.sin(lon) * Math.sin(lat);
      pos.push(sx * radius, sy * radius, sz * radius);
      nor.push(sx, sy, sz);
      uv.push(u, 1 - v);
    }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const a = y * (w + 1) + x, b = a + w + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}

function box(s = 1, sx = 1, sy = 1, sz = 1) {
  const r = s / 2;
  const V = [[-r, -r, -r], [r, -r, -r], [r, r, -r], [-r, r, -r], [-r, -r, r], [r, -r, r], [r, r, r], [-r, r, r]];
  const pos = [], nor = [], uv = [], ix = [];
  const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const faces = [[0, 1, 2, 3, 0, 0, -1], [4, 5, 6, 7, 0, 0, 1], [0, 4, 7, 3, -1, 0, 0], [1, 5, 6, 2, 1, 0, 0], [3, 2, 6, 7, 0, 1, 0], [0, 1, 5, 4, 0, -1, 0]];
  let off = 0;
  for (const f of faces) {
    const [ia, ib, ic, id, nx, ny, nz] = f;
    for (const vi of [V[ia], V[ib], V[ic], V[id]]) pos.push(vi[0] * sx, vi[1] * sy, vi[2] * sz);
    for (let k = 0; k < 4; k++) { nor.push(nx, ny, nz); uv.push(uvs[k][0], uvs[k][1]); }
    for (const t of [0, 1, 2, 0, 2, 3]) ix.push(off + t);
    off += 4;
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(ix) };
}

async function makeGLB(name, geom, matColor) {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const posAcc = doc.createAccessor().setType('VEC3').setArray(geom.pos).setBuffer(buffer);
  const norAcc = doc.createAccessor().setType('VEC3').setArray(geom.nor).setBuffer(buffer);
  const uvAcc = doc.createAccessor().setType('VEC2').setArray(geom.uv).setBuffer(buffer);
  const idxAcc = doc.createAccessor().setType('SCALAR').setArray(geom.idx).setBuffer(buffer);
  const prim = doc.createPrimitive().setAttribute('POSITION', posAcc).setAttribute('NORMAL', norAcc).setAttribute('TEXCOORD_0', uvAcc).setIndices(idxAcc);
  const mat = doc.createMaterial().setBaseColorFactor(matColor).setRoughnessFactor(0.1).setMetallicFactor(0.0);
  prim.setMaterial(mat);
  doc.createMesh().addPrimitive(prim);
  doc.createNode().setMesh(doc.getRoot().listMeshes()[0]);
  doc.createScene().addChild(doc.getRoot().listNodes()[0]);
  const io = new WebIO();
  const glb = await io.writeBinary(doc);
  writeFileSync(resolve(OUT, name + '.glb'), Buffer.from(glb));
  console.log('OK', name, (glb.byteLength / 1024).toFixed(1) + 'KB');
}

await makeGLB('lens', sphere(0.9), [0.85, 0.9, 1, 0.25]);
await makeGLB('bar', box(1, 3, 0.5, 0.5), [0.85, 0.9, 1, 0.25]);
await makeGLB('cube', box(1.2, 1, 1, 1), [0.85, 0.9, 1, 0.25]);
console.log('FluidGlass assets created.');
