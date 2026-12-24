export type UnitId = "spear" | "crossbow" | "knight" | "fire" | "golem";
export type EnemyId =
  | "barrel"
  | "thrower"
  | "bat"
  | "siege"
  | "ram"
  | "caster"
  | "troll"
  | "slime"
  | "slimelet"
  | "necro"
  | "boss";
export type BuildingKind = "castle" | "house" | "field" | "mill" | "wall" | "tower" | "barracks";
export type Branch = "a" | "b" | "c";
export type WeaponId = "hunt" | "heavy" | "rune";
export type TalentId = "towers" | "fortress" | "king" | "treasury" | "economy" | "frost";
export type Talents = Record<TalentId, number>;
export type PerkId =
  | "harvest"
  | "bastion"
  | "quick"
  | "bounty"
  | "march"
  | "mender"
  | "ember"
  | "cavalry"
  | "heart"
  | "aegis"
  | "dawn"
  | "lone";
export type MutatorId = "noTowers" | "halfGold" | "haste" | "longNights" | "frailKing" | "moreBats";
export type BiomeId =
  | "valley"
  | "meadow"
  | "hills"
  | "desert"
  | "snow"
  | "canyon"
  | "swamp"
  | "isles"
  | "tomb"
  | "capital";
export type Phase = "day" | "dusk" | "night" | "dawn" | "win" | "lose";

export interface Vec {
  x: number;
  z: number;
}

export interface PadDef {
  id: string;
  kind: BuildingKind;
  x: number;
  z: number;
  /** Mesh yaw. Local +X is the wall's long axis. See geom.wallEnds. */
  rot: number;
  len: number;
  cost: number;
  hero?: boolean;
  gate?: boolean;
}

export interface PathDef {
  id: string;
  points: Vec[];
}

export interface BossSpec {
  name: string;
  hp: number;
  phases: 2 | 3;
}

export interface WaveGroup {
  path: string;
  type: EnemyId;
  count: number;
  delay: number;
  gap: number;
  boss?: BossSpec;
}

export interface LevelDef {
  id: number;
  name: string;
  blurb: string;
  biome: BiomeId;
  nights: number;
  startGold: number;
  mud?: boolean;
  seed: number;
  spanX: number;
  spanZ: number;
  castle: Vec;
  hills: { x: number; z: number; r: number; h: number }[];
  rivers: { points: Vec[]; width: number }[];
  islands?: { x: number; z: number; r: number }[];
  bridges?: { x1: number; z1: number; x2: number; z2: number; w: number }[];
  ice?: { x: number; z: number; rx: number; rz: number }[];
  pads: PadDef[];
  paths: PathDef[];
  waves: WaveGroup[][];
}

export interface BuildAction {
  cost: number;
  key: string;
  branch: Branch | null;
  unit: UnitId | null;
  count: number;
  mode: "build" | "upgrade";
}

export interface Controls {
  moveX: number;
  moveZ: number;
  space: boolean;
  buildButton: boolean;
  /** One-shot: tap the build button or press Space. */
  confirmBuild: boolean;
  /** One-shot: tap the 3-second undo button. */
  undoBuild: boolean;
  nightButton: boolean;
  choiceHold: number;
  /** Latched index of a tapped/pressed choice; consumed once by the sim. */
  choicePick: number;
  skill: boolean;
  rally: boolean;
  group: 0 | 1 | 2 | 3 | 4;
  swapMelee: boolean;
  swapRanged: boolean;
  bank: boolean;
}

export interface MetaSave {
  v: 1;
  cleared: number[];
  stars: Record<string, number>;
  scores: Record<string, number>;
  unlockAll: boolean;
  weapon: WeaponId;
  perks: PerkId[];
  mutators: MutatorId[];
  commandPost: boolean;
  endless: boolean;
  /** Best wave and stars for a dated daily or weekly seed. Key is YYYY-MM-DD or the Monday of that week. */
  dailyBest: Record<string, { wave: number; stars: number }>;
  weeklyBest: Record<string, { wave: number; stars: number }>;
  /** Persistent Royal Talent currency (王冠徽记). */
  crowns: number;
  crownsEarned: number;
  talents: Talents;
  onboarded: boolean;
}
