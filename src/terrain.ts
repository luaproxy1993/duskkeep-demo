import { distPolyline } from "./geom";
import type { BiomeId, LevelDef } from "./types";

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface BiomeLook {
  sky: string;
  fog: string;
  nightSky: string;
  nightFog: string;
  hemiSky: string;
  hemiGround: string;
  nightHemiSky: string;
  nightHemiGround: string;
  sun: string;
  moon: string;
  treeA: string;
  treeB: string;
  treeTip: string;
  rock: string;
  rockB: string;
  mountain: string;
  mountainDark: string;
  cliff: string;
  cliffDark: string;
  snow: string;
  trunk: string;
  waterDay: string;
  waterNight: string;
  bank: string;
  road: string;
  skirtTop: string;
  skirtRock: string;
}

export const BIOMES: Record<BiomeId, BiomeLook> = {
  valley: {
    sky: "#8ecae6",
    fog: "#b4dfdc",
    nightSky: "#151f3d",
    nightFog: "#1b284d",
    hemiSky: "#cde8ff",
    hemiGround: "#3b6e56",
    nightHemiSky: "#6f92e0",
    nightHemiGround: "#243056",
    sun: "#fff3d6",
    moon: "#8eb4f8",
    treeA: "#68b84c",
    treeB: "#368649",
    treeTip: "#88d45c",
    rock: "#dcd4c0",
    rockB: "#8f9eae",
    mountain: "#dfd8c6",
    mountainDark: "#7e8d9e",
    cliff: "#9ea39a",
    cliffDark: "#636c74",
    snow: "#f7f4ec",
    trunk: "#6d482e",
    waterDay: "#3ba4e6",
    waterNight: "#1f52e0",
    bank: "#c4b68c",
    road: "#c49a68",
    skirtTop: "#2b6c52",
    skirtRock: "#3d4a58",
  },
  meadow: {
    sky: "#f0c996",
    fog: "#f2d6ae",
    nightSky: "#1a1c3b",
    nightFog: "#24274f",
    hemiSky: "#ffe8c4",
    hemiGround: "#8f6230",
    nightHemiSky: "#7a92e0",
    nightHemiGround: "#2b294c",
    sun: "#ffe6b8",
    moon: "#9ab6f6",
    treeA: "#d96b2b",
    treeB: "#9e3f22",
    treeTip: "#f2a63b",
    rock: "#dfd4bf",
    rockB: "#9c8d7a",
    mountain: "#d9c8ac",
    mountainDark: "#85715c",
    cliff: "#b89f80",
    cliffDark: "#6f5d4b",
    snow: "#faf3e6",
    trunk: "#694127",
    waterDay: "#3a98c8",
    waterNight: "#1d4ed6",
    bank: "#dfc48c",
    road: "#cfa26a",
    skirtTop: "#8f622c",
    skirtRock: "#4c433c",
  },
  hills: {
    sky: "#b2d8a4",
    fog: "#cfe2bc",
    nightSky: "#182240",
    nightFog: "#202e50",
    hemiSky: "#edf5d8",
    hemiGround: "#668240",
    nightHemiSky: "#7694dc",
    nightHemiGround: "#283254",
    sun: "#fff1c8",
    moon: "#90b2f0",
    treeA: "#84ba48",
    treeB: "#4f8636",
    treeTip: "#aed65e",
    rock: "#dbd3b8",
    rockB: "#8d9278",
    mountain: "#d2ccb0",
    mountainDark: "#7c806c",
    cliff: "#b2a88c",
    cliffDark: "#6d6858",
    snow: "#f8f4e6",
    trunk: "#705036",
    waterDay: "#42a0d8",
    waterNight: "#2050d6",
    bank: "#ccb988",
    road: "#c49c68",
    skirtTop: "#5a7c38",
    skirtRock: "#4c5048",
  },
  desert: {
    sky: "#f2c682",
    fog: "#f2cc96",
    nightSky: "#1b1c3e",
    nightFog: "#252652",
    hemiSky: "#ffe6be",
    hemiGround: "#c8823c",
    nightHemiSky: "#7a88d8",
    nightHemiGround: "#2e284e",
    sun: "#fff2d4",
    moon: "#98aaf2",
    treeA: "#df7e2c",
    treeB: "#b45820",
    treeTip: "#f5a23c",
    rock: "#4a5f78",
    rockB: "#d98438",
    mountain: "#d89258",
    mountainDark: "#7c4838",
    cliff: "#c46c3e",
    cliffDark: "#6a3c36",
    snow: "#f6ead4",
    trunk: "#82542e",
    waterDay: "#369ed8",
    waterNight: "#1f4ad4",
    bank: "#e0b468",
    road: "#d8a45c",
    skirtTop: "#b87430",
    skirtRock: "#563834",
  },
  snow: {
    sky: "#c2daf2",
    fog: "#d4e4f4",
    nightSky: "#14203c",
    nightFog: "#1c2d52",
    hemiSky: "#eef5ff",
    hemiGround: "#7e9cb8",
    nightHemiSky: "#7aa0e8",
    nightHemiGround: "#243658",
    sun: "#f6f9ff",
    moon: "#9ec2ff",
    treeA: "#3c7c66",
    treeB: "#265a4c",
    treeTip: "#eef6fc",
    rock: "#c4d2e0",
    rockB: "#7e94aa",
    mountain: "#e8eff6",
    mountainDark: "#7b92aa",
    cliff: "#8ca0b6",
    cliffDark: "#4e627a",
    snow: "#ffffff",
    trunk: "#524640",
    waterDay: "#56a8dc",
    waterNight: "#2458d8",
    bank: "#d4e2ee",
    road: "#c2cdd8",
    skirtTop: "#b8cade",
    skirtRock: "#46586e",
  },
  canyon: {
    sky: "#e6c49a",
    fog: "#dcc2a6",
    nightSky: "#1a1a36",
    nightFog: "#262448",
    hemiSky: "#f4e0c4",
    hemiGround: "#785a46",
    nightHemiSky: "#7884cc",
    nightHemiGround: "#2a2444",
    sun: "#ffe6c0",
    moon: "#94a6e8",
    treeA: "#588c56",
    treeB: "#386440",
    treeTip: "#78ac68",
    rock: "#7a685c",
    rockB: "#544842",
    mountain: "#967e6a",
    mountainDark: "#4c3e38",
    cliff: "#765d4e",
    cliffDark: "#3e312d",
    snow: "#eadcc8",
    trunk: "#5e4230",
    waterDay: "#3a94c8",
    waterNight: "#1e48c8",
    bank: "#b89672",
    road: "#c2986c",
    skirtTop: "#6e5646",
    skirtRock: "#342a28",
  },
  swamp: {
    sky: "#8ea0a6",
    fog: "#849a94",
    nightSky: "#141d30",
    nightFog: "#1a283e",
    hemiSky: "#cfe0e2",
    hemiGround: "#405c4a",
    nightHemiSky: "#6488c4",
    nightHemiGround: "#1e2e3c",
    sun: "#e4ecea",
    moon: "#82a8e0",
    treeA: "#467654",
    treeB: "#2c503c",
    treeTip: "#629468",
    rock: "#6e7870",
    rockB: "#4c5850",
    mountain: "#66746c",
    mountainDark: "#3e4a44",
    cliff: "#5e685e",
    cliffDark: "#343e3a",
    snow: "#ccd6d2",
    trunk: "#463e32",
    waterDay: "#346a64",
    waterNight: "#1a3c58",
    bank: "#687860",
    road: "#988868",
    skirtTop: "#344c3c",
    skirtRock: "#2a3434",
  },
  isles: {
    sky: "#82c4ee",
    fog: "#a6d4ee",
    nightSky: "#14203e",
    nightFog: "#1a2c54",
    hemiSky: "#d8f0ff",
    hemiGround: "#c8a464",
    nightHemiSky: "#7098e4",
    nightHemiGround: "#223254",
    sun: "#fff3d6",
    moon: "#92b8fa",
    treeA: "#58b454",
    treeB: "#2f8244",
    treeTip: "#80d266",
    rock: "#e8dac0",
    rockB: "#8ea6b8",
    mountain: "#dfd6c4",
    mountainDark: "#7e90a0",
    cliff: "#9ea296",
    cliffDark: "#5a646e",
    snow: "#f8f4ea",
    trunk: "#6e4e34",
    waterDay: "#2da6e8",
    waterNight: "#1a52e4",
    bank: "#e6ce96",
    road: "#d4b078",
    skirtTop: "#206ea8",
    skirtRock: "#243a54",
  },
  tomb: {
    sky: "#9888aa",
    fog: "#a89ab8",
    nightSky: "#16142c",
    nightFog: "#201c40",
    hemiSky: "#e0d4ee",
    hemiGround: "#544c68",
    nightHemiSky: "#7c78cc",
    nightHemiGround: "#262244",
    sun: "#f4e6da",
    moon: "#9ea0f0",
    treeA: "#585674",
    treeB: "#3e3c54",
    treeTip: "#787498",
    rock: "#9690a4",
    rockB: "#666074",
    mountain: "#7c748c",
    mountainDark: "#484256",
    cliff: "#8c849c",
    cliffDark: "#4c465e",
    snow: "#e8e0ee",
    trunk: "#443c46",
    waterDay: "#4868a0",
    waterNight: "#263c9e",
    bank: "#7a7288",
    road: "#b4a89c",
    skirtTop: "#4a445c",
    skirtRock: "#302c3e",
  },
  capital: {
    sky: "#dfa874",
    fog: "#e8c49e",
    nightSky: "#121530",
    nightFog: "#1c2044",
    hemiSky: "#ffe0ba",
    hemiGround: "#4f5564",
    nightHemiSky: "#7690dc",
    nightHemiGround: "#202642",
    sun: "#ffe4b4",
    moon: "#9ab8ff",
    treeA: "#45685d",
    treeB: "#2a433d",
    treeTip: "#6a8e80",
    rock: "#d5d8de",
    rockB: "#747d8c",
    mountain: "#b8bec8",
    mountainDark: "#5b6372",
    cliff: "#9ea5b0",
    cliffDark: "#4e5562",
    snow: "#f4f6fa",
    trunk: "#57483e",
    waterDay: "#367fb8",
    waterNight: "#1a3fc4",
    bank: "#b7b2a4",
    road: "#d4c39e",
    skirtTop: "#5a616e",
    skirtRock: "#343a46",
  },
};

function hex(h: string): Rgb {
  const n = parseInt(h.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  const k = Math.max(0, Math.min(1, t));
  return { r: a.r + (b.r - a.r) * k, g: a.g + (b.g - a.g) * k, b: a.b + (b.b - a.b) * k };
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0 || 1e-6)));
  return t * t * (3 - 2 * t);
}

function plateau(dist: number, flatR: number, falloff: number): number {
  return 1 - smoothstep(flatR, flatR + falloff, dist);
}

const GROUND: Record<BiomeId, [string, string, string]> = {
  valley: ["#2b7a5e", "#246c54", "#449e72"],
  meadow: ["#b7863c", "#98692c", "#d9aa4e"],
  hills: ["#6c9844", "#588238", "#b2b458"],
  desert: ["#e6a844", "#d69436", "#f2be5e"],
  snow: ["#e4edf6", "#d2e0ee", "#f6faff"],
  canyon: ["#9c8268", "#826b56", "#b89c80"],
  swamp: ["#3f5f4a", "#334f3e", "#56785e"],
  isles: ["#5ea65a", "#488e4e", "#d8be82"],
  tomb: ["#544e68", "#443f56", "#6c6582"],
  capital: ["#7d838e", "#5d6470", "#a6abb4"],
};

export interface TerrainField {
  height(x: number, z: number): number;
  slope(x: number, z: number): number;
  water(x: number, z: number): boolean;
  road(x: number, z: number): boolean;
  ice(x: number, z: number): boolean;
  rgb(x: number, z: number): Rgb;
}

function nearRiver(level: LevelDef, x: number, z: number): number {
  let best = 1e9;
  for (const river of level.rivers) {
    const d = distPolyline(x, z, river.points);
    best = Math.min(best, d - river.width);
  }
  return best;
}

function nearRoad(level: LevelDef, x: number, z: number): number {
  let best = 1e9;
  for (const path of level.paths) {
    const d = distPolyline(x, z, path.points);
    if (d < best) best = d;
  }
  return best;
}

function bridgeInfo(level: LevelDef, x: number, z: number): { hit: boolean; t: number; b: { x1: number; z1: number; x2: number; z2: number; w: number } | null } {
  if (!level.bridges) return { hit: false, t: 0, b: null };
  for (const b of level.bridges) {
    const dx = b.x2 - b.x1;
    const dz = b.z2 - b.z1;
    const l2 = dx * dx + dz * dz || 1;
    let t = ((x - b.x1) * dx + (z - b.z1) * dz) / l2;
    t = Math.max(0, Math.min(1, t));
    const cx = b.x1 + dx * t;
    const cz = b.z1 + dz * t;
    if (Math.hypot(x - cx, z - cz) < b.w) return { hit: true, t, b };
  }
  return { hit: false, t: 0, b: null };
}

function onBridge(level: LevelDef, x: number, z: number): boolean {
  return bridgeInfo(level, x, z).hit;
}

function onIsland(level: LevelDef, x: number, z: number): boolean {
  if (!level.islands) return true;
  for (const isle of level.islands) {
    const d = Math.hypot(x - isle.x, z - isle.z);
    if (d < isle.r) return true;
  }
  return onBridge(level, x, z);
}

/** Distinct per-level macro elevation & multi-tier plateaus */
function macroHeight(level: LevelDef, x: number, z: number): number {
  let h = 0;

  if (level.id === 1) {
    // Valley: sunlit riverside ridge (+1.3) on western village stepping down cleanly to eastern river valley
    const ridgeW = 1 - smoothstep(-0.8, 2.2, x);
    const keepShelf = plateau(Math.hypot(x + 5, z), 3.4, 2.2);
    h = ridgeW * 1.15 + keepShelf * 0.35;
  } else if (level.id === 2) {
    // Meadow: raised central plateau (+1.2) between twin sunken river channels, outer bluffs (+0.85)
    const center = 1 - smoothstep(4.2, 5.8, Math.abs(z));
    const outer = smoothstep(8.2, 10.4, Math.abs(z));
    h = center * 1.2 + outer * 0.85;
  } else if (level.id === 3) {
    // Hills: 3-tier concentric hilltop terraces crowned by the castle
    const d = Math.hypot(x + 1.2, z - 0.2);
    const t1 = plateau(d, 10.5, 2.4) * 0.95;
    const t2 = plateau(d, 5.2, 2.0) * 1.15;
    h = t1 + t2;
  } else if (level.id === 4) {
    // Desert: red-rock sandstone canyon! High flanking mesas (+3.1) + elevated western fortress shelf (+1.45)
    const northMesa = smoothstep(5.2, 7.6, -z) * 3.1;
    const southMesa = smoothstep(5.2, 7.6, z) * 3.1;
    const fortShelf = (1 - smoothstep(-1.5, 1.8, x)) * 1.45;
    // Carve road pass slightly if mesas encroach
    h = Math.max(fortShelf, northMesa, southMesa);
  } else if (level.id === 5) {
    // Snow: elevated snowy bluff (+1.65) overlooking a depressed frozen alpine lake basin (-0.4)
    const westBluff = (1 - smoothstep(-2.4, 0.8, x)) * 1.65;
    const rim = smoothstep(9.5, 13.5, Math.hypot(x - 4.5, z - 0.4)) * 1.1;
    h = Math.max(westBluff, rim);
    if (level.ice) {
      for (const ice of level.ice) {
        const d = Math.hypot((x - ice.x) / ice.rx, (z - ice.z) / ice.rz);
        if (d < 1.25) {
          const dip = 1 - smoothstep(0.82, 1.22, d);
          h = h * (1 - dip) - 0.36 * dip;
        }
      }
    }
  } else if (level.id === 6) {
    // Canyon: twin elevated mesas (+1.65 west, +1.45 east) split by a deep dramatic gorge!
    const westPlateau = (1 - smoothstep(0.6, 2.4, x)) * 1.65;
    const eastPlateau = smoothstep(5.4, 7.2, x) * 1.45;
    h = westPlateau + eastPlateau;
  } else if (level.id === 7) {
    // Swamp: raised dry earthen hummocks (+1.15 central keep, +0.75 outer mounds) over dark sunken mire
    const keepMound = plateau(Math.hypot(x + 1.5, z), 4.6, 2.6) * 1.2;
    const rimMounds =
      (Math.sin(x * 0.28) * Math.cos(z * 0.28) > 0.15 ? 0.55 : 0.1) *
      smoothstep(6.5, 10.5, Math.hypot(x + 1.5, z));
    h = Math.max(0.15, keepMound + rimMounds);
  } else if (level.id === 8) {
    // Isles: sculpted rocky archipelago rising out of deep sea (-1.05)
    let best = -1.05;
    for (let i = 0; i < (level.islands?.length ?? 0); i++) {
      const isle = level.islands![i];
      const d = Math.hypot(x - isle.x, z - isle.z);
      const peak = i === 0 ? 1.55 : 1.05;
      const cliff = plateau(d, isle.r * 0.72, isle.r * 0.38);
      const ih = -1.05 + (peak + 1.05) * cliff;
      if (ih > best) best = ih;
    }
    h = best;
  } else if (level.id === 9) {
    // Tomb: grand stepped ancient necropolis ziggurat (Chebyshev-rounded tiers!)
    const d = Math.max(Math.abs(x), Math.abs(z)) * 0.75 + Math.hypot(x, z) * 0.25;
    const step1 = plateau(d, 10.2, 1.8) * 0.95;
    const step2 = plateau(d, 6.2, 1.6) * 0.95;
    const step3 = plateau(d, 2.9, 1.3) * 0.95;
    h = step1 + step2 + step3;
  } else if (level.id === 10) {
    // Capital: 3-tier royal citadel! Outer eastern shore (0.0) -> mid walled bailey (+1.35) -> high royal acropolis (+2.8)
    const bailey = (1 - smoothstep(4.6, 6.8, x)) * 1.35;
    const acropolis = (1 - smoothstep(-1.4, 1.0, x)) * 1.45;
    const northBastion = smoothstep(5.5, 8.2, -z) * (1 - smoothstep(3.5, 6.5, x)) * 0.65;
    h = bailey + acropolis + northBastion;
  }

  // Add level hills (skip on Level 8 islands where islands already define elevation)
  if (level.id !== 8) {
    for (const hill of level.hills) {
      const d = Math.hypot(x - hill.x, z - hill.z);
      if (d < hill.r) {
        const u = 1 - d / hill.r;
        h += hill.h * u * u * 0.85;
      }
    }
  }

  return h;
}

function rawHeight(level: LevelDef, x: number, z: number): number {
  // Smoothly interpolate bridge deck height between its two bank anchors
  const bi = bridgeInfo(level, x, z);
  if (bi.hit && bi.b) {
    const h1 = macroHeight(level, bi.b.x1, bi.b.z1);
    const h2 = macroHeight(level, bi.b.x2, bi.b.z2);
    return h1 + (h2 - h1) * bi.t + Math.sin(bi.t * Math.PI) * 0.16;
  }

  let h = macroHeight(level, x, z);

  // Carve rivers / deep gorge
  if (level.rivers.length) {
    const riverGap = nearRiver(level, x, z);
    if (riverGap < 1.1) {
      const gorge = level.id === 6;
      const bedDepth = gorge ? -2.35 : -0.58;
      const bankFade = 1 - smoothstep(-0.35, gorge ? 1.05 : 0.75, riverGap);
      h = h * (1 - bankFade) + bedDepth * bankFade;
    }
  }

  // Keep roads smoothly traversable across mesa edges (no vertical spikes blocking paths)
  if (level.id === 4) {
    const rd = nearRoad(level, x, z);
    if (rd < 2.2) {
      const fortShelf = (1 - smoothstep(-1.5, 1.8, x)) * 1.45;
      const blend = 1 - smoothstep(1.1, 2.2, rd);
      h = h * (1 - blend) + fortShelf * blend;
    }
  }

  return h;
}

export function createTerrain(level: LevelDef): TerrainField {
  const look = BIOMES[level.biome];
  const ground = hex(GROUND[level.biome][0]);
  const groundB = hex(GROUND[level.biome][1]);
  const groundC = hex(GROUND[level.biome][2]);
  const cliffCol = hex(look.cliff);
  const cliffDark = hex(look.cliffDark);
  const bed = hex(level.biome === "snow" ? "#7ea8c8" : level.biome === "swamp" ? "#223634" : level.biome === "canyon" ? "#263040" : "#1c629c");
  const bank = hex(look.bank);
  const road = hex(look.road);
  const roadEdge = mix(road, ground, 0.32);
  const iceCol = hex("#cfe8fa");

  // Precompute pad terrace heights so buildings sit on crisp flat local shelves
  const padHeights = level.pads
    .filter((p) => p.kind !== "wall")
    .map((p) => ({ x: p.x, z: p.z, h: rawHeight(level, p.x, p.z), r: p.kind === "castle" ? 2.4 : 1.45 }));

  const heightAt = (x: number, z: number): number => {
    let h = rawHeight(level, x, z);
    for (const p of padHeights) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < p.r + 1.1) {
        const w = 1 - smoothstep(p.r, p.r + 1.1, d);
        h = h * (1 - w) + p.h * w;
      }
    }
    return h;
  };

  const slopeAt = (x: number, z: number): number => {
    const e = 0.45;
    const gx = (heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e);
    const gz = (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
    return Math.hypot(gx, gz);
  };

  return {
    height: heightAt,
    slope: slopeAt,
    water(x, z) {
      if (level.islands && !onIsland(level, x, z)) return true;
      if (!level.rivers.length) return false;
      if (onBridge(level, x, z)) return false;
      return nearRiver(level, x, z) < 0;
    },
    road(x, z) {
      return nearRoad(level, x, z) < 1.05;
    },
    ice(x, z) {
      if (!level.ice) return false;
      for (const ice of level.ice) {
        const dx = (x - ice.x) / ice.rx;
        const dz = (z - ice.z) / ice.rz;
        if (dx * dx + dz * dz < 1) return true;
      }
      return false;
    },
    rgb(x, z) {
      const n = heightAt(x, z);
      const sl = slopeAt(x, z);
      if (this.water(x, z) && n < -0.05) return bed;
      if (this.ice(x, z) && n < 0.05) return iceCol;

      const w =
        Math.sin(x * 0.42 + z * 0.27) * 0.5 +
        Math.cos(x * 0.21 - z * 0.51) * 0.35 +
        Math.sin(x * 0.93 + z * 0.77) * 0.15;
      let c = mix(ground, groundB, (w + 1) * 0.42);

      // Elevation tint: higher terraces catch warmer sunlit tones
      if (n > 0.65) c = mix(c, groundC, Math.min(0.85, (n - 0.65) / 2.2));

      // Sandy / rocky shoreline near rivers or island sea-level
      if (level.islands && n < 0.42 && n >= -0.08) {
        c = mix(bank, c, smoothstep(-0.04, 0.42, n));
      } else if (level.rivers.length && !onBridge(level, x, z)) {
        const gap = nearRiver(level, x, z);
        if (gap >= 0 && gap < 0.65) c = mix(bank, c, gap / 0.65);
      }

      // Roads (ramping smoothly across elevation tiers!)
      const rd = nearRoad(level, x, z);
      const onRoad = rd < 1.38 && !this.water(x, z);
      if (onRoad) {
        if (rd < 0.92) {
          const speck = Math.sin(x * 3.1) * Math.cos(z * 2.9) * 0.06;
          c = mix(road, roadEdge, 0.12 + Math.max(0, speck));
        } else {
          c = mix(roadEdge, c, (rd - 0.92) / 0.46);
        }
      }

      // Crisp sculpted cliff-face rock coloring on steep slopes (not on roads!)
      if (!onRoad && sl > 0.34) {
        const rockMix = smoothstep(0.34, 0.68, sl);
        const strata = 0.5 + 0.5 * Math.sin(n * 3.6 + x * 0.3);
        const cliffTint = mix(cliffDark, cliffCol, 0.35 + strata * 0.65);
        c = mix(c, cliffTint, rockMix);
      }
      return c;
    },
  };
}
