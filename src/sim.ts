import { clamp, distPointSeg, distPolyline, mulberry32, wallEnds } from "./geom";
import { createTerrain, type TerrainField } from "./terrain";
import type {
  Branch,
  BuildAction,
  BuildingKind,
  Controls,
  EnemyId,
  LevelDef,
  MutatorId,
  PerkId,
  Phase,
  UnitId,
  Vec,
  Talents,
  WaveGroup,
  WeaponId,
} from "./types";
import { freshTalents } from "./save";

export interface SimEvent {
  t: string;
  x: number;
  z: number;
}

export interface Actor {
  id: number;
  side: "ally" | "enemy";
  kind: string;
  unit: UnitId | null;
  x: number;
  z: number;
  hp: number;
  max: number;
  r: number;
  fx: number;
  fz: number;
  flying: boolean;
  alive: boolean;
  flash: number;
  swing: number;
  speed: number;
  reload: number;
  cd: number;
  dmg: number;
  range: number;
  aoe: number;
  pathId: string;
  pi: number;
  follow: boolean;
  homeX: number;
  homeZ: number;
  padId: string;
  burn: number;
  marked: number;
  slow: number;
  slowAmt: number;
  knock: number;
  kx: number;
  kz: number;
  poise: number;
  special: number;
  charge: number;
  bossPhase: number;
  bossName: string;
  phases: number;
  siege: boolean;
  elite: boolean;
  wobble: number;
  moving: boolean;
  /** Aggro leash used by enemies. Allies leave the blank default. */
  aggro: number;
  /** Actor ids already struck by the current knight charge. */
  struck: number[];
}

export interface Bld {
  padId: string;
  kind: BuildingKind;
  x: number;
  z: number;
  rot: number;
  len: number;
  tier: number;
  branch: Branch | null;
  unit: UnitId | null;
  count: number;
  hp: number;
  max: number;
  alive: boolean;
  pop: number;
  cd: number;
  gate: boolean;
  hero: boolean;
  /** One-shot oil cauldron on a tower. */
  oil: boolean;
  /** One-shot trebuchet on a wall. */
  treb: boolean;
  flash: number;
}

export interface Coin {
  id: number;
  x: number;
  z: number;
  y: number;
  vy: number;
  value: number;
  age: number;
}

export interface Shot {
  id: number;
  x: number;
  z: number;
  y: number;
  tx: number;
  tz: number;
  ty: number;
  ox: number;
  oz: number;
  speed: number;
  dmg: number;
  targetId: number;
  side: "ally" | "enemy";
  kind: string;
  aoe: number;
  burn: number;
  bounce: number;
  pierce: number;
  slow?: number;
  slowAmt?: number;
  gone: boolean;
}

export interface FloatText {
  id: number;
  x: number;
  z: number;
  y: number;
  text: string;
  life: number;
  color?: string;
}

export interface Preview {
  path: string;
  x: number;
  z: number;
  stacks: { type: EnemyId; count: number }[];
}

export interface Banner {
  id: string;
  n?: number;
  name?: string;
}

export interface MatchResult {
  win: boolean;
  stars: number;
  score: number;
  nights: number;
  gold: number;
  econLost: boolean;
  castleRatio: number;
  commandPost: boolean;
  bossKills: number;
}

export interface MatchState {
  phase: Phase;
  light: number;
  gold: number;
  night: number;
  nightTotal: number;
  nextWaveIn: number;
  endless: boolean;
  king: Actor;
  actors: Actor[];
  buildings: Bld[];
  coins: Coin[];
  shots: Shot[];
  floats: FloatText[];
  previews: Preview[];
  hold: { mode: "build" | "night"; p: number; x: number; z: number } | null;
  focusPad: string | null;
  actions: BuildAction[];
  arm: number;
  banner: Banner | null;
  bannerT: number;
  result: MatchResult | null;
  events: SimEvent[];
  skillCd: number;
  skillMax: number;
  kingDown: number;
  invuln: number;
  shake: number;
  boss: { name: string; hp: number; max: number; phase: number } | null;
  econLost: boolean;
  castleMin: number;
  canBank: boolean;
  wheat: boolean;
  meleeAlt: boolean;
  rangedAlt: boolean;
  weapon: WeaponId;
  /** 0–3. Each rank raises the king's damage and range. Bought at the keep. */
  kingRank: number;
  /** Full-price undo still on the table. Null once it expires or the building is hit. */
  undoOffer: { cost: number; left: number } | null;
  bossKills: number;
}

export interface MatchOpts {
  level: LevelDef;
  weapon: WeaponId;
  perks: PerkId[];
  mutators: MutatorId[];
  unlockAll: boolean;
  hasCross: boolean;
  hasKnight: boolean;
  hasFire: boolean;
  hasGolem: boolean;
  houseBranch: boolean;
  millOpen: boolean;
  towerBranch: boolean;
  wallBranch: boolean;
  castleBranch: boolean;
  endless: boolean;
  tutorial: boolean;
  talents?: Talents;
}

interface SpawnQ {
  type: EnemyId;
  path: string;
  left: number;
  every: number;
  t: number;
  boss?: WaveGroup["boss"];
}

interface BldSnap {
  tier: number;
  branch: Branch | null;
  unit: UnitId | null;
  count: number;
  hp: number;
  max: number;
  alive: boolean;
  oil: boolean;
  treb: boolean;
  pop: number;
}

interface UndoRec {
  padId: string;
  cost: number;
  key: string;
  left: number;
  hpAfter: number;
  before: BldSnap | null;
  king: { rank: number; dmg: number; range: number; hp: number };
  troopIds: number[];
}

const WEAPON = {
  hunt: { reload: 0.5, dmg: 9, range: 8.6, speed: 7.35, cd: 7.2 },
  heavy: { reload: 0.9, dmg: 20, range: 9.5, speed: 6.55, cd: 8 },
  rune: { reload: 0.62, dmg: 10, range: 8.3, speed: 7.05, cd: 7.5 },
} as const;

const UNIT: Record<UnitId, { hp: number; dmg: number; range: number; reload: number; speed: number; r: number }> = {
  spear: { hp: 34, dmg: 7, range: 1.55, reload: 0.68, speed: 3.35, r: 0.32 },
  crossbow: { hp: 22, dmg: 11, range: 7.6, reload: 1.1, speed: 3.15, r: 0.3 },
  knight: { hp: 74, dmg: 15, range: 1.7, reload: 0.8, speed: 5.5, r: 0.42 },
  fire: { hp: 22, dmg: 8, range: 7.1, reload: 1.22, speed: 3.05, r: 0.3 },
  golem: { hp: 250, dmg: 26, range: 2.25, reload: 1.3, speed: 2.15, r: 0.72 },
};

const FOE: Record<EnemyId, { hp: number; dmg: number; range: number; reload: number; speed: number; r: number; aggro: number; flying?: boolean; siege?: boolean; elite?: boolean }> = {
  barrel: { hp: 22, dmg: 5, range: 1.25, reload: 0.88, speed: 1.7, r: 0.34, aggro: 2.7 },
  thrower: { hp: 16, dmg: 6, range: 6.3, reload: 1.4, speed: 1.58, r: 0.3, aggro: 6.3 },
  bat: { hp: 14, dmg: 6, range: 1.2, reload: 0.72, speed: 3.3, r: 0.28, aggro: 2.4, flying: true },
  siege: { hp: 100, dmg: 18, range: 6.5, reload: 1.8, speed: 1.1, r: 0.58, aggro: 6.5, siege: true, elite: true },
  ram: { hp: 165, dmg: 32, range: 1.45, reload: 1.55, speed: 1.05, r: 0.62, aggro: 2.0, siege: true, elite: true },
  caster: { hp: 42, dmg: 10, range: 8.2, reload: 1.45, speed: 1.25, r: 0.34, aggro: 8.2 },
  troll: { hp: 175, dmg: 14, range: 1.7, reload: 1.12, speed: 1.3, r: 0.55, aggro: 2.3, elite: true },
  slime: { hp: 40, dmg: 7, range: 1.3, reload: 0.95, speed: 1.4, r: 0.42, aggro: 2.2 },
  slimelet: { hp: 13, dmg: 4, range: 1.05, reload: 0.68, speed: 1.85, r: 0.26, aggro: 2 },
  necro: { hp: 48, dmg: 8, range: 7, reload: 1.6, speed: 1.2, r: 0.34, aggro: 7 },
  boss: { hp: 800, dmg: 22, range: 2.2, reload: 1.05, speed: 1.32, r: 1.05, aggro: 3.2, elite: true },
};

function blank(): Actor {
  return {
    id: 0,
    side: "enemy",
    kind: "barrel",
    unit: null,
    x: 0,
    z: 0,
    hp: 1,
    max: 1,
    r: 0.3,
    fx: 1,
    fz: 0,
    flying: false,
    alive: true,
    flash: 0,
    swing: 0,
    speed: 1,
    reload: 1,
    cd: 0,
    dmg: 1,
    range: 1,
    aoe: 0,
    pathId: "",
    pi: 0,
    follow: false,
    homeX: 0,
    homeZ: 0,
    padId: "",
    burn: 0,
    marked: 0,
    slow: 0,
    slowAmt: 0,
    knock: 0,
    kx: 0,
    kz: 0,
    poise: 0,
    special: 2,
    charge: 0,
    bossPhase: 1,
    bossName: "",
    phases: 1,
    siege: false,
    elite: false,
    wobble: Math.random(),
    moving: false,
    aggro: 3,
    struck: [],
  };
}

function act(partial: BuildAction): BuildAction {
  return partial;
}

export class Match {
  readonly state: MatchState;
  readonly level: LevelDef;
  readonly opts: MatchOpts;
  private readonly terrain: TerrainField;
  private readonly perks: Set<PerkId>;
  private readonly mut: Set<MutatorId>;
  private readonly rng: () => number;
  private readonly hpScale: number;
  private readonly dmgScale: number;
  private nextId = 1;
  private queue: SpawnQ[] = [];
  private phaseT = 0;
  private goldNag = 0;
  private aegis = false;
  private commandPost: boolean;
  private focusId: string | null = null;
  /** Buildings already damaged by the current boss charge. */
  private grazed = new Set<string>();
  private undoRec: UndoRec | null = null;
  private readonly talents: Talents;

  constructor(opts: MatchOpts) {
    this.opts = opts;
    this.level = opts.level;
    this.terrain = createTerrain(opts.level);
    this.talents = opts.talents ? { ...freshTalents(), ...opts.talents } : freshTalents();
    this.perks = new Set(opts.perks);
    this.mut = new Set(opts.mutators);
    this.rng = mulberry32(opts.level.seed * 997 + 13);
    this.hpScale = 1 + (opts.level.id - 1) * 0.04;
    this.dmgScale = 1 + (opts.level.id - 1) * 0.028;
    this.commandPost = false;
    const w = WEAPON[opts.weapon];
    const kingHp = this.mut.has("frailKing") ? 56 : 112;
    const castlePad = opts.level.pads.find((pad) => pad.kind === "castle");
    const cx = castlePad?.x ?? opts.level.castle.x;
    const cz = castlePad?.z ?? opts.level.castle.z;
    const pads = opts.level.pads.filter((pad) => {
      if (pad.kind === "tower" && this.mut.has("noTowers")) return false;
      if ((pad.kind === "mill" || pad.kind === "field") && !opts.millOpen) return false;
      if (pad.hero && !opts.hasGolem) return false;
      return true;
    });
    const king = blank();
    king.side = "ally";
    king.kind = "king";
    king.hp = kingHp;
    king.max = kingHp;
    king.speed = w.speed;
    king.dmg = w.dmg * (1 + this.talents.king * 0.1);
    king.range = w.range;
    king.reload = w.reload;
    king.r = 0.45;
    const spot = this.findSpawn(cx, cz);
    king.x = spot.x;
    king.z = spot.z;
    king.fx = 1;
    king.fz = 0;
    let gold = opts.level.startGold;
    if (this.mut.has("halfGold")) gold = Math.max(4, Math.round(gold * 0.5));
    gold += this.talents.treasury * 3;
    const nightTotal = opts.endless ? 0 : opts.level.nights + (this.mut.has("longNights") ? 2 : 0);
    this.state = {
      phase: "night",
      light: 0.14,
      gold,
      night: 1,
      nightTotal,
      nextWaveIn: 0,
      endless: opts.endless,
      king,
      actors: [],
      buildings: [],
      coins: [],
      shots: [],
      floats: [],
      previews: [],
      hold: null,
      focusPad: null,
      actions: [],
      arm: 0,
      banner: null,
      bannerT: 0,
      result: null,
      events: [],
      skillCd: 0,
      skillMax: w.cd * Math.max(0.55, 1 - this.talents.king * 0.07),
      kingDown: 0,
      invuln: 0,
      shake: 0,
      boss: null,
      econLost: false,
      castleMin: 1,
      canBank: false,
      wheat: false,
      meleeAlt: false,
      rangedAlt: false,
      weapon: opts.weapon,
      kingRank: 0,
      undoOffer: null,
      bossKills: 0,
    };
    const castle = this.makeBuilding(pads.find((pad) => pad.kind === "castle") ?? {
      id: "c",
      kind: "castle",
      x: cx,
      z: cz,
      rot: 0,
      len: 2.4,
      cost: 0,
    }, 1, null, null, 0);
    this.state.buildings.push(castle);
    this.beginWave(1, true);
  }

  has(perk: PerkId): boolean {
    return this.perks.has(perk);
  }

  consumeEvents(): SimEvent[] {
    const events = this.state.events;
    this.state.events = [];
    return events;
  }

  grant(n: number): void {
    this.state.gold += n;
  }

  teleport(x: number, z: number): void {
    this.state.king.x = x;
    this.state.king.z = z;
    this.state.king.alive = true;
    this.state.king.hp = this.state.king.max;
  }

  forceNight(): void {
    if (this.state.phase === "dawn") this.finishDawn();
    else if (this.state.phase === "day") this.beginWave(this.state.night, false);
  }

  jumpToNight(n: number): void {
    this.state.night = Math.max(1, n);
    this.beginWave(this.state.night, true);
  }

  buildAll(): void {
    this.grant(240);
    for (let pass = 0; pass < 4; pass++) {
      for (const pad of this.levelPads()) {
        const actions = this.actionsFor(pad.id);
        if (!actions.length) continue;
        const action = actions[0];
        if (this.state.gold >= action.cost) this.apply(pad.id, action);
      }
    }
  }

  dress(): void {
    this.grant(80);
    for (const pad of this.levelPads()) {
      if (pad.kind === "castle") continue;
      const actions = this.actionsFor(pad.id);
      if (!actions[0]) continue;
      if (this.state.gold < actions[0].cost) this.grant(actions[0].cost);
      this.apply(pad.id, actions[0]);
    }
    const wall = this.state.buildings.find((b) => b.kind === "wall");
    if (wall) {
      let i = 0;
      for (const actor of this.state.actors) {
        if (actor.side !== "ally") continue;
        actor.x = wall.x - 1.3;
        actor.z = wall.z - 1.4 + i * 0.72;
        actor.homeX = actor.x;
        actor.homeZ = actor.z;
        actor.follow = false;
        i++;
      }
    }
    this.state.king.x = (wall?.x ?? this.state.king.x) - 1.6;
    this.state.king.z = (wall?.z ?? 0) + 2.1;
    this.state.king.fx = 1;
    this.state.king.fz = 0;
    this.state.gold = 6;
    this.state.banner = null;
  }

  suggest(): { padId: string; x: number; z: number; index: number } | null {
    let best: { padId: string; x: number; z: number; index: number; score: number } | null = null;
    for (const pad of this.levelPads()) {
      const actions = this.actionsFor(pad.id);
      actions.forEach((action, index) => {
        if (action.cost > this.state.gold) return;
        const score = this.scoreAction(pad.kind, action, pad.hero ?? false);
        if (!best || score > best.score) best = { padId: pad.id, x: pad.x, z: pad.z, index, score };
      });
    }
    return best;
  }

  step(dt: number, controls: Controls): void {
    const s = this.state;
    s.bannerT = Math.max(0, s.bannerT - dt);
    s.shake = Math.max(0, s.shake - dt);
    s.skillCd = Math.max(0, s.skillCd - dt);
    s.invuln = Math.max(0, s.invuln - dt);
    this.goldNag = Math.max(0, this.goldNag - dt);
    this.tickUndo(dt);
    if (controls.undoBuild) this.tryUndo();
    if (s.phase === "win" || s.phase === "lose") {
      this.decay(dt);
      this.fadeLight(dt);
      return;
    }
    if (controls.swapMelee) s.meleeAlt = !s.meleeAlt;
    if (controls.swapRanged) s.rangedAlt = !s.rangedAlt;
    if (controls.bank && s.canBank) {
      this.win();
      return;
    }
    if (s.phase === "dusk" || s.phase === "dawn") {
      this.phaseT -= dt;
      s.nextWaveIn = s.phase === "dawn" ? Math.max(0, this.phaseT) : 0;
      if (this.phaseT <= 0) {
        if (s.phase === "dusk") this.beginWave(s.night, false);
        else this.finishDawn();
      }
    } else {
      s.nextWaveIn = 0;
    }
    this.fadeLight(dt);
    this.updateKing(dt, controls);
    this.updateBuild(dt, controls);
    if (controls.skill) this.trySkill(false);
    if (controls.rally) this.toggleGroup(1);
    else if (controls.group) this.toggleGroup(controls.group);
    if (s.phase === "night") this.updateSpawns(dt);
    this.updateActors(dt);
    this.updateDefenses(dt);
    this.updateShots(dt);
    this.updateCoins(dt);
    this.decay(dt);
    this.separate();
    s.wheat = s.buildings.some((b) => b.kind === "mill" && b.alive && b.tier >= 1);
    s.canBank = this.opts.endless && s.phase === "dawn" && s.night >= this.level.nights;
    this.syncBoss();
    if (s.phase === "night" && this.queue.every((q) => q.left <= 0) && !s.actors.some((a) => a.alive && a.side === "enemy")) {
      this.beginDawn();
    }
    const castle = this.castle();
    if (castle && castle.hp <= 0) this.lose();
  }

  actionsFor(padId: string): BuildAction[] {
    const pad = this.levelPads().find((item) => item.id === padId);
    if (!pad || this.state.phase === "win" || this.state.phase === "lose") return [];
    const built = this.building(padId);
    if (pad.kind === "castle") return this.castleActions(built);
    if (pad.kind === "house") return this.tierActions(built, 2, 4, "house", "house-a", "house-b", this.opts.houseBranch);
    if (pad.kind === "field") return built ? [] : [act({ cost: 1, key: "field", branch: null, unit: null, count: 0, mode: "build" })];
    if (pad.kind === "mill") return this.tierActions(built, 3, 5, "mill", "mill-a", "mill-b", this.opts.houseBranch);
    if (pad.kind === "wall") {
      const cost = pad.cost || 4;
      const list = this.tierActions(built, cost, 4, "wall", "wall-a", "wall-b", this.opts.wallBranch);
      if (built && !built.treb) list.push(act({ cost: 14, key: "treb", branch: built.branch, unit: null, count: 0, mode: "upgrade" }));
      return list;
    }
    if (pad.kind === "tower") {
      const baseCost = pad.cost || 3;
      if (!built) {
        return [
          act({ cost: baseCost, key: "tower", branch: null, unit: null, count: 0, mode: "build" }),
          act({ cost: baseCost + 1, key: "tower-frost", branch: "c", unit: null, count: 0, mode: "build" }),
        ];
      }
      const list: BuildAction[] = [];
      if (built.branch === "c") {
        if (built.tier < 2) {
          list.push(act({ cost: 5, key: "tower-frost-2", branch: "c", unit: null, count: 0, mode: "upgrade" }));
        }
      } else {
        list.push(...this.tierActions(built, baseCost, 5, "tower", "tower-a", "tower-b", this.opts.towerBranch));
      }
      if (!built.oil) list.push(act({ cost: 9, key: "oil", branch: built.branch, unit: null, count: 0, mode: "upgrade" }));
      return list;
    }
    if (pad.kind === "barracks") return this.barracksActions(pad.hero ?? false, pad.cost || (pad.hero ? 5 : 4), built);
    return [];
  }

  private scoreAction(kind: BuildingKind, action: BuildAction, hero: boolean): number {
    const built = this.state.buildings.filter((b) => b.alive);
    const have = (k: BuildingKind) => built.some((b) => b.kind === k);
    if (action.mode === "build") {
      if (kind === "tower") return have("tower") ? 40 : 100;
      if (kind === "wall") return have("wall") ? 55 : 92;
      if (kind === "barracks" && hero) return 84;
      if (kind === "barracks") return have("barracks") ? 48 : 78;
      if (kind === "house") return built.filter((b) => b.kind === "house").length >= 2 ? 24 : 70;
      if (kind === "mill") return have("mill") ? 10 : 64;
      if (kind === "field") return have("mill") ? 46 : 18;
      if (kind === "castle") return 36;
    }
    if (kind === "tower" && action.key === "tower-b") return 62;
    if (kind === "tower") return 50;
    if (kind === "wall") return 44;
    if (kind === "barracks") return 42;
    if (kind === "castle") return 34;
    if (kind === "mill" || kind === "house") return 30;
    return 12;
  }

  private tierActions(
    built: Bld | undefined,
    buildCost: number,
    upCost: number,
    base: string,
    keyA: string,
    keyB: string,
    branch: boolean,
  ): BuildAction[] {
    if (!built) return [act({ cost: buildCost, key: base, branch: null, unit: null, count: 0, mode: "build" })];
    if (built.tier >= 2 || !branch) return [];
    return [
      act({ cost: upCost, key: keyA, branch: "a", unit: null, count: 0, mode: "upgrade" }),
      act({ cost: upCost, key: keyB, branch: "b", unit: null, count: 0, mode: "upgrade" }),
    ];
  }

  private castleActions(built: Bld | undefined): BuildAction[] {
    if (!built) return [];
    const list: BuildAction[] = [];
    if (built.tier === 1 && this.opts.castleBranch) {
      list.push(act({ cost: 6, key: "castle-a", branch: "a", unit: null, count: 0, mode: "upgrade" }));
      list.push(act({ cost: 6, key: "castle-b", branch: "b", unit: null, count: 0, mode: "upgrade" }));
    }
    if (built.tier === 2) list.push(act({ cost: 12, key: "castle-3", branch: built.branch, unit: null, count: 0, mode: "upgrade" }));
    if (this.state.kingRank < 3) {
      const cost = [8, 12, 18][this.state.kingRank];
      list.push(act({ cost, key: "king-arm", branch: null, unit: null, count: 0, mode: "upgrade" }));
    }
    return list;
  }

  private barracksActions(hero: boolean, cost: number, built: Bld | undefined): BuildAction[] {
    if (!built) {
      if (hero) {
        return [
          act({ cost, key: "golem-a", branch: "a", unit: "golem", count: 1, mode: "build" }),
          act({ cost, key: "golem-b", branch: "b", unit: "golem", count: 1, mode: "build" }),
        ];
      }
      if (this.opts.unlockAll) {
        const list: BuildAction[] = [
          act({ cost: 4, key: "unit-spear", branch: "a", unit: "spear", count: 4, mode: "build" }),
        ];
        if (this.opts.hasCross) list.push(act({ cost: 4, key: "unit-crossbow", branch: "b", unit: "crossbow", count: 4, mode: "build" }));
        if (this.opts.hasKnight) list.push(act({ cost: 4, key: "unit-knight", branch: "a", unit: "knight", count: 4, mode: "build" }));
        if (this.opts.hasFire) list.push(act({ cost: 4, key: "unit-fire", branch: "b", unit: "fire", count: 4, mode: "build" }));
        if (this.opts.hasGolem) {
          list.push(act({ cost: 5, key: "golem-a", branch: "a", unit: "golem", count: 1, mode: "build" }));
          list.push(act({ cost: 5, key: "golem-b", branch: "b", unit: "golem", count: 1, mode: "build" }));
        }
        return list;
      }
      const melee = this.meleeUnit();
      const ranged = this.rangedUnit();
      const list = [this.unitAction(melee, "a")];
      if (ranged) list.push(this.unitAction(ranged, "b"));
      return list;
    }
    if (built.unit === "golem") {
      if (built.tier >= 2) return [];
      return [act({ cost: 6, key: "golem-3", branch: built.branch, unit: "golem", count: 1, mode: "upgrade" })];
    }
    if (built.count >= 12) return [];
    const next = built.count + 4;
    return [act({
      cost: built.count === 4 ? 5 : 6,
      key: "reinforce",
      branch: built.branch,
      unit: built.unit,
      count: next,
      mode: "upgrade",
    })];
  }

  private unitAction(unit: UnitId, branch: Branch): BuildAction {
    return act({ cost: 4, key: "unit-" + unit, branch, unit, count: 4, mode: "build" });
  }

  private meleeUnit(): UnitId {
    if (this.opts.hasKnight && this.state.meleeAlt) return "spear";
    if (this.opts.hasKnight) return "knight";
    return "spear";
  }

  private rangedUnit(): UnitId | null {
    if (!this.opts.hasCross && !this.opts.hasFire) return null;
    if (this.opts.hasFire && this.opts.hasCross && this.state.rangedAlt) return "crossbow";
    if (this.opts.hasFire) return "fire";
    if (this.opts.hasCross) return "crossbow";
    return null;
  }

  private updateKing(dt: number, controls: Controls): void {
    const king = this.state.king;
    king.flash = Math.max(0, king.flash - dt);
    king.swing = Math.max(0, king.swing - dt);
    king.cd = Math.max(0, king.cd - dt);
    if (!king.alive) {
      this.state.kingDown = Math.max(0, this.state.kingDown - dt);
      if (this.state.kingDown <= 0) {
        const castle = this.castle();
        king.alive = true;
        king.hp = king.max * 0.7;
        const back = this.findSpawn(castle?.x ?? 0, castle?.z ?? 0);
        king.x = back.x;
        king.z = back.z;
        this.state.invuln = 1.6;
        king.fx = 1;
        king.fz = 0;
      }
      return;
    }
    const mx = controls.moveX;
    const mz = controls.moveZ;
    const moving = Math.hypot(mx, mz) > 0.08;
    if (moving) {
      const speed = this.speedOf(king);
      king.x += mx * speed * dt;
      king.z += mz * speed * dt;
      king.fx = mx;
      king.fz = mz;
      king.moving = true;
    } else king.moving = false;
    this.clamp(king);
    const castle = this.castle();
    if (castle && Math.hypot(king.x - castle.x, king.z - castle.z) < 3.8 && king.hp < king.max && (this.state.phase === "dawn" || king.flash <= 0)) {
      king.hp = Math.min(king.max, king.hp + (this.state.phase === "dawn" ? 16 : 6) * dt);
    }
    if (king.cd <= 0) {
      const target = this.nearestFoe(king.x, king.z, this.rangeOf(king));
      if (target) {
        if (!moving) {
          const d = Math.hypot(target.x - king.x, target.z - king.z) || 1;
          king.fx = (target.x - king.x) / d;
          king.fz = (target.z - king.z) / d;
        }
        const lone = this.has("lone") && !this.state.actors.some((a) => a.alive && a.side === "ally" && a.follow);
        const dmg = king.dmg * (lone ? 1.35 : 1);
        this.fire({
          x: king.x, z: king.z, y: 1.15,
          tx: target.x, tz: target.z, ty: target.flying ? 1.5 : 0.7,
          dmg, targetId: target.id, side: "ally",
          kind: this.state.weapon === "heavy" ? "bolt" : this.state.weapon === "rune" ? "rune" : "arrow",
          aoe: 0, burn: 0, bounce: this.state.weapon === "rune" ? 2 : 0,
          pierce: this.state.weapon === "heavy" ? 1 : 0, speed: 18,
        });
        king.cd = king.reload * (this.has("quick") ? 0.83 : 1) * (this.watch(king.x, king.z) ? 0.88 : 1);
        king.swing = 0.22;
        this.state.events.push({ t: "shoot", x: king.x, z: king.z });
      }
    }
    if (this.state.skillCd <= 0 && this.state.phase === "night") {
      const nearby = this.foes().filter((f) => Math.hypot(f.x - king.x, f.z - king.z) < 9.5);
      const closest = nearby[0] ? this.nearestFoe(king.x, king.z, 9.5) : null;
      if (closest && (nearby.length >= 2 || Math.hypot(closest.x - king.x, closest.z - king.z) < 7.5 || closest.kind === "boss")) {
        const d = Math.hypot(closest.x - king.x, closest.z - king.z) || 1;
        if (!moving) {
          king.fx = (closest.x - king.x) / d;
          king.fz = (closest.z - king.z) / d;
        }
        this.trySkill(true);
      }
    }
  }

  private trySkill(auto = false): void {
    const king = this.state.king;
    if (!king.alive || this.state.skillCd > 0) return;
    if (this.state.phase === "win" || this.state.phase === "lose") return;
    if (!auto) {
      const dash = this.state.weapon === "hunt" ? 3.2 : 2.2;
      king.x += king.fx * dash;
      king.z += king.fz * dash;
      this.clamp(king);
    }
    king.swing = 0.28;
    if (this.state.weapon === "hunt") {
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        this.fire({
          x: king.x, z: king.z, y: 1.4,
          tx: king.x + Math.cos(ang) * 2.4,
          tz: king.z + Math.sin(ang) * 2.4,
          ty: 0.2,
          dmg: king.dmg * 0.75,
          targetId: 0,
          side: "ally",
          kind: "arrow",
          aoe: 0.85,
          burn: 0,
          bounce: 0,
          pierce: 0,
          speed: 14 + (i % 3),
        });
      }
    } else if (this.state.weapon === "heavy") {
      const tx = king.x + king.fx * 12;
      const tz = king.z + king.fz * 12;
      for (const foe of this.foes()) {
        if (distPointSeg(foe.x, foe.z, king.x, king.z, tx, tz).d < 0.9) this.hurtActor(foe, king.dmg * 1.55);
      }
      this.fire({
        x: king.x, z: king.z, y: 1.1, tx, tz, ty: 0.8,
        dmg: 0, targetId: 0, side: "ally", kind: "bolt", aoe: 0, burn: 0, bounce: 0, pierce: 0, speed: 28,
      });
    } else {
      const list = this.foes()
        .map((foe) => ({ foe, d: Math.hypot(foe.x - king.x, foe.z - king.z) }))
        .filter((row) => row.d < 11)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      for (const row of list) {
        row.foe.marked = 6.5;
        this.fire({
          x: king.x, z: king.z, y: 1.2, tx: row.foe.x, tz: row.foe.z, ty: 1,
          dmg: 0, targetId: row.foe.id, side: "ally", kind: "mark", aoe: 0, burn: 0, bounce: 0, pierce: 0, speed: 20,
        });
      }
    }
    this.state.skillCd = this.state.skillMax;
    this.state.events.push({ t: "skill", x: king.x, z: king.z });
  }

  private updateBuild(_dt: number, controls: Controls): void {
    const s = this.state;
    if (s.phase === "win" || s.phase === "lose" || !s.king.alive) {
      s.hold = null;
      s.focusPad = null;
      s.actions = [];
      return;
    }
    const focus = this.findPad();
    if (focus?.id !== this.focusId) {
      this.focusId = focus?.id ?? null;
      s.arm = 0;
      s.hold = null;
    }
    s.focusPad = focus?.id ?? null;
    s.actions = focus ? this.actionsFor(focus.id) : [];
    s.hold = null;
    if (!focus || s.actions.length === 0) return;
    // Several cards: nothing is built until the player taps one.
    if (s.actions.length > 1) {
      const pick = controls.choicePick;
      if (pick >= 0 && pick < s.actions.length) {
        const chosen = s.actions[pick];
        if (s.gold >= chosen.cost) {
          s.arm = pick;
          this.apply(focus.id, chosen);
        } else this.nagGold();
      }
      return;
    }
    // One option: wait for the button or Space. Standing nearby does not spend gold.
    if (!controls.confirmBuild) return;
    const action = s.actions[0];
    if (s.gold >= action.cost) this.apply(focus.id, action);
    else this.nagGold();
  }

  private nagGold(): void {
    if (this.goldNag > 0) return;
    this.say("no-gold");
    this.state.shake = 0.2;
    this.goldNag = 1.1;
  }

  private apply(padId: string, action: BuildAction): void {
    const pad = this.levelPads().find((item) => item.id === padId);
    if (!pad) return;
    if (this.state.gold < action.cost) return;
    const existing = this.building(padId);
    const snap = this.captureUndo(padId, action.cost, existing);
    snap.key = action.key;
    this.state.gold -= action.cost;
    if (action.key === "king-arm") {
      this.state.kingRank = Math.min(3, this.state.kingRank + 1);
      this.applyKingArm();
      this.finishUndo(snap, this.castle());
      this.state.events.push({ t: "build", x: pad.x, z: pad.z });
      return;
    }
    if (action.key === "oil" && existing) {
      existing.oil = true;
      this.finishUndo(snap, existing);
      this.state.events.push({ t: "build", x: pad.x, z: pad.z });
      return;
    }
    if (action.key === "treb" && existing) {
      existing.treb = true;
      this.finishUndo(snap, existing);
      this.state.events.push({ t: "build", x: pad.x, z: pad.z });
      return;
    }
    let built = existing;
    if (!built) {
      built = this.makeBuilding(pad, 1, action.branch, action.unit, action.count);
      this.state.buildings.push(built);
    } else {
      built.tier += 1;
      if (action.branch) built.branch = action.branch;
      if (action.unit) built.unit = action.unit;
      if (action.count) built.count = action.count;
      const prev = built.max;
      built.max = this.maxHp(built);
      built.hp = Math.min(built.max, built.hp + (built.max - prev));
      built.pop = 0;
    }
    if (built.kind === "castle" && built.branch === "b") this.commandPost = true;
    if (built.kind === "barracks") this.refill(built);
    built.pop = 0;
    this.finishUndo(snap, built);
    this.state.events.push({ t: "build", x: pad.x, z: pad.z });
  }

  private beginWave(n: number, immediate: boolean): void {
    this.state.phase = "night";
    this.state.nextWaveIn = 0;
    this.aegis = this.has("aegis");
    const groups = this.waveFor(n);
    this.queue = groups.map((group, idx) => ({
      type: group.type,
      path: group.path,
      left: group.count,
      every: Math.max(0.35, group.gap),
      t: immediate && idx === 0 ? Math.min(group.delay, 0.8) : group.delay,
      boss: group.boss,
    }));
  }

  private beginDawn(): void {
    if (this.state.phase !== "night") return;
    this.state.phase = "dawn";
    this.phaseT = 4.0;
    this.state.nextWaveIn = 4.0;
    if (this.has("mender")) {
      for (const building of this.state.buildings) {
        if (building.alive) building.hp = Math.min(building.max, building.hp + building.max * 0.2);
      }
    }
    for (const building of this.state.buildings) {
      const econ = building.kind === "house" || building.kind === "mill" || building.kind === "field";
      const damaged = building.hp < building.max - 0.75;
      if (!building.alive) {
        building.alive = true;
        building.hp = building.max;
        building.pop = 0;
      } else if (econ && damaged) {
        building.hp = building.max;
      } else if (econ) {
        let pay = this.income(building);
        if (pay > 0 && this.has("harvest")) pay += 1;
        if (this.mut.has("halfGold")) pay = Math.round(pay * 0.5);
        if (pay > 0) {
          this.dropCoin(building.x, building.z, pay);
          this.float(building.x, building.z, "+" + pay + "🪙", "#ffd86b");
        }
      } else {
        building.hp = building.max;
      }
    }
    if (this.has("dawn")) {
      const gift = this.mut.has("halfGold") ? 1 : 2;
      const castle = this.castle();
      if (castle) {
        this.dropCoin(castle.x + 1.4, castle.z + 0.4, gift);
        this.float(castle.x, castle.z, "+" + gift);
      }
    }
    for (const building of this.state.buildings) {
      if (building.kind === "barracks" && building.alive) this.refill(building);
    }
    this.refreshPreview();
    this.state.events.push({ t: "dawn", x: this.state.king.x, z: this.state.king.z });
  }

  private finishDawn(): void {
    if (this.state.endless || this.state.night < this.state.nightTotal) {
      this.state.night += 1;
      this.beginWave(this.state.night, false);
      return;
    }
    this.win();
  }

  private win(): void {
    if (this.state.phase === "win" || this.state.phase === "lose") return;
    this.state.phase = "win";
    this.state.result = this.makeResult(true);
    this.say("win");
    this.state.events.push({ t: "win", x: this.state.king.x, z: this.state.king.z });
  }

  private lose(): void {
    if (this.state.phase === "win" || this.state.phase === "lose") return;
    this.state.phase = "lose";
    this.state.result = this.makeResult(false);
    this.say("lose");
    this.state.events.push({ t: "lose", x: this.castle()?.x ?? 0, z: this.castle()?.z ?? 0 });
  }

  private makeResult(win: boolean): MatchResult {
    const mult = 1 + this.opts.mutators.length * 0.5;
    const stars = win ? 1 + (this.state.castleMin >= 0.7 ? 1 : 0) + (this.state.econLost ? 0 : 1) : 0;
    const score = Math.round((win ? stars * 120 : Math.max(0, this.state.night - 1) * 25) * mult + this.state.gold);
    return {
      win,
      stars,
      score,
      nights: win ? this.state.night : Math.max(0, this.state.night - 1),
      gold: this.state.gold,
      econLost: this.state.econLost,
      castleRatio: this.state.castleMin,
      commandPost: this.commandPost,
      bossKills: this.state.bossKills,
    };
  }

  private updateSpawns(dt: number): void {
    for (const item of this.queue) {
      if (item.left <= 0) continue;
      item.t -= dt;
      if (item.t > 0) continue;
      if (this.foes().length >= 74 && item.type !== "boss") {
        item.t = 0.35;
        continue;
      }
      const path = this.level.paths.find((entry) => entry.id === item.path) ?? this.level.paths[0];
      const origin = path.points[0];
      this.spawnEnemy(item.type, path.id, 0, origin.x, origin.z, item.boss ?? null);
      item.left -= 1;
      item.t += item.every;
    }
  }

  private updateActors(dt: number): void {
    const count = this.state.actors.length;
    for (let i = 0; i < count; i++) {
      const actor = this.state.actors[i];
      if (!actor.alive) continue;
      actor.flash = Math.max(0, actor.flash - dt);
      actor.swing = Math.max(0, actor.swing - dt);
      actor.cd = Math.max(0, actor.cd - dt);
      actor.marked = Math.max(0, actor.marked - dt);
      if (actor.slow > 0) {
        actor.slow = Math.max(0, actor.slow - dt);
        if (actor.slow <= 0) actor.slowAmt = 0;
      }
      actor.poise = Math.max(0, actor.poise - dt);
      if (actor.burn > 0) {
        actor.burn -= dt;
        actor.hp -= 3.1 * dt;
        if (actor.hp <= 0) {
          this.killActor(actor);
          continue;
        }
      }
      if (actor.side === "ally") this.updateAlly(actor, dt);
      else this.updateFoe(actor, dt);
    }
    this.state.actors = this.state.actors.filter((actor) => actor.alive);
  }

  private updateAlly(actor: Actor, dt: number): void {
    const speed = this.speedOf(actor);
    if (actor.charge > 0) {
      actor.charge -= dt;
      actor.x += actor.fx * speed * 2.8 * dt;
      actor.z += actor.fz * speed * 2.8 * dt;
      actor.moving = true;
      for (const foe of this.foes()) {
        if (actor.struck.includes(foe.id)) continue;
        if (Math.hypot(foe.x - actor.x, foe.z - actor.z) < actor.r + foe.r + 0.15) {
          actor.struck.push(foe.id);
          const mult = this.has("cavalry") ? 2.5 : 1.65;
          this.hurtActor(foe, actor.dmg * mult);
          foe.knock = Math.max(foe.knock, 0.2);
          foe.kx = actor.fx * 7;
          foe.kz = actor.fz * 7;
        }
      }
      return;
    }
    actor.special -= dt;
    const foe = this.sortieTarget(actor);
    const dist = foe ? Math.hypot(foe.x - actor.x, foe.z - actor.z) : 99;
    if (actor.unit === "golem" && actor.special <= 0 && foe && dist < actor.aoe + 0.3) {
      for (const other of this.foes()) {
        if (Math.hypot(other.x - actor.x, other.z - actor.z) <= actor.aoe) this.hurtActor(other, actor.dmg * 1.15);
      }
      actor.special = 4.1;
      actor.swing = 0.35;
      this.state.shake = Math.max(this.state.shake, 0.22);
      this.state.events.push({ t: "slam", x: actor.x, z: actor.z });
    }
    if (actor.unit === "knight" && actor.special <= 0 && foe && dist < 6.4 && dist > 1.5) {
      const d = dist || 1;
      actor.fx = (foe.x - actor.x) / d;
      actor.fz = (foe.z - actor.z) / d;
      actor.struck = [];
      actor.charge = 0.36;
      actor.special = 5;
      return;
    }
    let tx = actor.homeX;
    let tz = actor.homeZ;
    if (actor.follow) {
      const slot = this.slot(actor);
      tx = slot.x;
      tz = slot.z;
    }
    if (foe && dist <= actor.range + 0.05) {
      if (actor.cd <= 0) this.allyStrike(actor, foe);
      actor.moving = false;
      const d = dist || 1;
      actor.fx = (foe.x - actor.x) / d;
      actor.fz = (foe.z - actor.z) / d;
    } else if (foe) {
      // Charge out to intercept: no barracks leash while enemies are on the map.
      const ranged = actor.unit === "crossbow" || actor.unit === "fire";
      const stop = ranged ? Math.max(1.2, actor.range - 0.6) : 0;
      if (ranged && dist <= stop + 0.4) {
        actor.moving = false;
        const d = dist || 1;
        actor.fx = (foe.x - actor.x) / d;
        actor.fz = (foe.z - actor.z) / d;
        if (actor.cd <= 0) this.allyStrike(actor, foe);
      } else if (ranged && dist > stop) {
        const d = dist || 1;
        this.move(actor, foe.x - ((foe.x - actor.x) / d) * stop, foe.z - ((foe.z - actor.z) / d) * stop, speed, dt);
      } else {
        this.move(actor, foe.x, foe.z, speed, dt);
      }
    } else {
      this.move(actor, tx, tz, speed, dt);
      // Wave cleared: regroup at the home post and recover.
      if (Math.hypot(actor.x - tx, actor.z - tz) < 1.2 && actor.hp < actor.max) {
        actor.hp = Math.min(actor.max, actor.hp + actor.max * 0.12 * dt);
      }
    }
  }

  /**
   * Pick the enemy an allied soldier should intercept. Searches the whole map (no small leash).
   * Prefers the nearest foe, biased toward enemies closer to the castle so soldiers defend the keep.
   */
  private sortieTarget(actor: Actor): Actor | null {
    const foes = this.foes();
    if (!foes.length) return null;
    const castle = this.castle();
    let best: Actor | null = null;
    let bestScore = Infinity;
    for (const foe of foes) {
      const d = Math.hypot(foe.x - actor.x, foe.z - actor.z);
      if (d > 48) continue;
      const dc = castle ? Math.hypot(foe.x - castle.x, foe.z - castle.z) : 0;
      // Nearby enemies win; among far ones, favour those threatening the castle.
      const score = d + dc * 0.35;
      if (score < bestScore) {
        bestScore = score;
        best = foe;
      }
    }
    return best;
  }

  private allyStrike(actor: Actor, foe: Actor): void {
    actor.cd = actor.reload * (this.watch(actor.x, actor.z) ? 0.88 : 1);
    actor.swing = 0.18;
    if (actor.unit === "spear" || actor.unit === "knight" || actor.unit === "golem") {
      const hit = actor.unit === "golem" ? actor.dmg : actor.dmg;
      this.hurtActor(foe, hit);
      if (actor.unit === "spear" && foe.poise <= 0) {
        const d = Math.hypot(foe.x - actor.x, foe.z - actor.z) || 1;
        foe.knock = 0.16;
        foe.kx = ((foe.x - actor.x) / d) * 6.5;
        foe.kz = ((foe.z - actor.z) / d) * 6.5;
        foe.poise = 2;
      }
      if (actor.unit === "golem") {
        for (const other of this.foes()) {
          if (other !== foe && Math.hypot(other.x - actor.x, other.z - actor.z) < 1.25) this.hurtActor(other, actor.dmg * 0.45);
        }
      }
      this.state.events.push({ t: "hit", x: foe.x, z: foe.z });
      return;
    }
    const fire = actor.unit === "fire";
    this.fire({
      x: actor.x, z: actor.z, y: 0.85,
      tx: foe.x, tz: foe.z, ty: foe.flying ? 1.45 : 0.6,
      dmg: actor.dmg,
      targetId: foe.id,
      side: "ally",
      kind: fire ? "fire" : "bolt",
      aoe: fire ? 1.65 : 0,
      burn: fire ? (this.has("ember") ? 4.4 : 2.2) : 0,
      bounce: 0,
      pierce: 0,
      speed: 16,
    });
    this.state.events.push({ t: "shoot", x: actor.x, z: actor.z });
  }

  private updateFoe(actor: Actor, dt: number): void {
    if (actor.kind === "boss") this.updateBoss(actor, dt);
    if (actor.kind === "necro") {
      actor.special -= dt;
      if (actor.special <= 0) {
        this.spawnEnemy("barrel", actor.pathId, actor.pi, actor.x + 0.35, actor.z + 0.2, null);
        actor.special = 5.6;
      }
    }
    if (actor.knock > 0) {
      actor.knock -= dt;
      actor.x += actor.kx * dt;
      actor.z += actor.kz * dt;
      if (actor.kind === "boss") this.bossTouch(actor);
      return;
    }
    actor.cd = Math.max(0, actor.cd - dt);
    if (actor.flying) {
      this.updateBat(actor, dt);
      return;
    }
    const speed = this.speedOf(actor);
    const path = this.level.paths.find((entry) => entry.id === actor.pathId) ?? this.level.paths[0];
    const wall = this.wallOnRoute(actor, path.points);
    if (actor.siege && wall && Math.hypot(wall.x - actor.x, wall.z - actor.z) < actor.range + 0.4) {
      this.strikeBuilding(actor, wall);
      return;
    }
    if (wall && this.touchWall(actor, wall)) {
      this.strikeBuilding(actor, wall);
      if (wall.alive && actor.range < 2.2) {
        if (wall.branch === "b") this.hurtActor(actor, 7);
        else if (this.nearBridge(wall.x, wall.z, 3.2)) this.hurtActor(actor, 4);
      }
      return;
    }
    const castle = this.castle();
    const prey = this.nearestPrey(actor);
    const goal = actor.pi >= path.points.length ? { x: castle?.x ?? 0, z: castle?.z ?? 0 } : path.points[actor.pi];
    const leash = Math.hypot(actor.x - goal.x, actor.z - goal.z);
    if (actor.kind === "caster") {
      const tower = this.nearestTowerOrBuilding(actor.x, actor.z, actor.range);
      if (tower && (!prey || Math.hypot(tower.x - actor.x, tower.z - actor.z) <= Math.hypot(prey.x - actor.x, prey.z - actor.z) + 1.2)) {
        this.strikeBuilding(actor, tower);
        return;
      }
    }
    if (prey && leash < 6.2) {
      const dist = Math.hypot(prey.x - actor.x, prey.z - actor.z);
      if (dist <= actor.range + prey.r * 0.2) this.strikeActor(actor, prey);
      else this.move(actor, prey.x, prey.z, speed, dt);
      return;
    }
    if (actor.pi >= path.points.length && castle) {
      const dist = Math.hypot(castle.x - actor.x, castle.z - actor.z);
      if (dist <= actor.range + 1.3) this.strikeBuilding(actor, castle);
      else this.move(actor, castle.x, castle.z, speed, dt);
      return;
    }
    const left = this.move(actor, goal.x, goal.z, speed, dt);
    if (left < 0.42 && actor.pi < path.points.length) actor.pi += 1;
  }

  private updateBat(actor: Actor, dt: number): void {
    const prey = this.nearestPrey(actor);
    const building = this.nearestLiveBuilding(actor.x, actor.z);
    const goal = prey && Math.hypot(prey.x - actor.x, prey.z - actor.z) < 4.2
      ? prey
      : building
        ? { x: building.x, z: building.z, r: 1, id: -1, alive: true }
        : null;
    if (!goal) return;
    const dist = Math.hypot(goal.x - actor.x, goal.z - actor.z);
    if (prey && dist <= actor.range + 0.2 && goal === prey) this.strikeActor(actor, prey);
    else if (building && dist <= actor.range + 0.8 && !prey) this.strikeBuilding(actor, building);
    else this.move(actor, goal.x, goal.z, this.speedOf(actor), dt);
  }

  private updateBoss(actor: Actor, dt: number): void {
    const ratio = actor.hp / actor.max;
    const phase = actor.phases >= 3 ? (ratio <= 0.33 ? 3 : ratio <= 0.66 ? 2 : 1) : ratio <= 0.45 ? 2 : 1;
    if (phase !== actor.bossPhase) {
      actor.bossPhase = phase;
      this.say("boss-" + phase, { name: actor.bossName });
      this.state.events.push({ t: "skill", x: actor.x, z: actor.z });
    }
    actor.special -= dt;
    if (actor.special > 0) return;
    if (actor.bossPhase <= 1) {
      for (let i = 0; i < 3; i++) this.spawnEnemy("barrel", actor.pathId, actor.pi, actor.x + (i - 1) * 0.45, actor.z, null);
      this.say("boss-summon", { name: actor.bossName });
      this.state.shake = Math.max(this.state.shake, 0.16);
      this.state.events.push({ t: "boss", x: actor.x, z: actor.z });
      actor.special = 7.2;
    } else if (actor.bossPhase === 2) {
      for (const ally of this.troops()) {
        if (Math.hypot(ally.x - actor.x, ally.z - actor.z) < 3.4) this.hurtActor(ally, actor.dmg * 0.65);
      }
      if (this.state.king.alive && Math.hypot(this.state.king.x - actor.x, this.state.king.z - actor.z) < 3.4) {
        this.hurtActor(this.state.king, actor.dmg * 0.45);
      }
      actor.knock = 0.42;
      actor.kx = actor.fx * 8;
      actor.kz = actor.fz * 8;
      this.grazed.clear();
      actor.special = 5.2;
      this.say("boss-shock", { name: actor.bossName });
      this.state.shake = Math.max(this.state.shake, 0.34);
      this.state.events.push({ t: "slam", x: actor.x, z: actor.z });
    } else {
      for (const ally of this.troops()) {
        if (Math.hypot(ally.x - actor.x, ally.z - actor.z) < 3.3) this.hurtActor(ally, actor.dmg * 0.8);
      }
      const castle = this.castle();
      if (castle && Math.hypot(castle.x - actor.x, castle.z - actor.z) < 3.6) this.hurtBuilding(castle, actor.dmg);
      this.spawnEnemy("bat", actor.pathId, actor.pi, actor.x, actor.z, null);
      this.spawnEnemy("bat", actor.pathId, actor.pi, actor.x + 0.5, actor.z, null);
      actor.special = 4;
      this.state.shake = 0.3;
      this.state.events.push({ t: "boom", x: actor.x, z: actor.z });
    }
  }

  private bossTouch(actor: Actor): void {
    for (const building of this.state.buildings) {
      if (!building.alive) continue;
      const reach = building.kind === "wall" ? 1.3 : 1.6;
      if (this.grazed.has(building.padId)) continue;
      if (Math.hypot(building.x - actor.x, building.z - actor.z) < reach) {
        this.grazed.add(building.padId);
        this.hurtBuilding(building, actor.dmg * 0.5);
      }
    }
  }

  private updateDefenses(dt: number): void {
    if (this.state.phase !== "night" && this.state.phase !== "dusk") return;
    for (const building of this.state.buildings) {
      if (!building.alive) continue;
      building.cd = Math.max(0, building.cd - dt);
      if (building.kind === "tower") {
        const stats = this.towerStats(building);
        if (building.cd > 0) continue;
        const target = this.towerTarget(building.x, building.z, stats.range, stats.mode);
        if (!target) continue;
        const isFrost = building.branch === "c";
        this.fire({
          x: building.x, z: building.z, y: 2.1,
          tx: target.x, tz: target.z, ty: target.flying ? 1.5 : 0.7,
          dmg: stats.dmg, targetId: target.id, side: "ally",
          kind: isFrost ? "frost" : "bolt",
          aoe: isFrost ? stats.aoe : building.oil ? 0.85 : 0,
          burn: building.oil ? (this.has("ember") ? 4.2 : 2.6) : 0,
          bounce: 0, pierce: 0,
          slow: isFrost ? stats.slow : 0,
          slowAmt: isFrost ? stats.slowAmt : 0,
          speed: isFrost ? 17 : 20,
        });
        building.cd = stats.reload;
        this.state.events.push({ t: isFrost ? "frost" : "shoot", x: building.x, z: building.z });
      }
      if (building.kind === "wall" && building.treb) {
        if (building.cd > 0) continue;
        const target = this.nearestFoe(building.x, building.z, 11);
        if (!target) continue;
        this.fire({
          x: building.x, z: building.z, y: 2.2,
          tx: target.x, tz: target.z, ty: 0.6,
          dmg: 26, targetId: target.id, side: "ally",
          kind: "ball", aoe: 1.35, burn: 0, bounce: 0, pierce: 0, speed: 11,
        });
        building.cd = 2.4;
        this.state.events.push({ t: "shoot", x: building.x, z: building.z });
      }
      if (building.kind === "castle" && building.tier >= 2) {
        if (building.cd > 0) continue;
        const range = this.hill(building.x, building.z) ? 12.2 : 10.4;
        const target = this.nearestFoe(building.x, building.z, range);
        if (!target) continue;
        this.fire({
          x: building.x, z: building.z, y: 2.4,
          tx: target.x, tz: target.z, ty: target.flying ? 1.5 : 0.8,
          dmg: building.tier >= 3 ? 18 : 14,
          targetId: target.id, side: "ally", kind: "ball", aoe: 0, burn: 0, bounce: 0, pierce: 0, speed: 17,
        });
        building.cd = building.tier >= 3 ? 0.85 : 1.25;
      }
    }
  }

  private updateShots(dt: number): void {
    for (const shot of this.state.shots) {
      if (shot.gone) continue;
      if (shot.targetId) {
        const target = this.actorById(shot.targetId);
        if (target && target.alive) {
          shot.tx += (target.x - shot.tx) * 0.45;
          shot.tz += (target.z - shot.tz) * 0.45;
        }
      }
      const dx = shot.tx - shot.x;
      const dz = shot.tz - shot.z;
      const dy = shot.ty - shot.y;
      const dist = Math.hypot(dx, dz, dy) || 0.0001;
      const step = shot.speed * dt;
      if (step >= dist) {
        shot.x = shot.tx;
        shot.z = shot.tz;
        shot.y = shot.ty;
        this.impact(shot);
        shot.gone = true;
      } else {
        shot.x += (dx / dist) * step;
        shot.z += (dz / dist) * step;
        shot.y += (dy / dist) * step;
      }
    }
    if (this.state.shots.length > 100) this.state.shots.splice(0, this.state.shots.length - 80);
    this.state.shots = this.state.shots.filter((shot) => !shot.gone);
  }

  private impact(shot: Shot): void {
    if (shot.dmg <= 0 && shot.kind !== "fire") return;
    if (shot.side === "ally") {
      const hit = shot.targetId ? this.actorById(shot.targetId) : undefined;
      if (shot.aoe > 0) {
        for (const foe of this.foes()) {
          if (Math.hypot(foe.x - shot.x, foe.z - shot.z) <= shot.aoe) {
            this.hurtActor(foe, shot.dmg);
            if (shot.burn > 0) foe.burn = Math.max(foe.burn, shot.burn);
            if (shot.slow && shot.slow > 0) {
              foe.slow = Math.max(foe.slow, shot.slow);
              foe.slowAmt = Math.max(foe.slowAmt, shot.slowAmt || 0.4);
            }
          }
        }
        this.state.events.push({ t: shot.kind === "frost" ? "frost" : "boom", x: shot.x, z: shot.z });
      } else if (hit && hit.alive) {
        this.hurtActor(hit, shot.dmg);
        if (shot.burn > 0) hit.burn = Math.max(hit.burn, shot.burn);
        if (shot.slow && shot.slow > 0) {
          hit.slow = Math.max(hit.slow, shot.slow);
          hit.slowAmt = Math.max(hit.slowAmt, shot.slowAmt || 0.4);
        }
        if (shot.pierce > 0) {
          for (const foe of this.foes()) {
            if (foe === hit) continue;
            if (distPointSeg(foe.x, foe.z, shot.ox, shot.oz, shot.tx, shot.tz).d < 0.75) this.hurtActor(foe, shot.dmg * 0.7);
          }
        }
        if (shot.bounce > 0) {
          let next: Actor | null = null;
          let best = 4.2;
          for (const foe of this.foes()) {
            if (!foe.alive || foe === hit) continue;
            const d = Math.hypot(foe.x - hit.x, foe.z - hit.z);
            if (d < best) {
              best = d;
              next = foe;
            }
          }
          if (next) {
            this.fire({
              x: hit.x, z: hit.z, y: 0.8, tx: next.x, tz: next.z, ty: 0.7,
              dmg: shot.dmg * 0.75, targetId: next.id, side: "ally", kind: "rune",
              aoe: 0, burn: 0, bounce: shot.bounce - 1, pierce: 0, speed: 16,
            });
          }
        }
      }
      return;
    }
    const king = this.state.king;
    if (king.alive && Math.hypot(king.x - shot.x, king.z - shot.z) < 0.8) {
      this.hurtActor(king, shot.dmg);
      return;
    }
    for (const ally of this.troops()) {
      if (Math.hypot(ally.x - shot.x, ally.z - shot.z) < 0.7) {
        this.hurtActor(ally, shot.dmg);
        return;
      }
    }
    const building = this.nearestLiveBuilding(shot.x, shot.z);
    if (building && Math.hypot(building.x - shot.x, building.z - shot.z) < 1.8) this.hurtBuilding(building, shot.dmg);
  }

  private updateCoins(dt: number): void {
    const king = this.state.king;
    const keep: Coin[] = [];
    for (const coin of this.state.coins) {
      coin.vy -= 16 * dt;
      coin.y += coin.vy * dt;
      if (coin.y < 0.22) {
        coin.y = 0.22;
        coin.vy = Math.abs(coin.vy) * 0.42;
        if (coin.vy < 0.35) coin.vy = 0;
      }
      coin.age += dt;
      if (king.alive) {
        const dx = king.x - coin.x;
        const dz = king.z - coin.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 4.4 || coin.age > 10) {
          const pull = dist < 4.4 ? 14.5 : 4.2;
          coin.x += (dx / (dist || 1)) * pull * dt;
          coin.z += (dz / (dist || 1)) * pull * dt;
        }
        if (dist < 0.72) {
          this.state.gold += coin.value;
          this.float(king.x, king.z, "+" + coin.value + "🪙", "#ffd86b");
          this.state.events.push({ t: "coin", x: king.x, z: king.z });
          continue;
        }
      }
      keep.push(coin);
    }
    this.state.coins = keep;
    this.state.floats = this.state.floats.filter((item) => {
      item.y += dt * 0.7;
      item.life -= dt;
      return item.life > 0;
    });
  }

  private decay(dt: number): void {
    for (const building of this.state.buildings) {
      building.pop = Math.min(1, building.pop + dt * 2.4);
      if (building.flash > 0) building.flash = Math.max(0, building.flash - dt);
    }
  }

  private fadeLight(dt: number): void {
    const target =
      this.state.phase === "lose"
        ? 0.38
        : this.state.phase === "night" || this.state.phase === "dusk"
          ? 0.14 + Math.min(0.22, (this.state.night - 1) * 0.035)
          : 0;
    this.state.light += (target - this.state.light) * (1 - Math.exp(-dt * 1.7));
  }

  private toggleGroup(group: number): void {
    const members = this.troops().filter((actor) => {
      if (group === 1) return true;
      if (group === 2) return actor.unit === "spear" || actor.unit === "knight";
      if (group === 3) return actor.unit === "crossbow" || actor.unit === "fire";
      return actor.unit === "golem";
    });
    if (!members.length) return;
    const follow = members.some((actor) => !actor.follow);
    for (const actor of members) {
      actor.follow = follow;
      if (!follow) {
        actor.homeX = actor.x;
        actor.homeZ = actor.z;
      }
    }
    this.state.events.push({ t: "ui", x: this.state.king.x, z: this.state.king.z });
  }

  private slot(actor: Actor): Vec {
    const king = this.state.king;
    const followers = this.troops().filter((item) => item.follow).sort((a, b) => a.id - b.id);
    const index = Math.max(0, followers.findIndex((item) => item.id === actor.id));
    const side = (index % 2 === 0 ? -1 : 1) * Math.ceil((index + 1) / 2);
    const rx = -king.fz;
    const rz = king.fx;
    return {
      x: king.x - king.fx * 1.05 + rx * side * 0.78,
      z: king.z - king.fz * 1.05 + rz * side * 0.78,
    };
  }

  private fire(spec: Omit<Shot, "id" | "ox" | "oz" | "gone">): void {
    this.state.shots.push({
      ...spec,
      id: this.nextId++,
      ox: spec.x,
      oz: spec.z,
      gone: false,
    });
  }

  private spawnEnemy(type: EnemyId, pathId: string, pi: number, x: number, z: number, boss: WaveGroup["boss"] | null): void {
    if (type !== "boss" && this.foes().length >= 78) return;
    const base = FOE[type];
    const actor = blank();
    actor.id = this.nextId++;
    actor.side = "enemy";
    actor.kind = type;
    let hp = boss ? boss.hp : base.hp * this.hpScale;
    if (!boss && this.level.id <= 3) hp *= 1.16;
    actor.hp = hp;
    actor.max = hp;
    actor.dmg = base.dmg * (boss ? 1 : this.dmgScale) * (!boss && this.level.id <= 3 ? 1.08 : 1);
    actor.range = base.range;
    actor.reload = base.reload;
    actor.speed = base.speed;
    actor.r = boss ? 1.08 : base.r;
    actor.flying = Boolean(base.flying);
    actor.siege = Boolean(base.siege);
    actor.elite = Boolean(base.elite) || Boolean(boss);
    actor.x = x;
    actor.z = z;
    actor.pathId = pathId;
    actor.pi = pi;
    actor.wobble = this.rng();
    actor.aggro = base.aggro;
    if (boss) {
      actor.bossName = boss.name;
      actor.phases = boss.phases;
      actor.bossPhase = 1;
      actor.special = 2.5;
      this.say("boss-1", { name: boss.name });
      this.state.events.push({ t: "boss", x, z });
    }
    const castle = this.castle();
    const dx = (castle?.x ?? 0) - x;
    const dz = (castle?.z ?? 0) - z;
    const dist = Math.hypot(dx, dz) || 1;
    actor.fx = dx / dist;
    actor.fz = dz / dist;
    this.state.actors.push(actor);
  }

  private refill(building: Bld): void {
    if (!building.unit) return;
    for (const actor of this.state.actors) {
      if (actor.padId === building.padId && actor.unit !== building.unit) actor.alive = false;
    }
    const mine = this.state.actors.filter((actor) => actor.alive && actor.padId === building.padId && actor.unit === building.unit);
    if (building.unit === "golem") {
      const stats = this.golemNumbers(building);
      if (mine[0]) {
        const ratio = mine[0].hp / mine[0].max;
        mine[0].max = stats.hp;
        mine[0].hp = Math.max(mine[0].hp, stats.hp * ratio);
        mine[0].dmg = stats.dmg;
        mine[0].aoe = stats.aoe;
        return;
      }
      this.spawnTroop(building, 0, stats);
      return;
    }
    const need = building.count - mine.length;
    for (let i = 0; i < need; i++) this.spawnTroop(building, mine.length + i, null);
  }

  private spawnTroop(building: Bld, index: number, golem: { hp: number; dmg: number; aoe: number } | null): void {
    const unit = building.unit;
    if (!unit) return;
    const base = UNIT[unit];
    const actor = blank();
    actor.id = this.nextId++;
    actor.side = "ally";
    actor.kind = unit;
    actor.unit = unit;
    const hp = golem ? golem.hp : base.hp * (this.has("heart") && unit === "golem" ? 1.4 : 1);
    actor.hp = hp;
    actor.max = hp;
    actor.dmg = golem ? golem.dmg : base.dmg;
    actor.range = base.range;
    actor.reload = base.reload;
    actor.speed = base.speed;
    actor.r = base.r;
    actor.aoe = golem ? golem.aoe : unit === "golem" ? 2.25 : 0;
    actor.padId = building.padId;
    actor.follow = false;
    actor.special = 1.2 + index * 0.15;
    const fx = -Math.sin(building.rot);
    const fz = -Math.cos(building.rot);
    const rx = Math.cos(building.rot);
    const rz = -Math.sin(building.rot);
    const side = (index - 1.5) * 0.72;
    actor.x = building.x + fx * 1.35 + rx * side;
    actor.z = building.z + fz * 1.35 + rz * side;
    actor.homeX = actor.x;
    actor.homeZ = actor.z;
    actor.fx = fx || 1;
    actor.fz = fz;
    actor.wobble = this.rng();
    this.state.actors.push(actor);
  }

  private golemNumbers(building: Bld): { hp: number; dmg: number; aoe: number } {
    let hp = 250;
    let dmg = 26;
    let aoe = 2.25;
    if (this.has("heart")) hp *= 1.4;
    if (building.branch === "a") hp *= 1.55;
    if (building.branch === "b") {
      aoe = 3.35;
      dmg *= 1.22;
    }
    if (building.tier >= 2) {
      hp *= 1.28;
      dmg *= 1.22;
    }
    return { hp, dmg, aoe };
  }

  private makeBuilding(pad: { id: string; kind: BuildingKind; x: number; z: number; rot: number; len: number; gate?: boolean; hero?: boolean }, tier: number, branch: Branch | null, unit: UnitId | null, count: number): Bld {
    const building: Bld = {
      padId: pad.id,
      kind: pad.kind,
      x: pad.x,
      z: pad.z,
      rot: pad.rot,
      len: pad.len,
      tier,
      branch,
      unit,
      count,
      hp: 1,
      max: 1,
      alive: true,
      pop: 0,
      cd: 0.2,
      gate: Boolean(pad.gate),
      hero: Boolean(pad.hero),
      oil: false,
      treb: false,
      flash: 0,
    };
    building.max = this.maxHp(building);
    building.hp = building.max;
    return building;
  }

  private maxHp(building: Bld): number {
    const base: Record<BuildingKind, number> = {
      castle: 580,
      house: 100,
      field: 56,
      mill: 86,
      wall: 240,
      tower: 180,
      barracks: 120,
    };
    let hp = base[building.kind];
    if (building.kind === "wall" && building.branch === "a") hp *= 2;
    if (building.kind === "wall" && building.branch === "b") hp *= 1.22;
    if (building.kind === "wall" && this.has("bastion")) hp *= 1.3;
    if (building.kind === "castle" && building.branch === "a") hp *= 1.6;
    if (building.kind === "castle" && building.tier >= 3) hp *= 1.28;
    if (building.kind === "wall" && this.nearBridge(building.x, building.z, 3.2)) hp *= 1.4;
    if (building.kind === "wall" || building.kind === "castle") hp *= 1 + this.talents.fortress * 0.12;
    return hp;
  }

  private income(building: Bld): number {
    if (building.kind === "house") return (building.branch === "a" ? 4 : building.branch === "b" ? 3 : 2) + this.talents.economy;
    if (building.kind === "mill") return (building.branch === "a" ? 6 : building.branch === "b" ? 4 : 3) + this.talents.economy;
    if (building.kind === "field") {
      const wind = this.state.buildings.some((mill) => mill.kind === "mill" && mill.alive && mill.branch === "b" && Math.hypot(mill.x - building.x, mill.z - building.z) < 7.5);
      return wind ? 2 : 1;
    }
    return 0;
  }

  private towerStats(building: Bld): { dmg: number; range: number; reload: number; mode: "any" | "sniper"; slow: number; slowAmt: number; aoe: number } {
    let dmg = 12;
    let range = 8.3;
    let reload = 0.8;
    let mode: "any" | "sniper" = "any";
    let slow = 0;
    let slowAmt = 0;
    let aoe = 0;
    if (building.branch === "a") {
      dmg = 6.5;
      range = 7.7;
      reload = 0.28;
    } else if (building.branch === "b") {
      dmg = 30;
      range = 12.4;
      reload = 1.62;
      mode = "sniper";
    } else if (building.branch === "c") {
      const fLv = this.talents.frost;
      dmg = (building.tier >= 2 ? 13 : 8) * (1 + fLv * 0.15);
      range = building.tier >= 2 ? 8.8 : 7.8;
      reload = building.tier >= 2 ? 0.92 : 1.05;
      slow = (building.tier >= 2 ? 3.0 : 2.4) + fLv * 0.6;
      slowAmt = building.tier >= 2 ? 0.52 : 0.4;
      aoe = building.tier >= 2 ? 1.45 : 1.05;
    }
    const tLv = this.talents.towers;
    if (tLv > 0) {
      range *= 1 + tLv * 0.06;
      reload /= 1 + tLv * 0.06;
    }
    if (this.hill(building.x, building.z)) range *= 1.18;
    if (this.nearBridge(building.x, building.z, 6.4)) {
      range *= 1.2;
      dmg *= 1.12;
    }
    return { dmg, range, reload, mode, slow, slowAmt, aoe };
  }

  private towerTarget(x: number, z: number, range: number, mode: "any" | "sniper"): Actor | null {
    let best: Actor | null = null;
    let score = -1e9;
    for (const foe of this.foes()) {
      const dist = Math.hypot(foe.x - x, foe.z - z);
      if (dist > range) continue;
      let value = -dist;
      if (mode === "sniper") {
        if (foe.siege || foe.kind === "boss" || foe.kind === "troll") value += 30;
        if (foe.flying) value += 10;
      }
      if (value > score) {
        score = value;
        best = foe;
      }
    }
    return best;
  }

  private waveFor(n: number): WaveGroup[] {
    let groups: WaveGroup[];
    if (n <= this.level.waves.length) {
      groups = this.level.waves[n - 1].map((group) => ({ ...group, boss: group.boss ? { ...group.boss } : undefined }));
    } else if (this.opts.endless) {
      groups = this.procedural(n);
    } else {
      const last = this.level.waves[this.level.waves.length - 1];
      groups = last.filter((group) => group.type !== "boss").map((group) => ({ ...group, count: Math.ceil(group.count * 1.2) }));
    }
    if (this.mut.has("moreBats") && n >= 2) {
      groups = groups.concat([{
        path: this.level.paths[0].id,
        type: "bat",
        count: 3 + Math.floor(n / 2),
        delay: 1,
        gap: 0.8,
      }]);
    }
    return groups;
  }

  private procedural(n: number): WaveGroup[] {
    const types: EnemyId[] = ["barrel", "thrower", "bat", "slime", "ram", "caster", "siege", "troll"];
    const groups: WaveGroup[] = [];
    const paths = this.level.paths;
    const lanes = Math.min(paths.length, 2 + Math.floor(n / 5));
    for (let i = 0; i < lanes; i++) {
      const type = types[(i + Math.floor(n / 3)) % types.length];
      groups.push({
        path: paths[i % paths.length].id,
        type,
        count: 4 + Math.floor(n * 0.7),
        delay: i * 1.4,
        gap: 0.7,
      });
    }
    if (n % 4 === 0) {
      groups.push({
        path: paths[0].id,
        type: "boss",
        count: 1,
        delay: 3,
        gap: 1,
        boss: { name: "暗影领主·长夜", hp: 620 + n * 70, phases: 3 },
      });
    }
    return groups;
  }

  private refreshPreview(): void {
    const wave = this.waveFor(this.state.night);
    const buckets = new Map<string, { type: EnemyId; count: number }[]>();
    for (const group of wave) {
      const list = buckets.get(group.path) ?? [];
      const found = list.find((item) => item.type === group.type);
      if (found) found.count += group.count;
      else list.push({ type: group.type, count: group.count });
      buckets.set(group.path, list);
    }
    const previews: Preview[] = [];
    for (const [pathId, stacks] of buckets) {
      const path = this.level.paths.find((item) => item.id === pathId) ?? this.level.paths[0];
      const a = path.points[0];
      const b = path.points[1] ?? a;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      previews.push({ path: pathId, x: a.x + (dx / len) * 1.1, z: a.z + (dz / len) * 1.1, stacks });
    }
    this.state.previews = previews;
  }

  /** How far the king stands outside every live pad trigger. Negative means inside one. */
  spawnClearance(): number {
    return this.padClearance(this.state.king.x, this.state.king.z);
  }

  private tickUndo(dt: number): void {
    const rec = this.undoRec;
    if (!rec) return;
    rec.left -= dt;
    const live = this.state.buildings.find((building) => building.padId === rec.padId);
    const hit = !live || !live.alive || live.hp < rec.hpAfter - 0.4;
    const kingHit = rec.key === "king-arm" && this.state.king.hp < rec.king.hp - 0.4;
    if (rec.left <= 0 || hit || kingHit) {
      this.undoRec = null;
      this.state.undoOffer = null;
      return;
    }
    this.state.undoOffer = { cost: rec.cost, left: rec.left };
  }

  private tryUndo(): void {
    const rec = this.undoRec;
    if (!rec) return;
    if (!rec.before) {
      this.state.buildings = this.state.buildings.filter((building) => building.padId !== rec.padId);
      for (const actor of this.state.actors) {
        if (actor.padId === rec.padId) actor.alive = false;
      }
    } else {
      const live = this.state.buildings.find((building) => building.padId === rec.padId);
      if (live && rec.key !== "king-arm") {
        live.tier = rec.before.tier;
        live.branch = rec.before.branch;
        live.unit = rec.before.unit;
        live.count = rec.before.count;
        live.hp = rec.before.hp;
        live.max = rec.before.max;
        live.alive = rec.before.alive;
        live.oil = rec.before.oil;
        live.treb = rec.before.treb;
        live.pop = rec.before.pop;
        for (const actor of this.state.actors) {
          if (actor.padId !== rec.padId) continue;
          actor.alive = rec.troopIds.includes(actor.id);
        }
        if (live.kind === "barracks") this.refill(live);
      }
    }
    if (rec.key === "king-arm") {
      this.state.kingRank = rec.king.rank;
      this.state.king.dmg = rec.king.dmg;
      this.state.king.range = rec.king.range;
    }
    if (rec.key === "castle-b") this.commandPost = false;
    this.state.gold += rec.cost;
    this.float(this.state.king.x, this.state.king.z, "+" + rec.cost);
    this.state.events.push({ t: "ui", x: this.state.king.x, z: this.state.king.z });
    this.undoRec = null;
    this.state.undoOffer = null;
  }

  private captureUndo(padId: string, cost: number, existing: Bld | undefined): UndoRec {
    const king = this.state.king;
    return {
      padId,
      cost,
      key: "",
      left: 3,
      hpAfter: existing?.hp ?? 0,
      before: existing
        ? {
            tier: existing.tier,
            branch: existing.branch,
            unit: existing.unit,
            count: existing.count,
            hp: existing.hp,
            max: existing.max,
            alive: existing.alive,
            oil: existing.oil,
            treb: existing.treb,
            pop: existing.pop,
          }
        : null,
      king: { rank: this.state.kingRank, dmg: king.dmg, range: king.range, hp: king.hp },
      troopIds: this.state.actors.filter((actor) => actor.alive && actor.padId === padId).map((actor) => actor.id),
    };
  }

  private finishUndo(snap: UndoRec, building: Bld | undefined): void {
    snap.left = 3;
    snap.hpAfter = building?.hp ?? snap.hpAfter;
    this.undoRec = snap;
    this.state.undoOffer = { cost: snap.cost, left: snap.left };
  }

  private applyKingArm(): void {
    const base = WEAPON[this.state.weapon];
    const rank = this.state.kingRank;
    this.state.king.dmg = base.dmg * (1 + 0.28 * rank) * (1 + this.talents.king * 0.1);
    this.state.king.range = base.range * (1 + 0.1 * rank);
  }

  private findSpawn(cx: number, cz: number): Vec {
    const maxX = this.level.spanX * 0.46 - 0.4;
    const maxZ = this.level.spanZ * 0.46 - 0.4;
    let best: Vec | null = null;
    let bestScore = 1e9;
    const consider = (x: number, z: number, need: number) => {
      if (Math.abs(x) > maxX || Math.abs(z) > maxZ) return;
      if (this.padClearance(x, z) < need) return;
      const score = Math.hypot(x - cx, z - cz) + this.pathPenalty(x, z);
      if (score < bestScore) {
        bestScore = score;
        best = { x, z };
      }
    };
    for (const need of [0.7, 0.45]) {
      best = null;
      bestScore = 1e9;
      for (let ring = 0; ring < 28; ring++) {
        const rad = 1.2 + ring * 0.38;
        const steps = 20 + ring;
        for (let i = 0; i < steps; i++) {
          const ang = (i / steps) * Math.PI * 2;
          consider(cx + Math.cos(ang) * rad, cz + Math.sin(ang) * rad, need);
        }
      }
      if (best) return best;
    }
    best = null;
    bestScore = 1e9;
    for (let x = -maxX; x <= maxX; x += 0.55) {
      for (let z = -maxZ; z <= maxZ; z += 0.55) consider(x, z, 0.35);
    }
    if (best) return best;
    return { x: clamp(cx, -maxX, maxX), z: clamp(cz, -maxZ, maxZ) };
  }

  private padClearance(x: number, z: number): number {
    let gap = 1e9;
    for (const pad of this.levelPads()) {
      let dist = Math.hypot(x - pad.x, z - pad.z);
      let limit = pad.kind === "castle" ? 3.35 : 2.15;
      if (pad.kind === "wall") {
        const [a, b] = wallEnds(pad.x, pad.z, pad.rot, pad.len);
        dist = distPointSeg(x, z, a.x, a.z, b.x, b.z).d;
        limit = 1.85;
      }
      gap = Math.min(gap, dist - limit);
    }
    return gap;
  }

  private pathPenalty(x: number, z: number): number {
    let near = 1e9;
    for (const path of this.level.paths) near = Math.min(near, distPolyline(x, z, path.points));
    if (near >= 2.4) return 0;
    return (2.4 - near) * 6;
  }

  private nearBridge(x: number, z: number, radius: number): boolean {
    for (const bridge of this.level.bridges ?? []) {
      if (distPointSeg(x, z, bridge.x1, bridge.z1, bridge.x2, bridge.z2).d <= radius) return true;
    }
    return false;
  }

  /** Ground enemies on a bridge deck move slower. The bridgehead bonus uses nearBridge. */
  private bridgeHold(x: number, z: number): boolean {
    for (const bridge of this.level.bridges ?? []) {
      if (distPointSeg(x, z, bridge.x1, bridge.z1, bridge.x2, bridge.z2).d <= bridge.w * 0.5 + 0.15) return true;
    }
    return false;
  }

  private findPad(): { id: string; x: number; z: number } | null {
    const king = this.state.king;
    let best: { id: string; x: number; z: number; d: number } | null = null;
    for (const pad of this.levelPads()) {
      if (this.actionsFor(pad.id).length === 0) continue;
      let dist = Math.hypot(king.x - pad.x, king.z - pad.z);
      let limit = pad.kind === "castle" ? 3.35 : 2.15;
      if (pad.kind === "wall") {
        const [a, b] = wallEnds(pad.x, pad.z, pad.rot, pad.len);
        dist = distPointSeg(king.x, king.z, a.x, a.z, b.x, b.z).d;
        limit = 1.85;
      }
      if (dist < limit && (!best || dist < best.d)) best = { id: pad.id, x: pad.x, z: pad.z, d: dist };
    }
    return best;
  }

  private wallOnRoute(actor: Actor, points: Vec[]): Bld | null {
    let best: Bld | null = null;
    let bestD = actor.siege ? actor.range : 1.15;
    for (const building of this.state.buildings) {
      if (building.kind !== "wall" || !building.alive) continue;
      if (this.distPath(building.x, building.z, points) > 2.3) continue;
      const [a, b] = wallEnds(building.x, building.z, building.rot, building.len);
      const dist = distPointSeg(actor.x, actor.z, a.x, a.z, b.x, b.z).d;
      if (dist < bestD) {
        bestD = dist;
        best = building;
      }
    }
    return best;
  }

  private touchWall(actor: Actor, wall: Bld): boolean {
    const [a, b] = wallEnds(wall.x, wall.z, wall.rot, wall.len);
    return distPointSeg(actor.x, actor.z, a.x, a.z, b.x, b.z).d < actor.r + 0.55;
  }

  private distPath(x: number, z: number, points: Vec[]): number {
    let best = 1e9;
    for (let i = 0; i < points.length - 1; i++) {
      best = Math.min(best, distPointSeg(x, z, points[i].x, points[i].z, points[i + 1].x, points[i + 1].z).d);
    }
    return best;
  }

  private nearestPrey(actor: Actor): Actor | null {
    let best: Actor | null = null;
    let bestD = actor.aggro;
    const consider = (other: Actor) => {
      if (!other.alive || other.side !== "ally") return;
      const dist = Math.hypot(other.x - actor.x, other.z - actor.z);
      if (dist < bestD) {
        bestD = dist;
        best = other;
      }
    };
    consider(this.state.king);
    for (const ally of this.state.actors) consider(ally);
    return best;
  }

  private nearestFoe(x: number, z: number, range: number): Actor | null {
    let best: Actor | null = null;
    let bestD = range;
    for (const foe of this.foes()) {
      const dist = Math.hypot(foe.x - x, foe.z - z);
      if (dist < bestD) {
        bestD = dist;
        best = foe;
      }
    }
    return best;
  }

  private nearestLiveBuilding(x: number, z: number): Bld | null {
    let best: Bld | null = null;
    let bestD = 1e9;
    for (const building of this.state.buildings) {
      if (!building.alive) continue;
      const dist = Math.hypot(building.x - x, building.z - z);
      const bias = building.kind === "castle" ? -0.4 : building.kind === "wall" ? 0.8 : 0;
      if (dist + bias < bestD) {
        bestD = dist + bias;
        best = building;
      }
    }
    return best;
  }

  private nearestTowerOrBuilding(x: number, z: number, range: number): Bld | null {
    let best: Bld | null = null;
    let bestScore = 1e9;
    for (const building of this.state.buildings) {
      if (!building.alive) continue;
      const dist = Math.hypot(building.x - x, building.z - z);
      if (dist > range) continue;
      const bias = building.kind === "tower" ? -2.0 : building.kind === "barracks" ? -0.8 : 0;
      if (dist + bias < bestScore) {
        bestScore = dist + bias;
        best = building;
      }
    }
    return best;
  }

  private strikeActor(actor: Actor, target: Actor): void {
    if (actor.cd > 0) return;
    actor.cd = actor.reload;
    actor.swing = 0.16;
    const d = Math.hypot(target.x - actor.x, target.z - actor.z) || 1;
    actor.fx = (target.x - actor.x) / d;
    actor.fz = (target.z - actor.z) / d;
    if (actor.range > 2.4) {
      this.fire({
        x: actor.x, z: actor.z, y: actor.flying ? 1.5 : 0.8,
        tx: target.x, tz: target.z, ty: 0.8,
        dmg: this.foeDamage(actor), targetId: target.id, side: "enemy",
        kind: actor.kind === "caster" ? "shadow" : "enemy", aoe: 0, burn: 0, bounce: 0, pierce: 0, speed: actor.kind === "caster" ? 13 : 12,
      });
      return;
    }
    this.hurtActor(target, this.foeDamage(actor));
    this.state.events.push({ t: "hit", x: target.x, z: target.z });
  }

  private strikeBuilding(actor: Actor, building: Bld): void {
    if (actor.cd > 0) return;
    actor.cd = actor.reload;
    actor.swing = 0.16;
    const d = Math.hypot(building.x - actor.x, building.z - actor.z) || 1;
    actor.fx = (building.x - actor.x) / d;
    actor.fz = (building.z - actor.z) / d;
    if (actor.range > 2.4 && actor.kind !== "boss") {
      this.fire({
        x: actor.x, z: actor.z, y: 0.9,
        tx: building.x, tz: building.z, ty: 0.8,
        dmg: this.foeDamage(actor), targetId: 0, side: "enemy",
        kind: actor.kind === "caster" ? "shadow" : "enemy", aoe: 0, burn: 0, bounce: 0, pierce: 0, speed: actor.kind === "caster" ? 13 : 11,
      });
      return;
    }
    const wallMult = actor.kind === "ram" && building.kind === "wall" ? 1.8 : 1;
    this.hurtBuilding(building, this.foeDamage(actor) * wallMult);
    this.state.events.push({ t: "hit", x: building.x, z: building.z });
  }

  private foeDamage(actor: Actor): number {
    let dmg = actor.dmg;
    if (actor.kind === "boss" && actor.bossPhase === 3) dmg *= 1.65;
    if (actor.kind === "boss" && actor.bossPhase === 2) dmg *= 1.25;
    return dmg;
  }

  private hurtActor(actor: Actor, amount: number): void {
    if (!actor.alive || amount <= 0) return;
    if (actor.kind === "king" && this.state.invuln > 0) return;
    let dmg = amount;
    if (actor.marked > 0) dmg *= 1.3;
    if (actor.side === "ally" && this.keepAura(actor.x, actor.z)) dmg *= 0.85;
    if (actor.side === "ally" && actor.unit && !actor.follow && this.commandPost && this.castle()?.branch === "b") dmg *= 0.83;
    actor.hp -= dmg;
    actor.flash = 0.12;
    if (actor.side === "enemy" && (actor.kind === "boss" || dmg >= 18)) {
      this.float(actor.x, actor.z, "-" + Math.round(dmg), actor.kind === "boss" ? "#ff7b6b" : "#ffd08a");
    }
    if (actor.hp <= 0) this.killActor(actor);
  }

  private hurtBuilding(building: Bld, amount: number): void {
    if (!building.alive || amount <= 0) return;
    if (building.kind === "castle" && this.aegis) {
      this.aegis = false;
      this.say("aegis");
      this.state.events.push({ t: "ui", x: building.x, z: building.z });
      return;
    }
    building.hp -= amount;
    building.flash = 0.12;
    if (building.kind === "castle") {
      this.state.castleMin = Math.min(this.state.castleMin, Math.max(0, building.hp) / building.max);
      this.state.shake = Math.max(this.state.shake, 0.22);
    }
    if (building.hp <= 0) this.killBuilding(building);
  }

  private killActor(actor: Actor): void {
    if (!actor.alive) return;
    actor.alive = false;
    actor.hp = 0;
    if (actor.kind === "king") {
      this.state.kingDown = 4.4;
      this.say("down");
      this.state.events.push({ t: "hit", x: actor.x, z: actor.z });
      return;
    }
    if (actor.side === "enemy") {
      if (actor.kind === "slime") {
        this.spawnEnemy("slimelet", actor.pathId, actor.pi, actor.x + 0.4, actor.z, null);
        this.spawnEnemy("slimelet", actor.pathId, actor.pi, actor.x - 0.35, actor.z + 0.2, null);
      }
      if (actor.kind === "boss") {
        this.state.bossKills += 1;
        this.state.shake = Math.max(this.state.shake, 0.42);
        this.dropCoin(actor.x, actor.z, 6);
        this.dropCoin(actor.x + 0.5, actor.z - 0.3, 6);
        this.float(actor.x, actor.z, "+12🪙 👑", "#ffd86b");
      } else {
        const chance = actor.elite ? 1 : this.state.night === 1 ? 1 : this.has("bounty") ? 0.95 : 0.8;
        if (this.rng() < chance) {
          const value = actor.elite ? 3 : 1;
          this.dropCoin(actor.x, actor.z, value);
        }
      }
      this.state.events.push({ t: actor.elite ? "boom" : "hit", x: actor.x, z: actor.z });
    }
  }

  private killBuilding(building: Bld): void {
    if (!building.alive) return;
    building.alive = false;
    building.hp = 0;
    if (building.kind === "house" || building.kind === "mill" || building.kind === "field") this.state.econLost = true;
    if (building.kind === "barracks") {
      for (const actor of this.state.actors) {
        if (actor.padId === building.padId) actor.alive = false;
      }
    }
    this.state.events.push({ t: "boom", x: building.x, z: building.z });
    if (building.kind === "castle") this.lose();
  }

  private dropCoin(x: number, z: number, value: number): void {
    this.state.coins.push({
      id: this.nextId++,
      x: x + (this.rng() - 0.5) * 0.7,
      z: z + (this.rng() - 0.5) * 0.7,
      y: 0.7,
      vy: 3.4 + this.rng() * 1.4,
      value,
      age: 0,
    });
  }

  private float(x: number, z: number, text: string, color = "#f4efe4"): void {
    if (this.state.floats.length >= 24) this.state.floats.shift();
    this.state.floats.push({ id: this.nextId++, x, z, y: 1.4, text, life: 1.25, color });
  }

  private say(id: string, extra: { n?: number; name?: string } = {}): void {
    this.state.banner = { id, ...extra };
    this.state.bannerT = id.startsWith("tut") ? 3.2 : 2.3;
  }

  private move(actor: Actor, tx: number, tz: number, speed: number, dt: number): number {
    const dx = tx - actor.x;
    const dz = tz - actor.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.04) {
      actor.moving = false;
      return 0;
    }
    const step = Math.min(dist, speed * dt);
    actor.x += (dx / dist) * step;
    actor.z += (dz / dist) * step;
    actor.fx = dx / dist;
    actor.fz = dz / dist;
    actor.moving = step > 0.001;
    if (actor.side === "ally" || actor.kind === "king") this.clamp(actor);
    return dist - step;
  }

  private clamp(actor: Actor): void {
    const x = this.level.spanX * 0.46;
    const z = this.level.spanZ * 0.46;
    actor.x = clamp(actor.x, -x, x);
    actor.z = clamp(actor.z, -z, z);
  }

  private separate(): void {
    const list = this.state.actors.filter((actor) => actor.alive && !actor.flying);
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        if (a.side !== b.side) continue;
        let dx = b.x - a.x;
        let dz = b.z - a.z;
        const dist = Math.hypot(dx, dz) || 0.0001;
        const min = a.r + b.r * 0.85;
        if (dist >= min) continue;
        const push = ((min - dist) * 0.5) / dist;
        dx *= push;
        dz *= push;
        a.x -= dx;
        a.z -= dz;
        b.x += dx;
        b.z += dz;
      }
    }
  }

  private speedOf(actor: Actor): number {
    let speed = actor.speed;
    if (actor.side === "ally" && actor.unit && this.has("march")) speed *= 1.25;
    if (actor.side === "ally" && actor.follow && this.commandPost && this.castle()?.branch === "b") speed *= 1.4;
    if (this.level.mud && !actor.flying) speed *= 0.84;
    if (!actor.flying && this.terrain.water(actor.x, actor.z)) speed *= 0.78;
    if (actor.side === "enemy" && this.mut.has("haste")) speed *= 1.28;
    if (actor.side === "enemy" && !actor.flying && this.bridgeHold(actor.x, actor.z)) speed *= 0.62;
    if (actor.kind === "boss" && actor.bossPhase === 2) speed *= 1.45;
    if (actor.kind === "boss" && actor.bossPhase === 3) speed *= 1.2;
    if (actor.slow > 0 && actor.slowAmt > 0) speed *= Math.max(0.35, 1 - actor.slowAmt);
    return speed;
  }

  private rangeOf(actor: Actor): number {
    return actor.range * (this.hill(actor.x, actor.z) ? 1.18 : 1);
  }

  private hill(x: number, z: number): boolean {
    return this.terrain.height(x, z) > 0.85;
  }

  private watch(x: number, z: number): boolean {
    return this.state.buildings.some((building) => building.kind === "house" && building.alive && building.branch === "b" && Math.hypot(building.x - x, building.z - z) < 5.6);
  }

  private keepAura(x: number, z: number): boolean {
    const castle = this.castle();
    return Boolean(castle && castle.alive && castle.branch === "a" && Math.hypot(castle.x - x, castle.z - z) < 6.6);
  }

  private syncBoss(): void {
    const boss = this.state.actors.find((actor) => actor.alive && actor.kind === "boss");
    this.state.boss = boss
      ? { name: boss.bossName, hp: Math.max(0, boss.hp), max: boss.max, phase: boss.bossPhase }
      : null;
  }

  private castle(): Bld | undefined {
    return this.state.buildings.find((building) => building.kind === "castle");
  }

  private building(padId: string): Bld | undefined {
    return this.state.buildings.find((building) => building.padId === padId && building.tier >= 1);
  }

  private levelPads() {
    return this.level.pads.filter((pad) => {
      if (pad.kind === "tower" && this.mut.has("noTowers")) return false;
      if ((pad.kind === "mill" || pad.kind === "field") && !this.opts.millOpen) return false;
      if (pad.hero && !this.opts.hasGolem) return false;
      return true;
    });
  }

  private foes(): Actor[] {
    const list: Actor[] = [];
    for (const actor of this.state.actors) if (actor.alive && actor.side === "enemy") list.push(actor);
    return list;
  }

  private troops(): Actor[] {
    const list: Actor[] = [];
    for (const actor of this.state.actors) if (actor.alive && actor.side === "ally") list.push(actor);
    return list;
  }

  private actorById(id: number): Actor | undefined {
    if (this.state.king.id === id) return this.state.king;
    return this.state.actors.find((actor) => actor.id === id);
  }
}
