import type { Vec } from "./types";

/** Local +X after rotation.y = rot lands on (cos rot, -sin rot). */
export function yawDir(rot: number): Vec {
  return { x: Math.cos(rot), z: -Math.sin(rot) };
}

export function wallEnds(x: number, z: number, rot: number, len: number): [Vec, Vec] {
  const d = yawDir(rot);
  const hx = d.x * len * 0.5;
  const hz = d.z * len * 0.5;
  return [
    { x: x - hx, z: z - hz },
    { x: x + hx, z: z + hz },
  ];
}

export function distPointSeg(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): { d: number; cx: number; cz: number; t: number } {
  const abx = bx - ax;
  const abz = bz - az;
  const ab2 = abx * abx + abz * abz || 1e-6;
  let t = ((px - ax) * abx + (pz - az) * abz) / ab2;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + abx * t;
  const cz = az + abz * t;
  return { d: Math.hypot(px - cx, pz - cz), cx, cz, t };
}

export function distPolyline(px: number, pz: number, pts: Vec[]): number {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    best = Math.min(best, distPointSeg(px, pz, a.x, a.z, b.x, b.z).d);
  }
  if (pts.length === 1) best = Math.hypot(px - pts[0].x, pz - pts[0].z);
  return best;
}

export function nearestOnPolyline(px: number, pz: number, pts: Vec[]): Vec {
  let bestD = 1e9;
  let best: Vec = pts[0] ?? { x: px, z: pz };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const hit = distPointSeg(px, pz, a.x, a.z, b.x, b.z);
    if (hit.d < bestD) {
      bestD = hit.d;
      best = { x: hit.cx, z: hit.cz };
    }
  }
  return best;
}

export function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Wall long axis perpendicular to a path direction, so the segment crosses the road. */
export function rotAcross(dx: number, dz: number): number {
  const len = Math.hypot(dx, dz) || 1;
  const lx = -dz / len;
  const lz = dx / len;
  return Math.atan2(-lz, lx);
}
