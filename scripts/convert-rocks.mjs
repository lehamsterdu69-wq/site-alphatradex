import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import sharp from 'sharp';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { Vector3, Box3 } from 'three';
import { Document, WebIO } from '@gltf-transform/core';
import { KHRMeshQuantization } from '@gltf-transform/extensions';
import { dedup, simplify, prune, textureCompress, weld, quantize } from '@gltf-transform/functions';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEX_SIZE = 512;

function findTex(dir, suffix) {
  const f = readdirSync(dir).find(n => n.endsWith(suffix));
  return f ? join(dir, f) : null;
}
async function pngBytes(file) {
  return sharp(file).resize(TEX_SIZE, TEX_SIZE, { fit: 'fill' }).ensureAlpha().png({ quality: 80 }).toBuffer();
}

async function convertOne(srcDir, outPath, rockName) {
  const objPath = join(srcDir, 'meshes', 'visual', rockName + '.obj');
  const texDir = join(srcDir, 'materials', 'textures');
  const objText = readFileSync(objPath, 'utf-8');
  const group = new OBJLoader().parse(objText);

  const box = new Box3().setFromObject(group);
  const size = new Vector3(); box.getSize(size);
  const center = new Vector3(); box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 2.0 / maxDim;

  let mesh = null;
  group.traverse(c => { if (c.isMesh && !mesh) mesh = c; });
  if (!mesh) throw new Error('no mesh in ' + rockName);
  const geom = mesh.geometry;
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const uv = geom.attributes.uv;
  const idx = geom.index;
  const vCount = pos.count;

  const posArr = new Float32Array(vCount * 3);
  const v = new Vector3();
  for (let i = 0; i < vCount; i++) {
    v.fromBufferAttribute(pos, i).sub(center).multiplyScalar(scale);
    posArr[i*3] = v.x; posArr[i*3+1] = v.y; posArr[i*3+2] = v.z;
  }
  const norArr = nor ? new Float32Array(vCount * 3) : null;
  if (nor) for (let i = 0; i < vCount; i++) {
    v.fromBufferAttribute(nor, i).normalize();
    norArr[i*3] = v.x; norArr[i*3+1] = v.y; norArr[i*3+2] = v.z;
  }
  const uvArr = uv ? new Float32Array(uv.count * 2) : null;
  if (uv) for (let i = 0; i < uv.count; i++) { uvArr[i*2] = uv.getX(i); uvArr[i*2+1] = uv.getY(i); }
  const idxArr = idx ? new Uint32Array(idx.array) : null;

  const colorFile = findTex(texDir, '_color.png');
  const normalFile = findTex(texDir, '_normal.png');
  const roughFile = findTex(texDir, '_roughness.png');
  const metalFile = findTex(texDir, '_metalness.png');
  const colorPng = colorFile ? await pngBytes(colorFile) : null;
  const normalPng = normalFile ? await pngBytes(normalFile) : null;
  const roughPng = roughFile ? await pngBytes(roughFile) : null;
  const metalPng = metalFile ? await pngBytes(metalFile) : null;

  // Merge rough+metal
  let mrPng = null;
  if (roughFile && metalFile) {
    const rRaw = await sharp(roughFile).resize(TEX_SIZE,TEX_SIZE,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const mRaw = await sharp(metalFile).resize(TEX_SIZE,TEX_SIZE,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const w=rRaw.info.width,h=rRaw.info.height;
    const mrBuf=Buffer.alloc(w*h*4);
    for(let i=0;i<w*h*4;i+=4){mrBuf[i]=0;mrBuf[i+1]=rRaw.data[i];mrBuf[i+2]=mRaw.data[i];mrBuf[i+3]=255;}
    mrPng = await sharp(mrBuf,{raw:{width:w,height:h,channels:4}}).png({quality:80}).toBuffer();
  }

  const doc = new Document();
  doc.createExtension(KHRMeshQuantization);
  const buffer = doc.createBuffer();
  const posAcc = doc.createAccessor().setType('VEC3').setArray(posArr).setBuffer(buffer);
  const norAcc = norArr ? doc.createAccessor().setType('VEC3').setArray(norArr).setBuffer(buffer) : null;
  const uvAcc = uvArr ? doc.createAccessor().setType('VEC2').setArray(uvArr).setBuffer(buffer) : null;
  const idxAcc = idxArr ? doc.createAccessor().setType('SCALAR').setArray(idxArr).setBuffer(buffer) : null;

  const prim = doc.createPrimitive();
  prim.setAttribute('POSITION', posAcc);
  if (norAcc) prim.setAttribute('NORMAL', norAcc);
  if (uvAcc) prim.setAttribute('TEXCOORD_0', uvAcc);
  if (idxAcc) prim.setIndices(idxAcc);

  const mat = doc.createMaterial();
  mat.setBaseColorFactor([0.10, 0.11, 0.15, 1.0]);
  mat.setMetallicFactor(1.0); mat.setRoughnessFactor(1.0);
  if (colorPng) mat.setBaseColorTexture(doc.createTexture().setImage(colorPng).setMimeType('image/png'));
  if (mrPng) mat.setMetallicRoughnessTexture(doc.createTexture().setImage(mrPng).setMimeType('image/png'));
  if (normalPng) mat.setNormalTexture(doc.createTexture().setImage(normalPng).setMimeType('image/png'), 1.0);
  prim.setMaterial(mat);

  doc.createMesh().addPrimitive(prim);
  const node = doc.createNode().setMesh(doc.getRoot().listMeshes()[0]);
  doc.createScene().addChild(node);

  // Optimize: weld, dedup, simplify, quantize, prune
  await doc.transform(
    weld({ tolerance: 0.0001 }),
    dedup(),
    prune(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 75 }),
  );

  const io = new WebIO();
  const glb = await io.writeBinary(doc);
  writeFileSync(outPath, Buffer.from(glb));
  console.log('OK', rockName, '->', outPath, '(' + (glb.byteLength/1024).toFixed(1) + ' KB)');
}

const OUT = resolve(__dirname, '..', 'public', 'assets', '3d');
const SRC = '/tmp';
for (const [dir, name] of [['lunar_rock0','lunar_rock0'],['lunar_rock1','lunar_rock1'],['lunar_rock2','lunar_rock2']]) {
  await convertOne(join(SRC, dir), join(OUT, name + '.glb'), name);
}
console.log('All rocks converted.');
