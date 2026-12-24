import * as THREE from "three";
import { mulberry32 } from "./geom";
import { TREE_GEO, lambert } from "./meshes";
import { BIOMES, type TerrainField } from "./terrain";
import type { LevelDef } from "./types";

const deckGeo = new THREE.BoxGeometry(1, 1, 1);
const pineTrunkGeo = new THREE.CylinderGeometry(0.11, 0.17, 1, 6);
const pineConeGeo = new THREE.ConeGeometry(1, 1, 6);
const rockGeo = new THREE.DodecahedronGeometry(1, 0);
const tuftGeo = new THREE.ConeGeometry(0.32, 0.46, 5);
const cragGeo = new THREE.ConeGeometry(1, 1, 6);
const obeliskGeo = new THREE.CylinderGeometry(0.16, 0.32, 1, 4);
const chevronGeo = new THREE.ConeGeometry(0.24, 0.42, 3);
chevronGeo.rotateX(Math.PI / 2);

function stdMat(hex: string, roughness = 0.88, metalness = 0.02): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: hex,
    flatShading: true,
    roughness,
    metalness,
  });
  material.userData.unique = true;
  return material;
}

export function buildScenery(level: LevelDef, terrain: TerrainField, mobile: boolean): THREE.Group {
  const root = new THREE.Group();
  root.name = "scenery";
  const step = mobile ? 0.78 : 0.55;
  root.add(buildGround(level, terrain, step));
  root.add(buildSkirt(level, terrain, step));
  const water = buildWater(level, terrain, mobile ? 0.9 : 0.68);
  if (water) root.add(water);
  addRiverStones(root, level, terrain, mobile);
  addBridges(root, level, terrain);
  addHills(root, level, terrain);
  addLandmarks(root, level, terrain);
  addProps(root, level, terrain, mobile);
  addChevrons(root, level, terrain);
  return root;
}

export function disposeScenery(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.userData.uniqueGeo && mesh.geometry) mesh.geometry.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
    for (const material of materials) {
      if (material.userData.unique) material.dispose();
    }
  });
}

function buildGround(level: LevelDef, terrain: TerrainField, step: number): THREE.Mesh {
  const x0 = -level.spanX / 2;
  const z0 = -level.spanZ / 2;
  const nx = Math.ceil(level.spanX / step);
  const nz = Math.ceil(level.spanZ / step);
  const sx = level.spanX / nx;
  const sz = level.spanZ / nz;
  const positions: number[] = [];
  const colors: number[] = [];
  const color = new THREE.Color();
  for (let z = 0; z <= nz; z++) {
    for (let x = 0; x <= nx; x++) {
      const wx = x0 + x * sx;
      const wz = z0 + z * sz;
      const sample = terrain.rgb(wx, wz);
      color.setRGB(sample.r, sample.g, sample.b, THREE.SRGBColorSpace);
      positions.push(wx, terrain.height(wx, wz), wz);
      colors.push(color.r, color.g, color.b);
    }
  }
  const indices: number[] = [];
  const row = nx + 1;
  for (let z = 0; z < nz; z++) {
    for (let x = 0; x < nx; x++) {
      const a = z * row + x;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, d, a, d, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.93,
    metalness: 0,
  });
  material.userData.unique = true;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.userData.uniqueGeo = true;
  mesh.name = "ground";
  return mesh;
}

function buildSkirt(level: LevelDef, terrain: TerrainField, step: number): THREE.Mesh {
  const look = BIOMES[level.biome];
  const x0 = -level.spanX / 2;
  const z0 = -level.spanZ / 2;
  const nx = Math.ceil(level.spanX / step);
  const nz = Math.ceil(level.spanZ / step);
  const sx = level.spanX / nx;
  const sz = level.spanZ / nz;
  const bottomY = level.id === 6 ? -5.6 : -4.8;

  const ring: { x: number; z: number; y: number }[] = [];
  for (let x = 0; x <= nx; x++) {
    const wx = x0 + x * sx;
    ring.push({ x: wx, z: z0, y: terrain.height(wx, z0) });
  }
  for (let z = 1; z <= nz; z++) {
    const wz = z0 + z * sz;
    ring.push({ x: x0 + level.spanX, z: wz, y: terrain.height(x0 + level.spanX, wz) });
  }
  for (let x = nx - 1; x >= 0; x--) {
    const wx = x0 + x * sx;
    ring.push({ x: wx, z: z0 + level.spanZ, y: terrain.height(wx, z0 + level.spanZ) });
  }
  for (let z = nz - 1; z >= 1; z--) {
    const wz = z0 + z * sz;
    ring.push({ x: x0, z: wz, y: terrain.height(x0, wz) });
  }

  const topCol = new THREE.Color(look.skirtTop);
  const rockCol = new THREE.Color(look.skirtRock);
  const deepCol = rockCol.clone().multiplyScalar(0.58);
  const tmp = new THREE.Color();

  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const pushTri = (
    ax: number, ay: number, az: number, ac: THREE.Color,
    bx: number, by: number, bz: number, bc: THREE.Color,
    cx: number, cy: number, cz: number, cc: THREE.Color,
  ) => {
    const base = positions.length / 3;
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    colors.push(ac.r, ac.g, ac.b, bc.r, bc.g, bc.b, cc.r, cc.g, cc.b);
    indices.push(base, base + 1, base + 2);
  };

  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    const ay = Math.max(a.y, level.islands ? -0.12 : -3.0);
    const by = Math.max(b.y, level.islands ? -0.12 : -3.0);
    const midYa = ay - 0.45;
    const midYb = by - 0.45;
    const shade = 0.88 + 0.22 * Math.sin(i * 1.7);
    tmp.copy(rockCol).multiplyScalar(shade);

    pushTri(a.x, ay, a.z, topCol, b.x, by, b.z, topCol, b.x, midYb, b.z, topCol);
    pushTri(a.x, ay, a.z, topCol, b.x, midYb, b.z, topCol, a.x, midYa, a.z, topCol);

    const taper = 0.968;
    const ax2 = a.x * taper;
    const az2 = a.z * taper;
    const bx2 = b.x * taper;
    const bz2 = b.z * taper;
    pushTri(a.x, midYa, a.z, tmp, b.x, midYb, b.z, tmp, bx2, bottomY, bz2, deepCol);
    pushTri(a.x, midYa, a.z, tmp, bx2, bottomY, bz2, deepCol, ax2, bottomY, az2, deepCol);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.95,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  material.userData.unique = true;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.userData.uniqueGeo = true;
  mesh.name = "skirt";
  return mesh;
}

function buildWater(level: LevelDef, terrain: TerrainField, step: number): THREE.Mesh | null {
  const look = BIOMES[level.biome];
  const x0 = -level.spanX / 2;
  const z0 = -level.spanZ / 2;
  const nx = Math.ceil(level.spanX / step);
  const nz = Math.ceil(level.spanZ / step);
  const sx = level.spanX / nx;
  const sz = level.spanZ / nz;
  const waterY = level.id === 6 ? -1.45 : -0.1;

  const hasWater = new Uint8Array(nx * nz);
  let any = false;
  for (let z = 0; z < nz; z++) {
    for (let x = 0; x < nx; x++) {
      const cx = x0 + (x + 0.5) * sx;
      const cz = z0 + (z + 0.5) * sz;
      if (terrain.water(cx, cz) || terrain.height(cx, cz) < waterY + 0.08) {
        hasWater[z * nx + x] = 1;
        any = true;
      }
    }
  }
  if (!any) return null;

  const mask = new Uint8Array(nx * nz);
  for (let z = 0; z < nz; z++) {
    for (let x = 0; x < nx; x++) {
      let hit = 0;
      for (let dz = -1; dz <= 1 && !hit; dz++) {
        const zz = z + dz;
        if (zz < 0 || zz >= nz) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if (xx >= 0 && xx < nx && hasWater[zz * nx + xx]) {
            hit = 1;
            break;
          }
        }
      }
      mask[z * nx + x] = hit;
    }
  }

  const positions: number[] = [];
  const indices: number[] = [];
  const vertIndex = new Int32Array((nx + 1) * (nz + 1)).fill(-1);
  const getV = (vx: number, vz: number): number => {
    const id = vz * (nx + 1) + vx;
    if (vertIndex[id] >= 0) return vertIndex[id];
    const wx = x0 + vx * sx;
    const wz = z0 + vz * sz;
    const ripple = Math.sin(wx * 1.4 + wz * 0.9) * 0.015;
    const idx = positions.length / 3;
    positions.push(wx, waterY + ripple, wz);
    vertIndex[id] = idx;
    return idx;
  };

  for (let z = 0; z < nz; z++) {
    for (let x = 0; x < nx; x++) {
      if (!mask[z * nx + x]) continue;
      const a = getV(x, z);
      const b = getV(x + 1, z);
      const c = getV(x, z + 1);
      const d = getV(x + 1, z + 1);
      indices.push(a, c, d, a, d, b);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: look.waterDay,
    emissive: new THREE.Color(look.waterNight),
    emissiveIntensity: 0.05,
    roughness: 0.22,
    metalness: 0.16,
    transparent: true,
    opacity: 0.9,
    flatShading: true,
  });
  material.userData.unique = true;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.userData.uniqueGeo = true;
  mesh.userData.waterDay = look.waterDay;
  mesh.userData.waterNight = look.waterNight;
  mesh.name = "water";
  return mesh;
}

function addRiverStones(root: THREE.Group, level: LevelDef, terrain: TerrainField, mobile: boolean): void {
  if (!level.rivers.length && !level.islands) return;
  const look = BIOMES[level.biome];
  const rng = mulberry32(level.seed * 31 + 11);
  const maxStones = mobile ? 18 : 34;
  const stones = new THREE.InstancedMesh(rockGeo, stdMat("#ffffff", 0.78), maxStones);
  stones.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  const waterY = level.id === 6 ? -1.45 : -0.1;
  let count = 0;
  for (let i = 0; i < 180 && count < maxStones; i++) {
    const x = (rng() - 0.5) * level.spanX * 0.9;
    const z = (rng() - 0.5) * level.spanZ * 0.9;
    if (!terrain.water(x, z)) continue;
    const s = 0.16 + rng() * 0.28;
    dummy.position.set(x, waterY + s * 0.22, z);
    dummy.rotation.set(rng() * 0.4, rng() * 6, rng() * 0.4);
    dummy.scale.set(s * 1.15, s * 0.55, s);
    dummy.updateMatrix();
    stones.setMatrixAt(count, dummy.matrix);
    tint.set(rng() > 0.35 ? look.rock : look.snow);
    stones.setColorAt(count, tint);
    count++;
  }
  if (count === 0) {
    stones.material.dispose();
    return;
  }
  stones.count = count;
  stones.instanceMatrix.needsUpdate = true;
  if (stones.instanceColor) stones.instanceColor.needsUpdate = true;
  root.add(stones);
}

function addBridges(root: THREE.Group, level: LevelDef, terrain: TerrainField): void {
  const plankMat = lambert("#b88956");
  const beamMat = lambert("#6e492c");
  const pierMat = lambert("#b8b0a0");

  for (const bridge of level.bridges ?? []) {
    const dx = bridge.x2 - bridge.x1;
    const dz = bridge.z2 - bridge.z1;
    const len = Math.hypot(dx, dz) || 0.1;
    const y1 = terrain.height(bridge.x1, bridge.z1);
    const y2 = terrain.height(bridge.x2, bridge.z2);
    const midY = (y1 + y2) / 2 + 0.14;
    const slopeAng = Math.atan2(y2 - y1, len);
    const width = bridge.w * 1.65;

    const group = new THREE.Group();
    group.position.set((bridge.x1 + bridge.x2) / 2, midY, (bridge.z1 + bridge.z2) / 2);
    group.rotation.y = Math.atan2(-dz, dx);

    const deckWrap = new THREE.Group();
    deckWrap.rotation.z = slopeAng;
    group.add(deckWrap);

    // Planked deck + darker underside girder
    const deck = new THREE.Mesh(deckGeo, plankMat);
    deck.scale.set(len + 0.3, 0.18, width);
    deck.castShadow = true;
    deck.receiveShadow = true;
    deckWrap.add(deck);

    const girder = new THREE.Mesh(deckGeo, beamMat);
    girder.scale.set(len + 0.1, 0.24, width * 0.84);
    girder.position.y = -0.18;
    girder.castShadow = true;
    deckWrap.add(girder);

    // Side rails & railing posts
    for (const side of [-1, 1]) {
      const zOff = side * (width / 2 - 0.08);
      const rail = new THREE.Mesh(deckGeo, beamMat);
      rail.scale.set(len + 0.2, 0.09, 0.09);
      rail.position.set(0, 0.44, zOff);
      rail.castShadow = true;
      deckWrap.add(rail);

      const postCount = Math.max(3, Math.round(len / 1.4));
      for (let i = 0; i < postCount; i++) {
        const px = -len / 2 + (i / (postCount - 1)) * len;
        const end = i === 0 || i === postCount - 1;
        const post = new THREE.Mesh(deckGeo, end ? pierMat : beamMat);
        post.scale.set(end ? 0.28 : 0.11, end ? 0.68 : 0.5, end ? 0.28 : 0.11);
        post.position.set(px, end ? 0.26 : 0.22, zOff);
        post.castShadow = true;
        deckWrap.add(post);
      }
    }

    // Tall stone/timber support piers reaching down into the river/gorge/sea!
    const pierCount = Math.max(2, Math.round(len / 2.2) + 1);
    const pierH = level.id === 6 ? 4.4 : 2.6;
    for (let i = 0; i < pierCount; i++) {
      const px = -len / 2 + (i / (pierCount - 1)) * len;
      for (const side of [-1, 1]) {
        const pier = new THREE.Mesh(deckGeo, pierMat);
        pier.scale.set(0.36, pierH, 0.36);
        pier.position.set(px, -pierH / 2 - 0.12, side * (width * 0.38));
        pier.castShadow = true;
        pier.receiveShadow = true;
        group.add(pier);
      }
    }

    root.add(group);
  }
}

function addHills(root: THREE.Group, level: LevelDef, terrain: TerrainField): void {
  const look = BIOMES[level.biome];
  const rng = mulberry32(level.seed * 23 + 7);
  const mainMat = stdMat(look.mountain, 0.88);
  const darkMat = stdMat(look.mountainDark, 0.9);
  const capMat = stdMat(look.snow, 0.8);

  for (const hill of level.hills) {
    if (Math.hypot(hill.x - level.castle.x, hill.z - level.castle.z) < hill.r * 0.45) continue;
    const baseY = terrain.height(hill.x, hill.z);
    const cluster = new THREE.Group();
    cluster.position.set(hill.x, baseY - 0.35, hill.z);

    const peakH = hill.h * 1.35 + 1.4;
    const peakR = hill.r * 0.42;
    const main = new THREE.Mesh(cragGeo, mainMat);
    main.scale.set(peakR, peakH, peakR * 0.92);
    main.position.set(0, peakH * 0.36, 0);
    main.rotation.y = rng() * Math.PI;
    main.castShadow = true;
    main.receiveShadow = true;
    cluster.add(main);

    if (peakH > 2.2 && level.biome !== "desert" && level.biome !== "swamp") {
      const cap = new THREE.Mesh(cragGeo, capMat);
      cap.scale.set(peakR * 0.46, peakH * 0.42, peakR * 0.42);
      cap.position.set(0, peakH * 0.68, 0);
      cap.rotation.y = main.rotation.y;
      cap.receiveShadow = true;
      cluster.add(cap);
    }

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + rng() * 0.7;
      const dist = peakR * (0.48 + rng() * 0.25);
      const fh = peakH * (0.46 + rng() * 0.24);
      const fr = peakR * (0.48 + rng() * 0.22);
      const shoulder = new THREE.Mesh(cragGeo, i % 2 === 0 ? darkMat : mainMat);
      shoulder.scale.set(fr, fh, fr * 0.9);
      shoulder.position.set(Math.cos(ang) * dist, fh * 0.28, Math.sin(ang) * dist);
      shoulder.rotation.y = rng() * Math.PI;
      shoulder.castShadow = true;
      shoulder.receiveShadow = true;
      cluster.add(shoulder);
    }

    root.add(cluster);
  }
}

/** Biome-specific sculptural landmarks (necropolis obelisks, desert sandstone spires, etc.) */
function addLandmarks(root: THREE.Group, level: LevelDef, terrain: TerrainField): void {
  const look = BIOMES[level.biome];
  if (level.id === 9) {
    // Ancient weathered stone obelisks along the ziggurat steps
    const obMat = stdMat(look.cliff, 0.86);
    const coords = [
      [-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6],
      [-8.6, -2.5], [8.6, 2.5], [-2.5, 8.6], [2.5, -8.6],
    ];
    for (const [ox, oz] of coords) {
      if (terrain.road(ox, oz)) continue;
      if (level.pads.some((p) => Math.hypot(p.x - ox, p.z - oz) < 2.2)) continue;
      const y = terrain.height(ox, oz);
      const ob = new THREE.Mesh(obeliskGeo, obMat);
      ob.scale.set(1.1, 2.1, 1.1);
      ob.position.set(ox, y + 0.85, oz);
      ob.rotation.y = Math.PI / 4;
      ob.castShadow = true;
      ob.receiveShadow = true;
      root.add(ob);
    }
  } else if (level.id === 4) {
    // Red sandstone canyon rock spires atop the flanking mesas
    const mesaMat = stdMat(look.cliff, 0.9);
    const coords = [[-2, -9.2], [5.5, -9.5], [11.5, -8.2], [-1, 9.4], [6.5, 9.5], [12, 8.2]];
    for (const [mx, mz] of coords) {
      const y = terrain.height(mx, mz);
      const spire = new THREE.Mesh(obeliskGeo, mesaMat);
      spire.scale.set(2.2, 1.8, 1.8);
      spire.position.set(mx, y + 0.55, mz);
      spire.castShadow = true;
      spire.receiveShadow = true;
      root.add(spire);
    }
  }
}

function addProps(root: THREE.Group, level: LevelDef, terrain: TerrainField, mobile: boolean): void {
  const look = BIOMES[level.biome];
  const rng = mulberry32(level.seed * 17 + 3);
  const maxTrees = mobile ? 76 : 132;
  const maxRocks = mobile ? 26 : 42;
  const maxTufts = mobile ? 36 : 70;

  const trunkMat = stdMat(look.trunk, 0.92);
  const crownMat = stdMat("#ffffff", 0.84);
  const rockMat = stdMat("#ffffff", 0.86);
  const tuftMat = stdMat("#ffffff", 0.9);

  const trunk = new THREE.InstancedMesh(pineTrunkGeo, trunkMat, maxTrees);
  const crownBot = new THREE.InstancedMesh(pineConeGeo, crownMat, maxTrees);
  const crownMid = new THREE.InstancedMesh(pineConeGeo, crownMat, maxTrees);
  const crownTop = new THREE.InstancedMesh(pineConeGeo, crownMat, maxTrees);
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, maxRocks);
  const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, maxTufts);

  trunk.castShadow = false;
  crownBot.castShadow = !mobile;
  crownMid.castShadow = !mobile;
  crownTop.castShadow = false;
  crownBot.receiveShadow = true;
  crownMid.receiveShadow = true;
  crownTop.receiveShadow = true;
  rocks.castShadow = !mobile;
  rocks.receiveShadow = true;
  tufts.castShadow = false;
  tufts.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const cBot = new THREE.Color();
  const cMid = new THREE.Color();
  const cTop = new THREE.Color();
  const cRock = new THREE.Color();
  const colA = new THREE.Color(look.treeA);
  const colB = new THREE.Color(look.treeB);
  const colTip = new THREE.Color(look.treeTip);

  let treeCount = 0;
  let rockCount = 0;
  let tuftCount = 0;

  const canPlace = (x: number, z: number, padClear: number, maxSlope = 0.4): boolean => {
    if (Math.abs(x) > level.spanX * 0.47 || Math.abs(z) > level.spanZ * 0.47) return false;
    if (terrain.water(x, z) || terrain.road(x, z) || terrain.ice(x, z)) return false;
    if (Math.hypot(x - level.castle.x, z - level.castle.z) < 3.4) return false;
    if (level.pads.some((pad) => Math.hypot(pad.x - x, pad.z - z) < padClear)) return false;
    if (terrain.height(x, z) < 0.0) return false;
    if (terrain.slope(x, z) > maxSlope) return false;
    return true;
  };

  const placeTree = (x: number, z: number) => {
    const h = terrain.height(x, z);
    const s = 0.72 + rng() * 0.62;
    const rot = rng() * Math.PI * 2;
    const shade = 0.9 + rng() * 0.2;

    dummy.position.set(x, h + 0.22 * s, z);
    dummy.rotation.set(0, rot, 0);
    dummy.scale.set(s, 0.58 * s, s);
    dummy.updateMatrix();
    trunk.setMatrixAt(treeCount, dummy.matrix);

    dummy.position.set(x, h + 0.76 * s, z);
    dummy.rotation.set(0, rot, 0);
    dummy.scale.set(0.72 * s, 0.92 * s, 0.72 * s);
    dummy.updateMatrix();
    crownBot.setMatrixAt(treeCount, dummy.matrix);

    dummy.position.set(x, h + 1.24 * s, z);
    dummy.rotation.set(0, rot + 0.52, 0);
    dummy.scale.set(0.56 * s, 0.88 * s, 0.56 * s);
    dummy.updateMatrix();
    crownMid.setMatrixAt(treeCount, dummy.matrix);

    dummy.position.set(x, h + 1.7 * s, z);
    dummy.rotation.set(0, rot + 1.05, 0);
    dummy.scale.set(0.36 * s, 0.78 * s, 0.36 * s);
    dummy.updateMatrix();
    crownTop.setMatrixAt(treeCount, dummy.matrix);

    cBot.copy(colB).multiplyScalar(shade);
    cMid.copy(colA).multiplyScalar(shade);
    cTop.copy(colTip).multiplyScalar(shade);
    crownBot.setColorAt(treeCount, cBot);
    crownMid.setColorAt(treeCount, cMid);
    crownTop.setColorAt(treeCount, cTop);
    treeCount++;
  };

  for (let g = 0; g < 18 && treeCount < maxTrees; g++) {
    const gx = (rng() - 0.5) * level.spanX * 0.88;
    const gz = (rng() - 0.5) * level.spanZ * 0.88;
    if (!canPlace(gx, gz, 2.5, 0.38)) continue;
    const groveSize = 3 + Math.floor(rng() * 5);
    for (let k = 0; k < groveSize && treeCount < maxTrees; k++) {
      const ang = rng() * Math.PI * 2;
      const rad = 0.6 + rng() * 2.4;
      const tx = gx + Math.cos(ang) * rad;
      const tz = gz + Math.sin(ang) * rad;
      if (canPlace(tx, tz, 2.35, 0.38)) placeTree(tx, tz);
    }
  }

  for (let n = 0; n < 480 && (treeCount < maxTrees || rockCount < maxRocks || tuftCount < maxTufts); n++) {
    const x = (rng() - 0.5) * level.spanX * 0.92;
    const z = (rng() - 0.5) * level.spanZ * 0.92;
    if (!canPlace(x, z, 2.3, 0.45)) continue;
    const h = terrain.height(x, z);
    const roll = rng();
    if (roll < 0.45 && treeCount < maxTrees && terrain.slope(x, z) < 0.38) {
      placeTree(x, z);
    } else if (roll < 0.72 && rockCount < maxRocks) {
      const s = 0.24 + rng() * 0.46;
      dummy.position.set(x, h + s * 0.2, z);
      dummy.rotation.set(rng() * 0.5, rng() * 6, rng() * 0.5);
      dummy.scale.set(s * 1.15, s * 0.68, s * 0.95);
      dummy.updateMatrix();
      rocks.setMatrixAt(rockCount, dummy.matrix);
      cRock.set(rng() > 0.45 ? look.rock : look.rockB);
      rocks.setColorAt(rockCount, cRock);
      rockCount++;
    } else if (tuftCount < maxTufts && terrain.slope(x, z) < 0.35) {
      const s = 0.65 + rng() * 0.65;
      dummy.position.set(x, h + 0.14 * s, z);
      dummy.rotation.set((rng() - 0.5) * 0.25, rng() * 6, (rng() - 0.5) * 0.25);
      dummy.scale.set(s, s * 0.85, s);
      dummy.updateMatrix();
      tufts.setMatrixAt(tuftCount, dummy.matrix);
      cMid.copy(rng() > 0.4 ? colA : colTip).multiplyScalar(0.85 + rng() * 0.25);
      tufts.setColorAt(tuftCount, cMid);
      tuftCount++;
    }
  }

  trunk.count = treeCount;
  crownBot.count = treeCount;
  crownMid.count = treeCount;
  crownTop.count = treeCount;
  rocks.count = rockCount;
  tufts.count = tuftCount;

  for (const inst of [trunk, crownBot, crownMid, crownTop, rocks, tufts]) {
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }

  root.add(trunk, crownBot, crownMid, crownTop, rocks, tufts);
}

function addChevrons(root: THREE.Group, level: LevelDef, terrain: TerrainField): void {
  const mat = lambert("#f2dca0");
  for (const path of level.paths) {
    for (let i = 0; i < path.points.length - 1; i++) {
      const a = path.points[i];
      const b = path.points[i + 1];
      const mx = (a.x + b.x) / 2;
      const mz = (a.z + b.z) / 2;
      if (terrain.water(mx, mz)) continue;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const marker = new THREE.Mesh(chevronGeo, mat);
      marker.scale.set(0.85, 0.25, 0.85);
      marker.position.set(mx, terrain.height(mx, mz) + 0.08, mz);
      marker.rotation.y = Math.atan2(dx, dz);
      marker.receiveShadow = true;
      root.add(marker);
    }
  }
}

void TREE_GEO;
