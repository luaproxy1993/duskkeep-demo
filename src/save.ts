import type { MetaSave, MutatorId, PerkId, TalentId, Talents, WeaponId } from "./types";
import { readPersistentItem, readSyncItem, writePersistentItem } from "./xhs-storage";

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

export interface TalentDef {
  id: TalentId;
  max: number;
  costs: readonly number[];
  icon: string;
}

export const TALENT_ORDER: TalentId[] = ["towers", "fortress", "king", "treasury", "economy", "frost"];

export const TALENT_DEFS: Record<TalentId, TalentDef> = {
  towers: { id: "towers", max: 5, costs: [2, 4, 7, 11, 16], icon: "🏹" },
  fortress: { id: "fortress", max: 5, costs: [2, 4, 7, 11, 16], icon: "🧱" },
  king: { id: "king", max: 5, costs: [2, 4, 7, 11, 16], icon: "⚔" },
  treasury: { id: "treasury", max: 5, costs: [3, 5, 8, 12, 18], icon: "🪙" },
  economy: { id: "economy", max: 5, costs: [3, 6, 10, 15, 22], icon: "🌾" },
  frost: { id: "frost", max: 5, costs: [2, 4, 7, 11, 16], icon: "❄" },
};

export function freshTalents(): Talents {
  return {
    towers: 0,
    fortress: 0,
    king: 0,
    treasury: 0,
    economy: 0,
    frost: 0,
  };
}

export function sanitizeTalents(raw: unknown): Talents {
  const base = freshTalents();
  if (!raw || typeof raw !== "object") return base;
  const src = raw as Partial<Record<TalentId, unknown>>;
  for (const id of TALENT_ORDER) {
    const val = src[id];
    if (typeof val === "number" && Number.isFinite(val)) {
      base[id] = Math.max(0, Math.min(TALENT_DEFS[id].max, Math.floor(val)));
    }
  }
  return base;
}

export function talentNextCost(id: TalentId, level: number): number | null {
  const def = TALENT_DEFS[id];
  if (level >= def.max) return null;
  return def.costs[level] ?? null;
}

export function totalSpentCrowns(talents: Talents): number {
  let sum = 0;
  for (const id of TALENT_ORDER) {
    const lv = talents[id] || 0;
    const costs = TALENT_DEFS[id].costs;
    for (let i = 0; i < lv && i < costs.length; i++) sum += costs[i];
  }
  return sum;
}

export function upgradeTalent(save: MetaSave, id: TalentId): boolean {
  const cur = save.talents[id] || 0;
  const cost = talentNextCost(id, cur);
  if (cost === null || save.crowns < cost) return false;
  save.crowns -= cost;
  save.talents[id] = cur + 1;
  return true;
}

export function refundTalents(save: MetaSave): number {
  const spent = totalSpentCrowns(save.talents);
  if (spent <= 0) return 0;
  save.crowns += spent;
  save.talents = freshTalents();
  return spent;
}

export function computeCrownReward(opts: {
  win: boolean;
  nights: number;
  stars: number;
  bossKills: number;
  challenge: boolean;
  endless: boolean;
}): number {
  const base = Math.max(1, opts.nights) * 2;
  const winBonus = opts.win ? 5 + opts.stars * 2 : 1;
  const bossBonus = opts.bossKills * 3;
  const modeBonus = opts.challenge ? 3 : opts.endless ? 2 : 0;
  return Math.max(2, base + winBonus + bossBonus + modeBonus);
}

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
    crowns: 0,
    crownsEarned: 0,
    talents: freshTalents(),
    onboarded: false,
  };
}

export function parseSaveJson(raw: string | null): MetaSave {
  if (!raw) return freshSave();
  try {
    const parsed = JSON.parse(raw) as Partial<MetaSave>;
    const base = freshSave();
    const crowns = typeof parsed.crowns === "number" && Number.isFinite(parsed.crowns) ? Math.max(0, Math.floor(parsed.crowns)) : 0;
    const talents = sanitizeTalents(parsed.talents);
    const crownsEarned =
      typeof parsed.crownsEarned === "number" && Number.isFinite(parsed.crownsEarned)
        ? Math.max(crowns + totalSpentCrowns(talents), Math.floor(parsed.crownsEarned))
        : crowns + totalSpentCrowns(talents);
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
      crowns,
      crownsEarned,
      talents,
      onboarded: Boolean(parsed.onboarded),
    };
  } catch {
    return freshSave();
  }
}

export function loadSave(): MetaSave {
  return parseSaveJson(readSyncItem(KEY));
}

export async function hydrateSave(target: MetaSave): Promise<boolean> {
  const raw = await readPersistentItem(KEY);
  if (!raw) return false;
  const loaded = parseSaveJson(raw);
  Object.assign(target, loaded);
  return true;
}

export function writeSave(save: MetaSave): Promise<boolean> {
  return writePersistentItem(KEY, JSON.stringify(save));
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
