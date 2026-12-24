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
