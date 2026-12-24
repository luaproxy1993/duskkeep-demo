import * as THREE from "three";
import type { Branch, BuildingKind, EnemyId, UnitId, WeaponId } from "./types";

const box = new THREE.BoxGeometry(1, 1, 1);
const cone = new THREE.ConeGeometry(1, 1, 6);
const cone4 = new THREE.ConeGeometry(1, 1, 4);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 8);
const cylTaper = new THREE.CylinderGeometry(0.78, 1, 1, 8);
const ico = new THREE.IcosahedronGeometry(1, 0);
const oct = new THREE.OctahedronGeometry(1, 0);

const mats = new Map<string, THREE.MeshStandardMaterial>();
const basics = new Map<string, THREE.MeshBasicMaterial>();

// Shared night-responsive glowing materials
const windowMat = new THREE.MeshStandardMaterial({
  color: "#ffd98a",
  emissive: new THREE.Color("#ff9d3b"),
  emissiveIntensity: 0.25,
  roughness: 0.4,
  metalness: 0,
  flatShading: true,
});
const brazierMat = new THREE.MeshStandardMaterial({
  color: "#ffb84d",
  emissive: new THREE.Color("#ff7b24"),
  emissiveIntensity: 0.55,
  roughness: 0.3,
  metalness: 0,
  flatShading: true,
});
const runeMat = new THREE.MeshStandardMaterial({
  color: "#8ff5eb",
  emissive: new THREE.Color("#42e6d8"),
  emissiveIntensity: 0.65,
  roughness: 0.25,
  metalness: 0.1,
  flatShading: true,
});

export function setNightGlow(t: number): void {
  const k = Math.max(0, Math.min(1, t));
  windowMat.emissiveIntensity = 0.18 + k * 2.15;
  brazierMat.emissiveIntensity = 0.45 + k * 2.35;
  runeMat.emissiveIntensity = 0.55 + k * 1.45;
}

export function lambert(hex: string, emissive = "", intensity = 0): THREE.MeshStandardMaterial {
  const key = "s|" + hex + "|" + emissive + "|" + intensity;
  let material = mats.get(key);
  if (!material) {
    material = new THREE.MeshStandardMaterial({
      color: hex,
      flatShading: true,
      roughness: 0.84,
      metalness: 0.04,
      emissive: new THREE.Color(emissive || "#000000"),
      emissiveIntensity: intensity,
    });
    mats.set(key, material);
  }
  return material;
}

function metal(hex: string, roughness = 0.36, metalness = 0.58): THREE.MeshStandardMaterial {
  const key = "m|" + hex + "|" + roughness + "|" + metalness;
  let material = mats.get(key);
  if (!material) {
    material = new THREE.MeshStandardMaterial({
      color: hex,
      flatShading: true,
      roughness,
      metalness,
    });
    mats.set(key, material);
  }
  return material;
}

export function basic(hex: string, opacity = 1): THREE.MeshBasicMaterial {
  const key = hex + "|" + opacity;
  let material = basics.get(key);
  if (!material) {
    material = new THREE.MeshBasicMaterial({
      color: hex,
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity >= 1,
    });
    basics.set(key, material);
  }
  return material;
}

function part(
  parent: THREE.Object3D,
  hex: string | THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  name = "",
  cast = true,
): THREE.Mesh {
  const mat = typeof hex === "string" ? lambert(hex) : hex;
  const mesh = new THREE.Mesh(box, mat);
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.name = name;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function prim(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  hex: string | THREE.Material,
  sx: number,
  sy: number,
  sz: number,
  x: number,
  y: number,
  z: number,
  name = "",
  cast = true,
): THREE.Mesh {
  const mat = typeof hex === "string" ? lambert(hex) : hex;
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.scale.set(sx, sy, sz);
  mesh.position.set(x, y, z);
  mesh.name = name;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function marker(parent: THREE.Object3D, name: string, x: number, y: number, z: number): THREE.Object3D {
  const node = new THREE.Object3D();
  node.name = name;
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

function gableRoof(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  hex: string,
  trimHex = "#5e3d26",
  rotY = 0,
): void {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const slopeLen = Math.hypot(w * 0.56, h);
  const angle = Math.atan2(h, w * 0.52);
  const left = new THREE.Mesh(box, lambert(hex));
  left.scale.set(slopeLen, 0.09, d + 0.16);
  left.position.set(-w * 0.27, h * 0.5, 0);
  left.rotation.z = angle;
  left.castShadow = true;
  left.receiveShadow = true;
  g.add(left);

  const right = new THREE.Mesh(box, lambert(hex));
  right.scale.set(slopeLen, 0.09, d + 0.16);
  right.position.set(w * 0.27, h * 0.5, 0);
  right.rotation.z = -angle;
  right.castShadow = true;
  right.receiveShadow = true;
  g.add(right);

  // Ridge beam
  part(g, trimHex, 0.1, 0.1, d + 0.2, 0, h + 0.02, 0, "", false);
  // Inner gable fill prism (approximated with stepped wall)
  part(g, "#efe5d2", w * 0.72, h * 0.55, d * 0.94, 0, h * 0.26, 0, "", false);
  part(g, "#efe5d2", w * 0.38, h * 0.35, d * 0.94, 0, h * 0.62, 0, "", false);
  parent.add(g);
}

function addMerlons(
  parent: THREE.Object3D,
  w: number,
  d: number,
  y: number,
  hex: string,
  countX: number,
  countZ: number,
): void {
  const mw = 0.22;
  const mh = 0.22;
  const md = 0.2;
  for (let i = 0; i < countX; i++) {
    const t = countX === 1 ? 0 : -w / 2 + mw / 2 + (i / (countX - 1)) * (w - mw);
    part(parent, hex, mw, mh, md, t, y, -d / 2 + md / 2, "", true);
    part(parent, hex, mw, mh, md, t, y, d / 2 - md / 2, "", true);
  }
  for (let i = 1; i < countZ - 1; i++) {
    const t = -d / 2 + md / 2 + (i / (countZ - 1)) * (d - md);
    part(parent, hex, md, mh, mw, -w / 2 + md / 2, y, t, "", true);
    part(parent, hex, md, mh, mw, w / 2 - md / 2, y, t, "", true);
  }
}

export function makeKing(weapon: WeaponId): THREE.Group {
  const group = new THREE.Group();
  group.name = "king";
  const gold = metal("#f2c244", 0.28, 0.72);
  const steel = metal("#d6dde6", 0.32, 0.65);

  // Sculpted white warhorse
  part(group, "#f6f2e9", 0.68, 0.42, 1.18, 0, 0.66, 0.04); // barrel
  part(group, "#ede7dc", 0.56, 0.36, 0.38, 0, 0.68, -0.44); // chest
  // Royal blue & gold saddle cloth / caparison
  part(group, "#1d5c8c", 0.74, 0.28, 0.58, 0, 0.7, 0.04);
  part(group, gold, 0.76, 0.07, 0.6, 0, 0.56, 0.04, "", false);
  // Arched neck & head
  const neck = part(group, "#f2ede3", 0.26, 0.42, 0.32, 0, 0.94, -0.5);
  neck.rotation.x = 0.32;
  const head = part(group, "#faf7f0", 0.22, 0.22, 0.46, 0, 1.08, -0.78);
  head.rotation.x = 0.18;
  part(group, "#3b322c", 0.14, 0.12, 0.14, 0, 1.04, -1.01, "", false); // muzzle
  part(group, gold, 0.25, 0.06, 0.1, 0, 1.1, -0.72, "", false); // bridle
  part(group, "#f6f2e9", 0.06, 0.12, 0.06, -0.07, 1.22, -0.66, "", false); // ear L
  part(group, "#f6f2e9", 0.06, 0.12, 0.06, 0.07, 1.22, -0.66, "", false); // ear R
  marker(group, "nose", 0, 1.04, -1.06);

  // 4 tapered legs + dark hooves
  for (const x of [-0.21, 0.21]) {
    part(group, "#f0ebe1", 0.12, 0.48, 0.12, x, 0.26, -0.36, "leg");
    part(group, "#f0ebe1", 0.12, 0.48, 0.12, x, 0.26, 0.38, "leg");
  }
  // Flowing white mane & tail
  part(group, "#ded6c8", 0.1, 0.32, 0.18, 0, 1.02, -0.34, "", false);
  const tail = part(group, "#e5ded0", 0.12, 0.38, 0.16, 0, 0.66, 0.68);
  tail.rotation.x = 0.42;

  // Royal rider
  part(group, "#1d6c8e", 0.46, 0.46, 0.34, 0, 1.18, 0.0); // royal surcoat
  part(group, gold, 0.48, 0.08, 0.36, 0, 1.0, 0.0, "", false); // belt
  part(group, "#e8b998", 0.24, 0.24, 0.24, 0, 1.52, -0.04); // head
  marker(group, "chest", 0, 1.26, -0.06);

  // Billowing crimson royal cape
  const cape = part(group, "#c83830", 0.42, 0.56, 0.08, 0, 1.12, 0.24);
  cape.rotation.x = 0.28;

  // Iconic 3-point golden crown
  part(group, gold, 0.28, 0.09, 0.28, 0, 1.66, -0.04, "", false);
  part(group, gold, 0.06, 0.12, 0.06, -0.1, 1.75, -0.12, "", false);
  part(group, gold, 0.07, 0.15, 0.07, 0, 1.77, -0.14, "", false);
  part(group, gold, 0.06, 0.12, 0.06, 0.1, 1.75, -0.12, "", false);

  // Distinct weapon
  if (weapon === "heavy") {
    // Heavy war-crossbow
    part(group, "#5a3822", 0.12, 0.1, 0.62, 0.26, 1.26, -0.3);
    part(group, steel, 0.58, 0.08, 0.1, 0.26, 1.28, -0.48);
    part(group, gold, 0.08, 0.08, 0.28, 0.26, 1.32, -0.52, "", false);
  } else if (weapon === "rune") {
    // Arcane rune bow with glowing cyan crystal tips
    const limbT = part(group, "#3e5878", 0.07, 0.42, 0.07, 0.28, 1.44, -0.28);
    limbT.rotation.x = -0.35;
    const limbB = part(group, "#3e5878", 0.07, 0.42, 0.07, 0.28, 1.12, -0.28);
    limbB.rotation.x = 0.35;
    prim(group, oct, runeMat, 0.09, 0.12, 0.09, 0.28, 1.62, -0.36, "", false);
    prim(group, oct, runeMat, 0.09, 0.12, 0.09, 0.28, 0.94, -0.36, "", false);
    part(group, runeMat, 0.05, 0.05, 0.42, 0.28, 1.28, -0.42, "", false);
  } else {
    // Sleek recurve hunting bow
    const limbT = part(group, "#7d4e2a", 0.06, 0.4, 0.06, 0.28, 1.42, -0.26);
    limbT.rotation.x = -0.38;
    const limbB = part(group, "#7d4e2a", 0.06, 0.4, 0.06, 0.28, 1.12, -0.26);
    limbB.rotation.x = 0.38;
    part(group, "#f5e6c4", 0.04, 0.04, 0.44, 0.28, 1.27, -0.4, "", false);
  }
  return group;
}

export function makeUnit(unit: UnitId): THREE.Group {
  const group = new THREE.Group();
  group.name = unit;
  const steel = metal("#cfd8e2", 0.34, 0.6);
  const gold = metal("#e8b842", 0.3, 0.68);

  if (unit === "golem") {
    // Broad mossy stone colossus with glowing rune core
    prim(group, ico, "#7f8a96", 0.78, 0.68, 0.64, 0, 0.82, 0);
    prim(group, ico, "#568a54", 0.56, 0.28, 0.48, 0, 1.26, 0.04); // mossy shoulders
    prim(group, ico, "#6b7480", 0.44, 0.38, 0.4, 0, 1.44, -0.04); // stone head
    part(group, "#5a6370", 0.32, 0.64, 0.32, -0.64, 0.84, -0.04, "arm");
    part(group, "#5a6370", 0.32, 0.64, 0.32, 0.64, 0.84, -0.04, "arm");
    part(group, "#4d5560", 0.24, 0.42, 0.26, -0.24, 0.24, 0, "leg");
    part(group, "#4d5560", 0.24, 0.42, 0.26, 0.24, 0.24, 0, "leg");
    // Glowing rune core & eyes
    prim(group, oct, runeMat, 0.16, 0.24, 0.12, 0, 0.9, -0.34, "", false);
    part(group, brazierMat, 0.09, 0.07, 0.06, -0.12, 1.48, -0.24, "", false);
    part(group, brazierMat, 0.09, 0.07, 0.06, 0.12, 1.48, -0.24, "", false);
    return group;
  }

  if (unit === "knight") {
    // Armored bay charger + steel-clad knight with lance & plumed helm
    part(group, "#594136", 0.6, 0.36, 0.98, 0, 0.58, 0);
    part(group, "#2b5f8e", 0.64, 0.24, 0.56, 0, 0.6, 0); // caparison
    part(group, "#4a362c", 0.22, 0.3, 0.36, 0, 0.86, -0.44);
    for (const x of [-0.19, 0.19]) {
      part(group, "#3f2e26", 0.1, 0.4, 0.1, x, 0.24, -0.3, "leg");
      part(group, "#3f2e26", 0.1, 0.4, 0.1, x, 0.24, 0.3, "leg");
    }
    part(group, steel, 0.42, 0.44, 0.3, 0, 1.12, -0.02); // cuirass
    part(group, steel, 0.26, 0.24, 0.26, 0, 1.44, -0.04); // great helm
    part(group, "#d64236", 0.09, 0.2, 0.24, 0, 1.62, 0.02, "", false); // plume
    // Tall jousting lance & pennant
    part(group, "#6e482c", 0.06, 0.06, 1.48, 0.26, 1.12, -0.52);
    prim(group, cone4, steel, 0.09, 0.26, 0.09, 0.26, 1.12, -1.32, "", false).rotation.x = -Math.PI / 2;
    part(group, gold, 0.04, 0.18, 0.26, 0.26, 1.22, -1.04, "", false);
    // Heater shield
    part(group, "#2b5f8e", 0.08, 0.4, 0.32, -0.26, 1.08, -0.1, "", false);
    part(group, gold, 0.1, 0.14, 0.14, -0.27, 1.1, -0.1, "", false);
    return group;
  }

  const cloth = unit === "fire" ? "#c84632" : unit === "crossbow" ? "#2f6b54" : "#2b5f8e";
  part(group, cloth, 0.38, 0.48, 0.28, 0, 0.76, 0);
  part(group, "#e6b896", 0.22, 0.22, 0.22, 0, 1.14, 0);
  part(group, "#4c3828", 0.11, 0.4, 0.11, -0.11, 0.26, 0, "leg");
  part(group, "#4c3828", 0.11, 0.4, 0.11, 0.11, 0.26, 0, "leg");

  if (unit === "spear") {
    // Kettle helm + tall steel-tipped spear + kite shield
    prim(group, cone, steel, 0.22, 0.16, 0.22, 0, 1.3, 0);
    part(group, "#7a5230", 0.06, 0.06, 1.48, 0.2, 0.94, -0.2);
    prim(group, cone4, steel, 0.08, 0.24, 0.08, 0.2, 0.94, -1.0, "", false).rotation.x = -Math.PI / 2;
    part(group, "#2b5f8e", 0.08, 0.48, 0.34, -0.24, 0.82, -0.06, "", false);
    part(group, gold, 0.1, 0.12, 0.12, -0.25, 0.84, -0.06, "", false);
  } else if (unit === "crossbow") {
    // Forest hood + wide T-shaped crossbow
    prim(group, cone, "#235240", 0.22, 0.22, 0.22, 0, 1.3, 0.02);
    part(group, "#6d482c", 0.1, 0.09, 0.46, 0.06, 0.94, -0.28);
    part(group, steel, 0.48, 0.07, 0.09, 0.06, 0.96, -0.44);
  } else {
    // Fire archer: crimson hood + glowing ember bow
    prim(group, cone, "#9e2e24", 0.22, 0.22, 0.22, 0, 1.3, 0.02);
    part(group, "#7a3b24", 0.07, 0.52, 0.07, 0.22, 1.0, -0.22);
    prim(group, oct, brazierMat, 0.1, 0.1, 0.1, 0.22, 1.02, -0.4, "", false);
  }
  return group;
}

export function makeFoe(kind: EnemyId): THREE.Group {
  const group = new THREE.Group();
  group.name = kind;
  const eyeGlow = lambert("#ff5c38", "#ff4220", 1.8);
  const rimBone = lambert("#e8dfd2", "#ffffff", 0.18);
  const darkIron = metal("#34384a", 0.4, 0.55);

  if (kind === "bat") {
    // Sleek dark-violet winged fiend with glowing eyes
    prim(group, ico, "#342d4c", 0.22, 0.18, 0.34, 0, 0.24, 0);
    part(group, "#563b6e", 0.68, 0.05, 0.34, -0.38, 0.28, 0, "wing");
    part(group, "#563b6e", 0.68, 0.05, 0.34, 0.38, 0.28, 0, "wing");
    part(group, "#e84a5f", 0.22, 0.06, 0.08, -0.34, 0.28, -0.15, "", false);
    part(group, "#e84a5f", 0.22, 0.06, 0.08, 0.34, 0.28, -0.15, "", false);
    part(group, eyeGlow, 0.07, 0.07, 0.06, -0.07, 0.28, -0.22, "", false);
    part(group, eyeGlow, 0.07, 0.07, 0.06, 0.07, 0.28, -0.22, "", false);
    return group;
  }

  if (kind === "slime" || kind === "slimelet") {
    const s = kind === "slime" ? 0.56 : 0.34;
    prim(group, ico, lambert("#68d658", "#3ea838", 0.35), s, s * 0.82, s, 0, s * 0.68, 0);
    part(group, "#162418", 0.09, 0.09, 0.06, -s * 0.22, s * 0.82, -s * 0.55, "", false);
    part(group, "#162418", 0.09, 0.09, 0.06, s * 0.22, s * 0.82, -s * 0.55, "", false);
    return group;
  }

  if (kind === "siege") {
    // Wheeled crimson-bannered battering ram
    part(group, "#5c3a24", 0.94, 0.52, 1.38, 0, 0.58, 0);
    gableRoof(group, 0, 0.84, 0, 1.02, 0.38, 1.32, "#9e2e2a", "#3a2418");
    // Suspended ram log + iron head
    prim(group, cyl, "#7a4e30", 0.18, 1.45, 0.18, 0, 0.56, -0.42).rotation.x = Math.PI / 2;
    prim(group, oct, darkIron, 0.26, 0.26, 0.34, 0, 0.56, -1.18);
    // 4 wheels
    for (const x of [-0.52, 0.52]) {
      for (const z of [-0.42, 0.42]) {
        const w = prim(group, cyl, "#2c2420", 0.24, 0.1, 0.24, x, 0.24, z);
        w.rotation.z = Math.PI / 2;
      }
    }
    return group;
  }

  if (kind === "troll") {
    // Hulking horned cave troll with spiked club
    prim(group, ico, "#5f8c4e", 0.74, 0.86, 0.64, 0, 0.94, 0);
    prim(group, ico, "#4e7840", 0.42, 0.38, 0.38, 0, 1.64, -0.06);
    part(group, rimBone, 0.08, 0.26, 0.08, -0.24, 1.88, -0.08, "", false);
    part(group, rimBone, 0.08, 0.26, 0.08, 0.24, 1.88, -0.08, "", false);
    part(group, eyeGlow, 0.09, 0.07, 0.06, -0.11, 1.68, -0.32, "", false);
    part(group, eyeGlow, 0.09, 0.07, 0.06, 0.11, 1.68, -0.32, "", false);
    part(group, "#5a3820", 0.18, 0.18, 1.05, 0.56, 1.08, -0.32, "arm");
    part(group, "#4a6c3c", 0.22, 0.42, 0.22, -0.22, 0.24, 0, "leg");
    part(group, "#4a6c3c", 0.22, 0.42, 0.22, 0.22, 0.24, 0, "leg");
    return group;
  }

  if (kind === "ram") {
    // Heavy armored battering ram with iron-plated roof & spiked bronze head
    part(group, "#3e2a1e", 1.06, 0.56, 1.54, 0, 0.58, 0);
    gableRoof(group, 0, 0.86, 0, 1.16, 0.44, 1.48, "#474d5e", "#2b2f3a");
    part(group, "#b83034", 0.14, 0.9, 0.48, 0, 1.32, 0.35, "", false); // crimson war banner
    prim(group, cyl, "#6e462a", 0.22, 1.75, 0.22, 0, 0.54, -0.45).rotation.x = Math.PI / 2;
    prim(group, cone4, metal("#d49b4b", 0.35, 0.7), 0.32, 0.44, 0.32, 0, 0.54, -1.42).rotation.x = -Math.PI / 2;
    for (const x of [-0.58, 0.58]) {
      for (const z of [-0.48, 0.48]) {
        const w = prim(group, cyl, "#232024", 0.26, 0.12, 0.26, x, 0.26, z);
        w.rotation.z = Math.PI / 2;
      }
    }
    return group;
  }

  if (kind === "caster") {
    // Floating hooded shadow caster with glowing violet orb & orbiting shards
    const shadowOrb = lambert("#b76eff", "#9d4edd", 2.0);
    prim(group, cone, "#261c3d", 0.44, 1.02, 0.44, 0, 0.62, 0);
    part(group, "#1b132e", 0.26, 0.26, 0.26, 0, 1.24, 0);
    prim(group, cone, "#3b235a", 0.3, 0.36, 0.3, 0, 1.48, 0.02);
    part(group, shadowOrb, 0.08, 0.06, 0.05, -0.07, 1.26, -0.14, "", false);
    part(group, shadowOrb, 0.08, 0.06, 0.05, 0.07, 1.26, -0.14, "", false);
    prim(group, oct, shadowOrb, 0.18, 0.22, 0.18, 0.36, 1.38, -0.16, "", false);
    prim(group, oct, shadowOrb, 0.1, 0.14, 0.1, -0.34, 1.12, 0.12, "", false);
    return group;
  }

  if (kind === "boss") {
    // Towering dread colossus with horned obsidian crown & glowing fiery fissures
    prim(group, ico, "#2d2846", 1.2, 1.4, 0.96, 0, 1.38, 0);
    part(group, "#b83034", 0.9, 0.36, 1.02, 0, 1.62, 0); // crimson pauldrons
    prim(group, ico, "#1f1a32", 0.64, 0.54, 0.54, 0, 2.42, -0.04);
    part(group, eyeGlow, 0.18, 0.11, 0.1, -0.2, 2.48, -0.34, "", false);
    part(group, eyeGlow, 0.18, 0.11, 0.1, 0.2, 2.48, -0.34, "", false);
    part(group, brazierMat, 0.2, 0.56, 0.12, 0, 1.45, -0.5, "", false); // molten chest fissure
    // Dusk Lord spiked obsidian-gold crown & horns
    const crownGold = metal("#e8b948", 0.32, 0.72);
    prim(group, cyl, crownGold, 0.46, 0.18, 0.46, 0, 2.72, -0.04, "", false);
    prim(group, cone4, crownGold, 0.14, 0.48, 0.14, 0, 3.04, -0.26, "", false);
    prim(group, cone4, rimBone, 0.18, 0.74, 0.18, -0.48, 2.86, -0.04);
    prim(group, cone4, rimBone, 0.18, 0.74, 0.18, 0.48, 2.86, -0.04);
    part(group, "#5a1d4a", 1.28, 1.28, 0.16, 0, 1.35, 0.54, "", false); // royal dusk mantle
    // Massive warhammer arm
    part(group, darkIron, 0.38, 1.22, 0.38, 0.92, 1.24, -0.1, "arm");
    part(group, "#b83034", 0.56, 0.44, 0.44, 0.92, 0.62, -0.42);
    return group;
  }

  if (kind === "thrower") {
    // Crimson-hooded skirmisher with bright javelin
    part(group, "#a83232", 0.36, 0.5, 0.28, 0, 0.72, 0);
    part(group, rimBone, 0.2, 0.2, 0.2, 0, 1.1, 0);
    prim(group, cone, "#7a2024", 0.22, 0.22, 0.22, 0, 1.26, 0.02);
    part(group, eyeGlow, 0.06, 0.05, 0.05, -0.06, 1.12, -0.11, "", false);
    part(group, eyeGlow, 0.06, 0.05, 0.05, 0.06, 1.12, -0.11, "", false);
    part(group, "#7a5230", 0.07, 0.07, 0.92, 0.24, 0.96, -0.26);
    prim(group, cone4, rimBone, 0.08, 0.2, 0.08, 0.24, 0.96, -0.76, "", false).rotation.x = -Math.PI / 2;
    return group;
  }

  if (kind === "necro") {
    // Tall hooded violet necromancer with glowing arcane staff
    prim(group, cone, "#302446", 0.42, 0.96, 0.42, 0, 0.52, 0);
    part(group, rimBone, 0.22, 0.22, 0.22, 0, 1.16, 0);
    prim(group, cone, "#221836", 0.26, 0.3, 0.26, 0, 1.36, 0.02);
    part(group, runeMat, 0.07, 0.06, 0.05, -0.06, 1.18, -0.12, "", false);
    part(group, runeMat, 0.07, 0.06, 0.05, 0.06, 1.18, -0.12, "", false);
    part(group, "#4a382c", 0.06, 1.12, 0.06, 0.28, 0.86, -0.08);
    prim(group, oct, runeMat, 0.14, 0.18, 0.14, 0.28, 1.48, -0.08, "", false);
    return group;
  }

  // Default "barrel" raider: crisp crimson-and-bone raider that pops vividly at night!
  prim(group, cyl, "#b83634", 0.34, 0.56, 0.34, 0, 0.58, 0);
  prim(group, cyl, darkIron, 0.36, 0.08, 0.36, 0, 0.72, 0);
  part(group, "#342828", 0.12, 0.28, 0.12, -0.15, 0.22, 0.04, "leg");
  part(group, "#342828", 0.12, 0.28, 0.12, 0.15, 0.22, 0.04, "leg");
  part(group, rimBone, 0.28, 0.24, 0.24, 0, 0.98, 0);
  prim(group, cone4, darkIron, 0.24, 0.22, 0.24, 0, 1.18, 0);
  part(group, eyeGlow, 0.06, 0.05, 0.05, -0.07, 1.0, -0.13, "", false);
  part(group, eyeGlow, 0.06, 0.05, 0.05, 0.07, 1.0, -0.13, "", false);
  part(group, rimBone, 0.09, 0.12, 0.46, 0.26, 0.72, -0.22);
  return group;
}

function rubble(parent: THREE.Object3D): void {
  part(parent, "#8a8278", 0.8, 0.22, 0.5, -0.18, 0.11, 0.06, "rubble", true);
  part(parent, "#6f6860", 0.48, 0.18, 0.42, 0.28, 0.09, -0.14, "rubble", true);
  part(parent, "#7a5234", 0.65, 0.08, 0.1, 0.02, 0.22, 0.08, "rubble", true).rotation.y = 0.5;
}

function addTowerCap(parent: THREE.Object3D, x: number, y: number, z: number, r: number, h: number, hex: string): void {
  const mesh = prim(parent, cone, hex, r, h, r, x, y, z);
  mesh.rotation.y = Math.PI / 6;
}

export function makeStructure(
  kind: BuildingKind,
  tier: number,
  branch: Branch | null,
  unit: UnitId | null,
  wheat: boolean,
  len: number,
  gate: boolean,
): THREE.Group {
  const root = new THREE.Group();
  const intact = new THREE.Group();
  intact.name = "intact";
  const ruin = new THREE.Group();
  ruin.name = "ruin";
  rubble(ruin);
  root.add(intact, ruin);

  const stoneLight = "#ece3d0";
  const stoneMid = "#d6cab4";
  const stoneDark = "#9e9688";
  const timber = "#6e462a";
  const roofRed = "#b84434";
  const roofRoyal = "#2c4c78";
  const gold = metal("#ebc046", 0.3, 0.7);
  const iron = metal("#424856", 0.42, 0.58);

  if (kind === "castle") {
    const tall = branch === "a" ? 1.28 : 1;
    const extra = tier >= 3 ? 0.38 : tier >= 2 ? 0.18 : 0;
    const keepH = 1.65 * tall + extra;

    // Deep grounding stone plinth (anchors cleanly into elevated cliff terraces)
    part(intact, "#7c766c", 2.84, 1.4, 2.54, 0, -0.68, 0, "", false);
    // Layered stone plinth & steps
    part(intact, stoneDark, 2.75, 0.34, 2.45, 0, 0.17, 0);
    part(intact, stoneMid, 2.48, 0.42, 2.18, 0, 0.52, 0);
    addMerlons(intact, 2.48, 2.18, 0.82, stoneLight, 6, 5);

    // Central keep body
    part(intact, stoneLight, 1.56, keepH, 1.44, 0, 0.72 + keepH / 2, 0);
    // Keep parapet ledge & crenellations
    const topY = 0.72 + keepH;
    part(intact, stoneMid, 1.72, 0.18, 1.6, 0, topY + 0.06, 0);
    addMerlons(intact, 1.72, 1.6, topY + 0.24, stoneLight, 4, 4);

    // Pitched royal-blue/slate keep roof + golden finial
    const spire = prim(intact, cone4, roofRoyal, 1.15, 0.92, 1.08, 0, topY + 0.62, 0);
    spire.rotation.y = Math.PI / 4;
    prim(intact, oct, gold, 0.14, 0.2, 0.14, 0, topY + 1.14, 0, "", false);

    // Flagpole & crimson-gold royal banner
    part(intact, timber, 0.06, 0.78, 0.06, 0, topY + 1.42, 0, "", false);
    part(intact, "#cc3a32", 0.48, 0.24, 0.05, 0.24, topY + 1.62, 0, "", false);
    part(intact, gold, 0.14, 0.12, 0.06, 0.22, topY + 1.62, 0, "", false);

    // 4 Corner watch turrets with mini conical roofs
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tx = sx * 1.08;
        const tz = sz * 0.94;
        const th = 1.25 + extra * 0.6;
        prim(intact, cyl, stoneMid, 0.26, th, 0.26, tx, 0.34 + th / 2, tz);
        addTowerCap(intact, tx, 0.34 + th + 0.24, tz, 0.34, 0.48, roofRed);
      }
    }

    // Arched timber gatehouse + glowing windows + flanking braziers
    part(intact, stoneMid, 0.72, 0.76, 0.24, 0, 0.72, -0.78);
    part(intact, timber, 0.46, 0.56, 0.16, 0, 0.64, -0.86);
    part(intact, iron, 0.42, 0.06, 0.18, 0, 0.72, -0.87, "", false);
    // Warm glowing windows on all 4 sides
    part(intact, windowMat, 0.18, 0.28, 0.06, -0.34, 1.38, -0.73, "", false);
    part(intact, windowMat, 0.18, 0.28, 0.06, 0.34, 1.38, -0.73, "", false);
    part(intact, windowMat, 0.18, 0.28, 0.06, 0, 1.48, 0.73, "", false);
    part(intact, windowMat, 0.06, 0.28, 0.18, -0.79, 1.42, 0, "", false);
    part(intact, windowMat, 0.06, 0.28, 0.18, 0.79, 1.42, 0, "", false);
    // Gatehouse braziers
    prim(intact, oct, brazierMat, 0.12, 0.14, 0.12, -0.44, 0.92, -0.96, "", false);
    prim(intact, oct, brazierMat, 0.12, 0.14, 0.12, 0.44, 0.92, -0.96, "", false);

    if (tier >= 2) {
      // Side rampart wings / timber hoarding
      part(intact, timber, 0.68, 0.24, 0.42, 1.12, 1.28, -0.18);
      part(intact, gold, 0.36, 0.36, 0.08, 0, 1.14, -0.84, "", false);
    }
    if (branch === "b") {
      part(intact, gold, 0.46, 0.68, 0.08, -1.16, 1.36, -0.1, "", false);
      part(intact, "#cc3a32", 0.32, 0.48, 0.1, -1.16, 1.36, -0.12, "", false);
    }
  } else if (kind === "house") {
    const copies = branch === "a" ? 3 : 1;
    for (let i = 0; i < copies; i++) {
      const cx = (i - (copies - 1) / 2) * 0.98;
      const cz = copies === 3 ? (i === 1 ? -0.16 : 0.14) : 0;
      const h = copies === 3 && i === 1 ? 0.82 : 0.7;
      // Deep stone footing + warm plaster body + dark timber corner posts
      part(intact, stoneDark, 0.94, 1.25, 0.86, cx, -0.46, cz, "", false);
      part(intact, stoneDark, 0.92, 0.16, 0.84, cx, 0.08, cz);
      part(intact, "#f4ecdc", 0.86, h, 0.78, cx, 0.16 + h / 2, cz);
      for (const sx of [-0.41, 0.41]) {
        for (const sz of [-0.37, 0.37]) {
          part(intact, timber, 0.08, h + 0.02, 0.08, cx + sx, 0.16 + h / 2, cz + sz, "", false);
        }
      }
      // Overhanging terracotta pitched gable roof
      gableRoof(intact, cx, 0.16 + h, cz, 0.96, 0.52, 0.86, roofRed);
      // Stone chimney
      part(intact, stoneMid, 0.18, 0.44, 0.18, cx + 0.24, 0.16 + h + 0.36, cz + 0.16);
      // Door & glowing windows
      part(intact, timber, 0.2, 0.34, 0.06, cx - 0.14, 0.32, cz - 0.4, "", false);
      part(intact, windowMat, 0.16, 0.18, 0.06, cx + 0.18, 0.5, cz - 0.4, "", false);
      part(intact, windowMat, 0.06, 0.18, 0.16, cx + 0.44, 0.5, cz, "", false);
    }
    if (branch === "b") {
      // Watch-house stone parapet turret + glowing lantern
      part(intact, stoneMid, 0.54, 1.05, 0.54, 0.72, 0.54, 0.16);
      addMerlons(intact, 0.58, 0.58, 1.14, stoneLight, 2, 2);
      prim(intact, oct, brazierMat, 0.14, 0.16, 0.14, 0.72, 1.24, 0.16, "", false);
    }
  } else if (kind === "field") {
    // Tilled earth bed + low wooden fence + golden wheat rows
    part(intact, "#6a4c32", 1.72, 0.08, 1.28, 0, 0.04, 0, "", false);
    const crop = wheat ? "#ebbf48" : "#4ea854";
    const cropHi = wheat ? "#f7d972" : "#6cc464";
    for (let i = 0; i < 5; i++) {
      const rx = -0.64 + i * 0.32;
      part(intact, i % 2 === 0 ? crop : cropHi, 0.2, 0.36 + (i % 2) * 0.08, 0.96, rx, 0.24, 0, "", false);
    }
    // Fence posts & rails
    for (const fx of [-0.84, 0.84]) {
      for (const fz of [-0.62, 0.62]) {
        part(intact, timber, 0.08, 0.38, 0.08, fx, 0.19, fz, "", false);
      }
      part(intact, timber, 0.05, 0.05, 1.26, fx, 0.28, 0, "", false);
    }
    part(intact, timber, 1.68, 0.05, 0.05, 0, 0.28, 0.62, "", false);
    if (wheat) {
      // Golden hay bale accent
      prim(groupOr(intact), cyl, "#f0c858", 0.2, 0.3, 0.2, 0.66, 0.2, -0.44).rotation.z = Math.PI / 2;
    }
  } else if (kind === "mill") {
    const h = branch === "a" ? 1.85 : 1.5;
    // Deep stone plinth + tapered windmill tower + timber belt
    prim(intact, cyl, "#7c766c", 0.88, 1.3, 0.88, 0, -0.62, 0, "", false);
    prim(intact, cyl, stoneDark, 0.84, 0.32, 0.84, 0, 0.16, 0);
    prim(intact, cylTaper, stoneLight, 0.72, h, 0.72, 0, 0.32 + h / 2, 0);
    prim(intact, cyl, timber, 0.68, 0.1, 0.68, 0, 0.32 + h * 0.52, 0);
    // Conical terracotta roof + finial
    addTowerCap(intact, 0, 0.32 + h + 0.36, 0, 0.86, 0.74, roofRed);
    prim(intact, oct, gold, 0.1, 0.14, 0.1, 0, 0.32 + h + 0.76, 0, "", false);
    // Arched door & glowing window
    part(intact, timber, 0.24, 0.44, 0.1, 0, 0.52, -0.66, "", false);
    part(intact, windowMat, 0.16, 0.2, 0.08, 0, 0.32 + h * 0.7, 0.6, "", false);
    // 4-blade wooden lattice windmill sails (always present & rotating via name="blade"!)
    const blades = new THREE.Group();
    blades.name = "blade";
    blades.position.set(0, 0.32 + h * 0.74, -0.74);
    const sailLen = branch === "b" ? 1.75 : 1.45;
    const sailCol = branch === "b" ? "#f7e2a4" : "#f5eedc";
    part(blades, timber, 0.12, 0.12, 0.2, 0, 0, 0.08, "", false); // hub
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = (i * Math.PI) / 2 + Math.PI / 4;
      part(arm, timber, 0.07, sailLen * 0.55, 0.05, 0, sailLen * 0.28, 0, "", false);
      part(arm, sailCol, 0.22, sailLen * 0.42, 0.03, 0.1, sailLen * 0.34, -0.02, "", false);
      blades.add(arm);
    }
    intact.add(blades);
  } else if (kind === "wall") {
    const length = Math.max(2.2, len);
    const h = branch === "a" ? 1.52 : 1.2;
    const wallCol = branch === "a" ? stoneLight : stoneMid;

    const addMerlonRow = (xStart: number, span: number) => {
      const count = Math.max(2, Math.floor(span / 0.48));
      for (let i = 0; i < count; i++) {
        const mx = xStart + ((i + 0.5) / count) * span;
        part(intact, stoneLight, 0.24, 0.22, 0.22, mx, h + 0.12, -0.14);
        part(intact, stoneLight, 0.24, 0.18, 0.16, mx, h + 0.1, 0.16);
      }
    };

    if (gate) {
      const side = Math.max(0.75, (length - 1.28) / 2);
      // Deep grounding wall foundations + left & right ramparts
      part(intact, "#7c766c", length + 0.4, 1.35, 0.62, 0, -0.66, 0, "", false);
      part(intact, stoneDark, side, 0.26, 0.58, -(side / 2 + 0.64), 0.13, 0);
      part(intact, wallCol, side, h, 0.48, -(side / 2 + 0.64), h / 2, 0);
      part(intact, stoneDark, side, 0.26, 0.58, side / 2 + 0.64, 0.13, 0);
      part(intact, wallCol, side, h, 0.48, side / 2 + 0.64, h / 2, 0);
      addMerlonRow(-(side + 0.64), side);
      addMerlonRow(0.64, side);
      // Central arched timber-and-iron gatehouse
      part(intact, stoneLight, 0.26, h + 0.34, 0.64, -0.64, (h + 0.34) / 2, 0);
      part(intact, stoneLight, 0.26, h + 0.34, 0.64, 0.64, (h + 0.34) / 2, 0);
      part(intact, stoneLight, 1.48, 0.34, 0.62, 0, h + 0.18, 0);
      addMerlonRow(-0.68, 1.36);
      part(intact, timber, 1.06, 0.96, 0.16, 0, 0.48, 0, "", false);
      part(intact, iron, 1.04, 0.08, 0.18, 0, 0.68, 0, "", false);
      part(intact, iron, 1.04, 0.08, 0.18, 0, 0.32, 0, "", false);
    } else {
      part(intact, "#7c766c", length + 0.4, 1.35, 0.62, 0, -0.66, 0, "", false);
      part(intact, stoneDark, length, 0.26, 0.58, 0, 0.13, 0);
      part(intact, wallCol, length, h, 0.48, 0, h / 2, 0);
      addMerlonRow(-length / 2, length);
    }

    // End bastion pillars with glowing braziers
    for (const sx of [-1, 1]) {
      const px = sx * (length / 2);
      part(intact, stoneLight, 0.56, h + 0.28, 0.66, px, (h + 0.28) / 2, 0);
      prim(intact, oct, brazierMat, 0.12, 0.14, 0.12, px, h + 0.38, 0, "", false);
    }

    if (branch === "a") {
      // Reinforced stone buttresses
      const nBut = Math.max(2, Math.floor(length / 1.4));
      for (let i = 0; i < nBut; i++) {
        const bx = -length / 2 + 0.5 + (i / Math.max(1, nBut - 1)) * (length - 1);
        if (gate && Math.abs(bx) < 0.85) continue;
        part(intact, stoneDark, 0.22, h * 0.72, 0.74, bx, h * 0.36, 0);
      }
    }
    if (branch === "b") {
      // Iron spikes along the outer face
      const nSpikes = Math.max(5, Math.floor(length / 0.55));
      for (let i = 0; i < nSpikes; i++) {
        const sx = -length / 2 + 0.35 + (i / Math.max(1, nSpikes - 1)) * (length - 0.7);
        const sp = prim(intact, cone4, iron, 0.1, 0.38, 0.1, sx, 0.45, 0.36);
        sp.rotation.x = 0.72;
      }
    }
  } else if (kind === "tower" && branch === "c") {
    // Icy cyan low-poly crystal Frost Spire
    const frostStone = "#b8d0dc";
    const frostDark = "#6e8b9c";
    const crystalMat = lambert("#7bf3ff", "#38bdf8", 1.25);
    const crystalDeep = lambert("#38bdf8", "#0ea5e9", 0.85);
    const h = tier >= 2 ? 2.85 : 2.35;
    prim(intact, cyl, "#6e7f8c", 0.78, 1.35, 0.78, 0, -0.65, 0, "", false);
    prim(intact, cyl, frostDark, 0.74, 0.38, 0.74, 0, 0.19, 0);
    prim(intact, cylTaper, frostStone, 0.56, h, 0.56, 0, 0.38 + h / 2, 0);
    const topY = 0.38 + h;
    // Icy parapet & glowing crystal prisms
    prim(intact, cyl, frostDark, 0.7, 0.24, 0.7, 0, topY, 0);
    prim(intact, oct, crystalMat, 0.42, tier >= 2 ? 1.18 : 0.92, 0.42, 0, topY + (tier >= 2 ? 0.82 : 0.65), 0, "", false);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const sx = Math.cos(ang) * 0.46;
      const sz = Math.sin(ang) * 0.46;
      prim(intact, cone4, crystalDeep, 0.16, 0.52, 0.16, sx, topY + 0.34, sz, "", false);
    }
    if (tier >= 2) {
      // Orbiting glacier crown crystal shards
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        prim(intact, oct, crystalMat, 0.13, 0.22, 0.13, Math.cos(ang) * 0.66, topY + 0.95, Math.sin(ang) * 0.66, "", false);
      }
    }
  } else if (kind === "tower") {
    const sniper = branch === "b";
    const h = sniper ? 3.2 : branch === "a" ? 2.25 : 2.45;
    const r = sniper ? 0.46 : 0.62;
    // Deep stone base + tapered shaft
    prim(intact, cyl, "#7c766c", r + 0.18, 1.35, r + 0.18, 0, -0.65, 0, "", false);
    prim(intact, cyl, stoneDark, r + 0.14, 0.38, r + 0.14, 0, 0.19, 0);
    prim(intact, cylTaper, stoneLight, r, h, r, 0, 0.38 + h / 2, 0);
    // Flared timber hoarding / parapet
    const topY = 0.38 + h;
    prim(intact, cyl, timber, r + 0.18, 0.36, r + 0.18, 0, topY - 0.06, 0);
    prim(intact, cyl, stoneMid, r + 0.14, 0.16, r + 0.14, 0, topY + 0.16, 0);
    // Overhanging roof (royal-slate tall spire for sniper, terracotta for default/rapid)
    addTowerCap(intact, 0, topY + (sniper ? 0.68 : 0.46), 0, r + 0.34, sniper ? 1.1 : 0.72, sniper ? roofRoyal : roofRed);
    prim(intact, oct, gold, 0.1, 0.16, 0.1, 0, topY + (sniper ? 1.26 : 0.86), 0, "", false);
    // Glowing brazier & arrow slits
    prim(intact, oct, brazierMat, 0.13, 0.16, 0.13, 0, topY + 0.04, -(r + 0.2), "", false);
    part(intact, windowMat, 0.12, 0.24, 0.08, 0, 0.38 + h * 0.56, -r * 0.86, "", false);
    part(intact, "#282220", 0.08, 0.28, 0.08, 0, 0.38 + h * 0.3, -r * 0.92, "", false);
    if (branch === "a") {
      // Twin-bolt repeater mount
      part(intact, timber, 0.68, 0.12, 0.22, 0, topY + 0.02, -r * 0.6);
      part(intact, iron, 0.58, 0.08, 0.12, 0, topY + 0.1, -r * 0.82);
    }
  } else {
    // Barracks: stone foundation + timber hall + overhanging pitched roof + weapon rack + tall heraldic banner
    part(intact, "#7c766c", 2.42, 1.3, 1.4, 0, -0.62, 0, "", false);
    part(intact, stoneDark, 2.36, 0.22, 1.34, 0, 0.11, 0);
    part(intact, "#e8dec8", 2.16, 0.84, 1.14, 0, 0.64, 0);
    for (const sx of [-1.04, 0, 1.04]) {
      part(intact, timber, 0.12, 0.88, 1.18, sx, 0.64, 0, "", false);
    }
    gableRoof(intact, 0, 1.06, 0, 1.36, 0.54, 2.3, roofRed, "#5e3d26", Math.PI / 2);
    // Front door, glowing window & mounted shields
    part(intact, timber, 0.44, 0.56, 0.1, 0, 0.5, -0.58, "", false);
    part(intact, windowMat, 0.2, 0.2, 0.08, -0.62, 0.68, -0.58, "", false);
    part(intact, windowMat, 0.2, 0.2, 0.08, 0.62, 0.68, -0.58, "", false);
    prim(intact, cyl, metal("#c8d2de"), 0.16, 0.05, 0.16, 0.56, 0.4, -0.62, "", false).rotation.x = Math.PI / 2;
    // Tall heraldic banner pole
    const banner =
      unit === "knight"
        ? "#d6dde6"
        : unit === "fire"
          ? "#e65a28"
          : unit === "crossbow"
            ? "#347a5c"
            : unit === "golem"
              ? "#8a96a6"
              : "#2b5f8e";
    part(intact, timber, 0.08, 1.85, 0.08, -0.96, 1.1, -0.46, "", false);
    part(intact, banner, 0.56, 0.34, 0.06, -0.68, 1.82, -0.46, "", false);
    part(intact, gold, 0.12, 0.12, 0.12, -0.96, 2.04, -0.46, "", false);
  }
  return root;
}

function groupOr(g: THREE.Group): THREE.Group {
  return g;
}

export function makePad(kind: BuildingKind): THREE.Group {
  const group = new THREE.Group();
  const tint =
    kind === "tower"
      ? "#b84434"
      : kind === "barracks"
        ? "#2b5f8e"
        : kind === "wall"
          ? "#8c867c"
          : kind === "mill" || kind === "field"
            ? "#4fa856"
            : kind === "castle"
              ? "#ebc046"
              : "#c85a3a";
  // Octagonal stone foundation ring + grounding plinth + warm gold rim + miniature emblem
  prim(group, cyl, "#968e80", 0.84, 0.9, 0.84, 0, -0.44, 0, "", false);
  prim(group, cyl, "#cfc4ae", 0.82, 0.1, 0.82, 0, 0.05, 0, "", false);
  prim(group, cyl, "#ebe2cf", 0.64, 0.13, 0.64, 0, 0.065, 0, "", false);
  prim(group, cyl, metal("#e6bc4a", 0.35, 0.55), 0.72, 0.04, 0.72, 0, 0.12, 0, "", false);
  if (kind === "tower") {
    prim(group, cyl, tint, 0.16, 0.36, 0.16, 0, 0.3, 0, "", false);
    prim(group, cone, tint, 0.22, 0.2, 0.22, 0, 0.56, 0, "", false);
  } else if (kind === "wall") {
    part(group, tint, 0.52, 0.2, 0.16, 0, 0.24, 0, "", false);
  } else {
    part(group, tint, 0.24, 0.22, 0.24, 0, 0.24, 0, "", false);
    prim(group, cone4, tint, 0.22, 0.18, 0.22, 0, 0.44, 0, "", false).rotation.y = Math.PI / 4;
  }
  return group;
}

export function makeCoin(): THREE.Mesh {
  const mesh = new THREE.Mesh(cyl, metal("#f2c444", 0.25, 0.78));
  mesh.scale.set(0.24, 0.07, 0.24);
  mesh.castShadow = true;
  return mesh;
}

export function makeShot(kind: string): THREE.Mesh {
  const fire = kind === "fire";
  const frost = kind === "frost";
  const shadow = kind === "shadow";
  const mark = kind === "mark";
  const enemy = kind === "enemy";
  const hex = frost ? "#7bf3ff" : shadow ? "#c77dff" : fire ? "#ff8438" : mark ? "#6ef5e8" : enemy ? "#ff5448" : kind === "bolt" ? "#eef4ff" : "#fff0b0";
  // Bright unlit/emissive projectile so arrows & bolts streak vividly across the night battlefield!
  const mesh = new THREE.Mesh(frost || shadow ? oct : box, basic(hex));
  const heavy = kind === "bolt" || enemy || frost || shadow;
  mesh.scale.set(heavy ? (frost || shadow ? 0.2 : 0.11) : 0.07, heavy ? (frost || shadow ? 0.2 : 0.11) : 0.07, frost || shadow ? 0.28 : fire ? 0.42 : 0.72);
  return mesh;
}

const labels = new Map<string, THREE.CanvasTexture>();

export function makeLabel(text: string, ink = "#1c2a28"): THREE.Sprite {
  const key = ink + "|" + text;
  let texture = labels.get(key);
  if (!texture) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 256, 96);
      ctx.font = "700 60px Palatino, 'Songti SC', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 10;
      ctx.strokeStyle = "rgba(250, 245, 232, 0.88)";
      ctx.strokeText(text, 128, 50);
      ctx.fillStyle = ink;
      ctx.fillText(text, 128, 50);
    }
    texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    labels.set(key, texture);
  }
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(1.7, 0.64, 1);
  return sprite;
}

const priceBadges = new Map<string, THREE.CanvasTexture>();

export function makePriceBadge(text: string, affordable = true): THREE.Sprite {
  const key = (affordable ? "1|" : "0|") + text;
  let texture = priceBadges.get(key);
  if (!texture) {
    const size = 192;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const cx = size / 2;
      const cy = size / 2;
      ctx.clearRect(0, 0, size, size);

      // Soft outer drop shadow
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 68, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(8, 12, 18, 0.52)";
      ctx.fill();
      ctx.restore();

      // Main dark-slate badge disc
      const grad = ctx.createRadialGradient(cx - 14, cy - 18, 8, cx, cy, 68);
      if (affordable) {
        grad.addColorStop(0, "#2f3542");
        grad.addColorStop(1, "#161a22");
      } else {
        grad.addColorStop(0, "#2c2926");
        grad.addColorStop(1, "#1a1816");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 64, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Crisp metallic ring
      ctx.lineWidth = 10;
      ctx.strokeStyle = affordable ? "#f3c552" : "#8b7d6b";
      ctx.stroke();

      // Subtle inner rim highlight
      ctx.beginPath();
      ctx.arc(cx, cy, 55, 0, Math.PI * 2);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = affordable ? "rgba(255, 240, 190, 0.45)" : "rgba(200, 185, 165, 0.2)";
      ctx.stroke();

      // High-contrast bold price numeral
      const fontSize = text.length >= 2 ? 72 : 84;
      ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 10;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(10, 12, 18, 0.9)";
      ctx.strokeText(text, cx, cy + 3);
      ctx.fillStyle = affordable ? "#fff4cc" : "#c7baa4";
      ctx.fillText(text, cx, cy + 3);
    }
    texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    priceBadges.set(key, texture);
  }
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false })
  );
  sprite.scale.set(1.42, 1.42, 1);
  sprite.renderOrder = 10;
  return sprite;
}

export const TREE_GEO = { trunk: cyl, crown: cone, rock: ico };
