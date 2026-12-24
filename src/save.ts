import type { MetaSave, MutatorId, PerkId, WeaponId } from "./types";

const KEY = "duskkeep-meta-v1";

export const WEAPONS: { id: WeaponId; need: number }[] = [
  { id: "hunt", need: 0 },
  { id: "heavy", need: 4 },
  { id: "rune", need: 8 },
];

export const PERK_ORDER: PerkId[] = [
  "harvest",
  "quick",
  "bastion",
  "bounty",
  "march",
  "mender",
  "dawn",
  "ember",
  "cavalry",
  "aegis",
  "heart",
  "lone",
];

export const MUTATORS: MutatorId[] = [
  "noTowers",
  "halfGold",
  "haste",
  "longNights",
  "frailKing",
  "moreBats",
];

export function freshSave(): MetaSave {
  return {
    v: 1,
    cleared: [],
    stars: {},
    scores: {},
    unlockAll: false,
    weapon: "hunt",
    perks: [],
    mutators: [],
    commandPost: false,
    endless: false,
    dailyBest: {},
    weeklyBest: {},
  };
}

export function loadSave(): MetaSave {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshSave();
    const parsed = JSON.parse(raw) as Partial<MetaSave>;
    const base = freshSave();
    return {
      ...base,
      ...parsed,
      v: 1,
      cleared: Array.isArray(parsed.cleared) ? parsed.cleared.filter((n) => typeof n === "number") : [],
      stars: parsed.stars && typeof parsed.stars === "object" ? parsed.stars : {},
      scores: parsed.scores && typeof parsed.scores === "object" ? parsed.scores : {},
      perks: Array.isArray(parsed.perks) ? parsed.perks.filter((id): id is PerkId => PERK_ORDER.includes(id as PerkId)) : [],
      mutators: Array.isArray(parsed.mutators)
        ? parsed.mutators.filter((id): id is MutatorId => MUTATORS.includes(id as MutatorId))
        : [],
      weapon: parsed.weapon === "heavy" || parsed.weapon === "rune" || parsed.weapon === "hunt" ? parsed.weapon : "hunt",
      dailyBest: sanitizeBestMap(parsed.dailyBest),
      weeklyBest: sanitizeBestMap(parsed.weeklyBest),
    };
  } catch {
    return freshSave();
  }
}

export function writeSave(save: MetaSave): void {
  localStorage.setItem(KEY, JSON.stringify(save));
}

export function totalStars(save: MetaSave): number {
  return Object.values(save.stars).reduce((a, b) => a + (b || 0), 0);
}

export function perkUnlocked(id: PerkId, save: MetaSave): boolean {
  if (save.unlockAll) return true;
  const index = PERK_ORDER.indexOf(id);
  return totalStars(save) >= index + 1;
}

export function weaponUnlocked(id: WeaponId, save: MetaSave): boolean {
  if (save.unlockAll) return true;
  const row = WEAPONS.find((w) => w.id === id);
  if (!row || row.need === 0) return true;
  return save.cleared.some((n) => n >= row.need);
}

export function mutatorsUnlocked(save: MetaSave): boolean {
  return save.unlockAll || save.cleared.includes(10);
}

export function levelUnlocked(id: number, save: MetaSave): boolean {
  if (id <= 1) return true;
  if (save.unlockAll) return true;
  return save.cleared.includes(id - 1);
}

export function perkSlots(save: MetaSave): number {
  return save.commandPost || save.unlockAll ? 4 : 3;
}

export function hasUnit(unit: "spear" | "crossbow" | "knight" | "fire" | "golem", save: MetaSave): boolean {
  if (unit === "spear") return true;
  if (save.unlockAll) return true;
  const need = unit === "crossbow" ? 1 : unit === "knight" ? 3 : unit === "fire" ? 5 : 7;
  return save.cleared.some((n) => n >= need);
}

export function branchOpen(kind: "house" | "mill" | "tower" | "wall" | "castle", save: MetaSave): boolean {
  if (save.unlockAll) return true;
  const need = kind === "house" || kind === "mill" ? 2 : kind === "tower" ? 3 : kind === "wall" ? 4 : 6;
  return save.cleared.some((n) => n >= need);
}

export function sanitizeLoadout(save: MetaSave): void {
  if (!weaponUnlocked(save.weapon, save)) save.weapon = "hunt";
  const slots = perkSlots(save);
  save.perks = save.perks.filter((id) => perkUnlocked(id, save)).slice(0, slots);
  if (!mutatorsUnlocked(save)) save.mutators = [];
  if (!save.cleared.includes(10) && !save.unlockAll) save.endless = false;
}

export interface SeededChallenge {
  kind: "daily" | "weekly";
  key: string;
  levelId: number;
  weapon: WeaponId;
  perks: PerkId[];
  mutators: MutatorId[];
}

function sanitizeBestMap(raw: unknown): Record<string, { wave: number; stars: number }> {
  const out: Record<string, { wave: number; stars: number }> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v && typeof v === "object") {
      const row = v as Partial<{ wave: number; stars: number }>;
      if (typeof row.wave === "number" && typeof row.stars === "number") {
        out[k] = { wave: Math.max(0, Math.floor(row.wave)), stars: Math.max(0, Math.floor(row.stars)) };
      }
    }
  }
  return out;
}

function hashSeed(text: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function nextRand(state: { s: number }): number {
  state.s = (state.s + 0x6d2b79f5) >>> 0;
  let t = Math.imul(state.s ^ (state.s >>> 15), 1 | state.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function pickDistinct<T>(pool: readonly T[], count: number, rng: { s: number }): T[] {
  const copy = [...pool];
  const out: T[] = [];
  while (out.length < count && copy.length > 0) {
    const idx = Math.floor(nextRand(rng) * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

export function dailySeedKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function weeklySeedKey(now = new Date()): string {
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function buildSeededChallenge(kind: "daily" | "weekly", now = new Date()): SeededChallenge {
  const key = kind === "daily" ? dailySeedKey(now) : weeklySeedKey(now);
  const rng = { s: hashSeed(`duskkeep:${kind}:${key}`) };
  const levelPool = kind === "daily" ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [4, 5, 6, 7, 8, 9, 10];
  const levelId = levelPool[Math.floor(nextRand(rng) * levelPool.length)];
  const weapon = WEAPONS[Math.floor(nextRand(rng) * WEAPONS.length)].id;
  const perks = pickDistinct(PERK_ORDER, 2, rng);
  const mutCount = kind === "daily" ? 1 + Math.floor(nextRand(rng) * 2) : 2 + Math.floor(nextRand(rng) * 2);
  const mutators = pickDistinct(MUTATORS, mutCount, rng);
  return { kind, key, levelId, weapon, perks, mutators };
}
