import * as THREE from "three";
import { AudioBus } from "./audio";
import { LEVELS, getLevel } from "./content";
import { createCopy, detectLang } from "./i18n";
import { InputController, emptyControls } from "./input";
import { basic, makeCoin, makeFoe, makeKing, makeLabel, makePad, makePriceBadge, makeShot, makeStructure, makeUnit, setNightGlow } from "./meshes";
import {
  MUTATORS,
  PERK_ORDER,
  TALENT_DEFS,
  TALENT_ORDER,
  WEAPONS,
  branchOpen,
  buildSeededChallenge,
  computeCrownReward,
  freshSave,
  freshTalents,
  hasUnit,
  hydrateSave,
  levelUnlocked,
  loadSave,
  mutatorsUnlocked,
  parseSaveJson,
  perkSlots,
  perkUnlocked,
  refundTalents,
  sanitizeLoadout,
  talentNextCost,
  totalSpentCrowns,
  totalStars,
  upgradeTalent,
  weaponUnlocked,
  writeSave,
  type SeededChallenge,
} from "./save";
import { Match, type Actor, type MatchOpts } from "./sim";
import { BIOMES, createTerrain, type TerrainField } from "./terrain";
import type { BuildingKind, Controls, EnemyId, LevelDef, MutatorId, PadDef, PerkId, TalentId, UnitId, WeaponId } from "./types";
import "./ui.css";
import { buildScenery, disposeScenery } from "./world";

const copy = createCopy(detectLang());
const save = loadSave();
sanitizeLoadout(save);

const app = document.querySelector<HTMLElement>("#app");
if (!app) throw new Error("missing #app");

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const audio = new AudioBus();
const input = new InputController();
input.attach();

const renderer = createRenderer();
const scene = new THREE.Scene();
scene.fog = new THREE.Fog("#b4dfdc", 58, 118);
const camera = new THREE.OrthographicCamera(-16, 16, 12, -12, 0.1, 180);
const hemi = new THREE.HemisphereLight("#d7ecff", "#3f7a52", 0.78);
const sun = new THREE.DirectionalLight("#fff1cc", 3.15);
sun.castShadow = true;
sun.shadow.mapSize.set(isMobile() ? 1024 : 2048, isMobile() ? 1024 : 2048);
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.035;
const shadow = sun.shadow.camera;
shadow.near = 2;
shadow.far = 70;
shadow.left = -26;
shadow.right = 26;
shadow.top = 26;
shadow.bottom = -26;
scene.add(hemi, sun, sun.target);
const torches: THREE.PointLight[] = [];
for (let i = 0; i < 6; i++) {
  const torch = new THREE.PointLight("#ffa448", 0, 15, 1.6);
  torch.castShadow = false;
  scene.add(torch);
  torches.push(torch);
}

const dyn = new THREE.Group();
const fx = new THREE.Group();
scene.add(dyn, fx);
const ringGeo = new THREE.RingGeometry(0.78, 0.96, 28);
const discGeo = new THREE.CircleGeometry(1, 14);
const barGeo = new THREE.BoxGeometry(1, 1, 1);
ringGeo.rotateX(-Math.PI / 2);
const holdMat = new THREE.MeshBasicMaterial({ color: "#e2b13a", transparent: true, opacity: 0.95, depthWrite: false });
const focusMat = new THREE.MeshBasicMaterial({ color: "#f7f3ea", transparent: true, opacity: 0.85, depthWrite: false });
const kingRingMat = new THREE.MeshBasicMaterial({ color: "#f4efe6", transparent: true, opacity: 0.9, depthWrite: false });
const holdRing = new THREE.Mesh(ringGeo, holdMat);
const focusRing = new THREE.Mesh(ringGeo, focusMat);
const kingRing = new THREE.Mesh(ringGeo, kingRingMat);
holdRing.visible = false;
focusRing.visible = false;
kingRing.visible = false;
fx.add(holdRing, focusRing, kingRing);

const skyColor = new THREE.Color();
const fogColor = new THREE.Color();
const mixB = new THREE.Color();
const hitFlashMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
const frostTintMat = new THREE.MeshStandardMaterial({ color: "#7bf3ff", emissive: "#38bdf8", emissiveIntensity: 0.45, roughness: 0.45 });
const sharedMats = new Set<THREE.Material>([hitFlashMat, frostTintMat]);
const iconMats = new Map<EnemyId, THREE.SpriteMaterial>();

let terrain: TerrainField = createTerrain(getLevel(1));
let scenery: THREE.Group | null = null;
let match = new Match(optsFor(getLevel(1)));
let selected = firstUnlocked();
let playing = false;
let helpOpen = false;
let pauseOpen = false;
let talentsOpen = false;
let lastCrownsEarned = 0;
let committed = false;
let snap = true;
let camFull = false;
let activeChallenge: SeededChallenge | null = null;
let lookX = 0;
let lookY = 0;
let lookZ = 0;
let time = 0;
let acc = 0;
let frames = 0;
let lost = false;
let choiceSig = "";
let resultSig = "";
let previewSig = "";

const actorViews = new Map<number, THREE.Group>();
const buildingViews = new Map<string, THREE.Group>();
const padViews = new Map<string, THREE.Group>();
const shotViews = new Map<number, THREE.Mesh>();
const coinViews = new Map<number, THREE.Mesh>();
const floatViews = new Map<number, THREE.Sprite>();
const previews = new THREE.Group();
dyn.add(previews);

const ui = mountUi();
loadLevel(selected);
paintMenu();
void hydrateSave(save).then((changed) => {
  if (!changed) return;
  sanitizeLoadout(save);
  selected = firstUnlocked();
  if (!playing) loadLevel(selected);
  paintMenu();
  if (talentsOpen) paintTalents();
});
document.body.dataset.mode = "menu";
window.addEventListener("resize", resize);
window.visualViewport?.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => audio.suspendIfHidden());
window.addEventListener("pointerdown", () => audio.unlock(), { passive: true });
window.addEventListener("keydown", (event) => {
  audio.unlock();
  if (event.code === "Escape") { if (helpOpen) setHelp(false); else if (playing) setPause(!pauseOpen); }
});
resize();
renderer.setAnimationLoop(loop);
installContextGuard();

window.__dusk = {
  mode: () => document.body.dataset.mode ?? "menu",
  start: (levelId: number) => {
    activeChallenge = null;
    if (!LEVELS.some((level) => level.id === levelId)) return;
    selected = levelId;
    startPlay(true);
  },
  unlockAll: (on: boolean) => {
    save.unlockAll = on;
    sanitizeLoadout(save);
    writeSave(save);
    if (!playing) {
      loadLevel(selected);
      paintMenu();
    }
  },
  buildAll: () => {
    ensurePlay();
    match.buildAll();
  },
  night: () => {
    ensurePlay();
    match.forceNight();
  },
  grant: (n: number) => {
    ensurePlay();
    match.grant(n);
  },
  teleport: (x: number, z: number) => {
    ensurePlay();
    match.teleport(x, z);
  },
  kingScreen: () => {
    const k = match.state.king;
    const v = new THREE.Vector3(k.x, terrain.height(k.x, k.z), k.z);
    v.project(camera);
    return { x: v.x, y: v.y };
  },
  pads: () =>
    match.level.pads.map((p) => {
      const built = match.state.buildings.some((b) => b.padId === p.id);
      const actions = match.actionsFor(p.id);
      const cost = actions.length ? Math.min(...actions.map((a) => a.cost)) : p.cost;
      return { id: p.id, kind: p.kind, x: p.x, z: p.z, cost, built };
    }),
  coins: () => match.state.coins.length,
  troops: () => match.state.actors.filter((a) => a.side === "ally" && a.alive).map((a) => ({ id: a.id, unit: a.unit, padId: a.padId, x: a.x, z: a.z, hp: a.hp })),
  foes: () => match.state.actors.filter((a) => a.side === "enemy" && a.alive).map((a) => ({ id: a.id, kind: a.kind, x: a.x, z: a.z, hp: a.hp })),
  buildingsDetail: () => match.state.buildings.map((b) => ({ padId: b.padId, kind: b.kind, unit: b.unit, alive: b.alive, hp: b.hp })),
  selfTest: () => selfTest(),
  cameraMode: () => (camFull ? "full" : "follow"),
  setCameraMode: (mode: "follow" | "full") => setCameraMode(mode === "full"),
  startChallenge: (kind: "daily" | "weekly") => startChallenge(kind),
  grantCrowns: (n: number) => {
    save.crowns += Math.max(0, Math.floor(n));
    save.crownsEarned += Math.max(0, Math.floor(n));
    void writeSave(save);
    paintMenu();
    if (talentsOpen) paintTalents();
  },
  getSave: () => ({ crowns: save.crowns, talents: { ...save.talents }, onboarded: save.onboarded }),
  openTalents: () => setTalents(true),
  skipToBossNight: () => {
    ensurePlay();
    match.jumpToNight(match.level.nights);
  },
  state: () => ({
    phase: match.state.phase,
    gold: match.state.gold,
    night: match.state.night,
    king: { x: match.state.king.x, z: match.state.king.z, hp: match.state.king.hp },
    buildings: match.state.buildings.length,
    enemies: match.state.actors.filter((actor) => actor.side === "enemy" && actor.alive).length,
  }),
};

function createRenderer(): THREE.WebGLRenderer {
  const canvas = document.createElement("canvas");
  app!.appendChild(canvas);
  const mobile = isMobile();
  const gl = new THREE.WebGLRenderer({
    canvas,
    antialias: !mobile,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
  });
  gl.outputColorSpace = THREE.SRGBColorSpace;
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.toneMappingExposure = 1.06;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFSoftShadowMap;
  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  return gl;
}

function isMobile(): boolean {
  return matchMedia("(pointer: coarse)").matches || Math.min(window.innerWidth, window.innerHeight) < 700;
}

function installContextGuard(): void {
  const canvas = renderer.domElement;
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    lost = true;
    renderer.setAnimationLoop(null);
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    renderer.setAnimationLoop(loop);
  });
}

function resize(): void {
  const w = app!.clientWidth || window.innerWidth;
  const h = app!.clientHeight || window.innerHeight;
  document.body.classList.toggle("touch", isMobile());
  const cap = isMobile() ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  renderer.setSize(w, h, false);
  const map = isMobile() ? 1024 : 2048;
  if (sun.shadow.mapSize.x !== map) sun.shadow.mapSize.set(map, map);
}

function firstUnlocked(): number {
  let pick = 1;
  for (const level of LEVELS) if (levelUnlocked(level.id, save)) pick = level.id;
  return pick;
}

function optsFor(level: LevelDef, challenge: SeededChallenge | null = null): MatchOpts {
  sanitizeLoadout(save);
  if (challenge) {
    return {
      level,
      weapon: challenge.weapon,
      perks: [...challenge.perks],
      mutators: [...challenge.mutators],
      unlockAll: true,
      hasCross: true,
      hasKnight: true,
      hasFire: true,
      hasGolem: true,
      houseBranch: true,
      millOpen: true,
      towerBranch: true,
      wallBranch: true,
      castleBranch: true,
      endless: false,
      tutorial: false,
      talents: { ...save.talents },
    };
  }
  return {
    level,
    weapon: save.weapon,
    perks: [...save.perks],
    mutators: [...save.mutators],
    unlockAll: save.unlockAll,
    hasCross: hasUnit("crossbow", save),
    hasKnight: hasUnit("knight", save),
    hasFire: hasUnit("fire", save),
    hasGolem: hasUnit("golem", save),
    houseBranch: branchOpen("house", save),
    millOpen: branchOpen("mill", save),
    towerBranch: branchOpen("tower", save),
    wallBranch: branchOpen("wall", save),
    castleBranch: branchOpen("castle", save),
    endless: Boolean(save.endless && level.id === 10 && (save.unlockAll || save.cleared.includes(10))),
    tutorial: level.id === 1 && !save.cleared.includes(1) && !save.unlockAll,
    talents: { ...save.talents },
  };
}

function loadLevel(id: number, challenge: SeededChallenge | null = null): void {
  const level = getLevel(id);
  selected = id;
  if (scenery) {
    disposeScenery(scenery);
    scenery.removeFromParent();
  }
  terrain = createTerrain(level);
  scenery = buildScenery(level, terrain, isMobile());
  scene.add(scenery);
  clearDyn();
  match = new Match(optsFor(level, challenge));
  committed = false;
  choiceSig = "";
  resultSig = "";
  previewSig = "";
  acc = 0;
  snap = true;
  aimCamera(0);
}

function clearDyn(): void {
  for (const bucket of [actorViews, buildingViews, padViews]) {
    for (const obj of bucket.values()) drop(obj);
    bucket.clear();
  }
  for (const obj of shotViews.values()) obj.removeFromParent();
  for (const obj of coinViews.values()) obj.removeFromParent();
  shotViews.clear();
  coinViews.clear();
  for (const obj of floatViews.values()) drop(obj);
  floatViews.clear();
  clearPreviews();
}

function drop(obj: THREE.Object3D): void {
  obj.traverse((node) => {
    const sprite = node as THREE.Sprite;
    if (sprite.isSprite && !sharedMats.has(sprite.material)) sprite.material.dispose();
  });
  obj.removeFromParent();
}

function clearPreviews(): void {
  for (const child of [...previews.children]) drop(child);
  previewSig = "";
}

function setCameraMode(full: boolean): void {
  camFull = full;
  const btn = document.getElementById("camBtn");
  if (btn) {
    btn.classList.toggle("on", camFull);
    btn.setAttribute("aria-pressed", String(camFull));
    btn.dataset.camMode = camFull ? "full" : "follow";
    btn.textContent = camFull ? `👑 ${copy.camFollow}` : `🗺 ${copy.camFull}`;
  }
}

function startPlay(force = false): void {
  if (!activeChallenge && !force && !levelUnlocked(selected, save)) return;
  loadLevel(selected, activeChallenge);
  playing = true;
  setCameraMode(false);
  setHelp(false);
  setPause(false);
  audio.unlock();
  document.body.dataset.mode = "play";
  snap = true;
  aimCamera(0);
}

function startChallenge(kind: "daily" | "weekly"): void {
  activeChallenge = buildSeededChallenge(kind);
  selected = activeChallenge.levelId;
  startPlay(true);
}

function startEndless(): void {
  if (!save.unlockAll && !save.cleared.includes(10)) return;
  activeChallenge = null;
  save.endless = true;
  writeSave(save);
  selected = 10;
  startPlay(true);
}

function ensurePlay(): void {
  if (!playing) startPlay(true);
}

function loop(now: number): void {
  if (lost) return;
  const dt = Math.min(0.05, time === 0 ? 1 / 60 : (now - time) / 1000 || 1 / 60);
  time = now;
  if (playing && !helpOpen && !pauseOpen) {
    input.choiceMode = match.state.actions.length > 1;
    const raw = input.snapshot();
    const worldMove = projectScreenMove(raw.moveX, raw.moveZ);
    const controls: Controls = { ...raw, moveX: worldMove.moveX, moveZ: worldMove.moveZ };
    stepMatch(dt, controls);
    input.endFrame();
    for (const event of match.consumeEvents()) audio.play(event.t);
    commitIfNeeded();
  } else {
    input.dropLatches();
  }
  audio.setNight(match.state.phase === "night" || match.state.phase === "dusk" || match.state.phase === "lose");
  audio.update(dt);
  syncMode();
  syncWorld(dt);
  if (playing) syncHud();
  aimCamera(dt);
  applyLight();
  renderer.render(scene, camera);
  frames += 1;
  if (frames === 12) window.__ready = true;
}

function stepMatch(frameDt: number, controls: Controls): void {
  acc += Math.min(frameDt, 0.08);
  const step = 1 / 60;
  let edge = true;
  let guard = 0;
  while (acc >= step && guard < 4) {
    const use = edge ? controls : held(controls);
    match.step(step, use);
    edge = false;
    acc -= step;
    guard += 1;
  }
  if (acc > step * 2) acc = 0;
}

function held(controls: Controls): Controls {
  return {
    ...controls,
    skill: false,
    rally: false,
    group: 0,
    choicePick: -1,
    swapMelee: false,
    swapRanged: false,
    bank: false,
    confirmBuild: false,
    undoBuild: false,
  };
}

function commitIfNeeded(): void {
  const result = match.state.result;
  if (!result || committed) return;
  committed = true;
  if (activeChallenge) {
    const bucket = activeChallenge.kind === "daily" ? save.dailyBest : save.weeklyBest;
    const prev = bucket[activeChallenge.key] ?? { wave: 0, stars: 0 };
    bucket[activeChallenge.key] = {
      wave: Math.max(prev.wave, result.nights),
      stars: Math.max(prev.stars, result.win ? result.stars : 0),
    };
  } else {
    if (result.win) {
      if (!save.cleared.includes(match.level.id)) save.cleared.push(match.level.id);
      const key = String(match.level.id);
      save.stars[key] = Math.max(save.stars[key] || 0, result.stars);
      save.scores[key] = Math.max(save.scores[key] || 0, result.score);
    }
    if (result.commandPost) save.commandPost = true;
  }
  lastCrownsEarned = computeCrownReward({
    win: result.win,
    nights: result.nights,
    stars: result.stars,
    bossKills: result.bossKills,
    challenge: Boolean(activeChallenge),
    endless: match.state.endless,
  });
  save.crowns += lastCrownsEarned;
  save.crownsEarned += lastCrownsEarned;
  sanitizeLoadout(save);
  void writeSave(save);
}

function syncMode(): void {
  const mode = !playing ? "menu" : match.state.result ? "result" : "play";
  if (document.body.dataset.mode !== mode) document.body.dataset.mode = mode;
  ui.menu.hidden = mode !== "menu";
  ui.result.hidden = mode !== "result";
}

function syncWorld(dt: number): void {
  const mobile = isMobile();
  syncActors(mobile, dt);
  syncBuildings();
  syncPads();
  syncShots();
  syncCoins();
  syncFloats();
  syncPreviews();
  syncRings();
}

function applyMeshTint(root: THREE.Object3D, mat: THREE.Material | null): void {
  const mode = mat === hitFlashMat ? 1 : mat === frostTintMat ? 2 : 0;
  if (root.userData.tintMode === mode) return;
  root.userData.tintMode = mode;
  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (mesh.name === "bar" || mesh.name === "barbg" || mesh.name === "disc" || mesh.name === "hp") return;
    if (mode !== 0) {
      if (!mesh.userData.origMat) mesh.userData.origMat = mesh.material;
      mesh.material = mat!;
    } else if (mesh.userData.origMat) {
      mesh.material = mesh.userData.origMat;
    }
  });
}

function syncActors(mobile: boolean, dt: number): void {
  const seen = new Set<number>();
  const list: Actor[] = [match.state.king, ...match.state.actors];
  for (const actor of list) {
    seen.add(actor.id);
    const sig = actor.kind + ":" + (actor.unit ?? "") + ":" + (actor.kind === "king" ? match.state.weapon : "");
    let view = actorViews.get(actor.id);
    if (!view || view.userData.sig !== sig) {
      if (view) drop(view);
      view = makeActor(actor, mobile);
      view.userData.sig = sig;
      actorViews.set(actor.id, view);
      dyn.add(view);
    }
    const ground = terrain.height(actor.x, actor.z);
    const lift = actor.flying ? 1.42 + Math.sin(time * 0.006 + actor.wobble * 6) * 0.16 : 0;
    const bob = actor.moving && !reduce ? Math.abs(Math.sin(time * 0.01 + actor.id)) * 0.05 : 0;
    view.position.set(actor.x, ground + lift + bob, actor.z);
    const facing = Math.atan2(actor.fx, -actor.fz);
    view.rotation.set(actor.charge > 0 ? 0.35 : 0, facing, !actor.alive && actor.kind === "king" ? 1.15 : 0);
    const squash = actor.flash > 0 ? 0.84 : 1;
    const stretch = actor.swing > 0 ? 1.06 : 1;
    const breath = actor.kind === "king" && actor.alive && !reduce ? 1 + Math.sin(time * 0.002) * 0.012 : 1;
    view.scale.set(1 + (1 - squash) * 0.35, squash * stretch * breath, 1);
    const leg = actor.moving ? Math.sin(time * 0.012 + actor.id) * 0.45 : 0;
    view.traverse((node) => {
      if (node.name === "leg") node.rotation.x = leg;
      if (node.name === "wing") node.rotation.z = Math.sin(time * 0.014 + actor.id) * 0.7;
    });
    const ratio = actor.max > 0 ? Math.max(0, Math.min(1, actor.hp / actor.max)) : 0;
    const showBar = match.state.phase === "night" || match.state.phase === "dusk" || ratio < 0.995 || actor.elite;
    const fg = view.getObjectByName("bar") as THREE.Mesh | null;
    const bg = view.getObjectByName("barbg") as THREE.Mesh | null;
    const head = headY(actor.kind);
    if (fg && bg) {
      fg.visible = showBar && actor.alive;
      bg.visible = showBar && actor.alive;
      const width = 0.72 * ratio;
      fg.scale.set(Math.max(0.02, width), 0.07, 0.07);
      fg.position.set((width - 0.72) / 2, head, 0);
      bg.position.set(0, head, 0);
    }
    applyMeshTint(view, actor.flash > 0 ? hitFlashMat : actor.slow > 0 ? frostTintMat : null);
    const disc = view.getObjectByName("disc") as THREE.Mesh | null;
    if (disc) disc.scale.setScalar(Math.max(0.42, actor.r * 1.7));
    if (!actor.alive) view.visible = actor.kind === "king";
    else view.visible = true;
  }
  for (const [id, view] of actorViews) {
    if (!seen.has(id)) {
      drop(view);
      actorViews.delete(id);
    }
  }
  void dt;
}

function makeActor(actor: Actor, mobile: boolean): THREE.Group {
  const group = actor.kind === "king"
    ? makeKing(match.state.weapon)
    : actor.side === "ally" && actor.unit
      ? makeUnit(actor.unit)
      : makeFoe(actor.kind as EnemyId);
  if (mobile && actor.kind !== "king") {
    group.traverse((node) => {
      const mesh = node as THREE.Mesh;
      if (mesh.isMesh) mesh.castShadow = false;
    });
  }
  if (actor.kind !== "king") {
    const disc = new THREE.Mesh(discGeo, basic(actor.side === "ally" ? "#d7ebe3" : "#e24b3a", 0.92));
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.07;
    disc.name = "disc";
    group.add(disc);
  }
  const bg = new THREE.Mesh(barGeo, basic("#1b140f"));
  bg.name = "barbg";
  bg.scale.set(0.72, 0.07, 0.07);
  const fg = new THREE.Mesh(barGeo, basic(actor.side === "enemy" ? "#e23b32" : "#7dce8a"));
  fg.name = "bar";
  group.add(bg, fg);
  return group;
}

function headY(kind: string): number {
  if (kind === "boss") return 2.85;
  if (kind === "golem" || kind === "troll") return 1.95;
  if (kind === "king" || kind === "knight") return 1.72;
  if (kind === "bat") return 0.72;
  if (kind === "siege") return 1.15;
  return 1.38;
}

function syncBuildings(): void {
  const seen = new Set<string>();
  for (const building of match.state.buildings) {
    seen.add(building.padId);
    const sig = [building.kind, building.tier, building.branch, building.unit, building.len, building.gate ? 1 : 0, match.state.wheat ? 1 : 0].join(":");
    let view = buildingViews.get(building.padId);
    if (!view || view.userData.sig !== sig) {
      if (view) drop(view);
      view = makeStructure(building.kind, building.tier, building.branch, building.unit, match.state.wheat, building.len, building.gate);
      view.userData.sig = sig;
      buildingViews.set(building.padId, view);
      dyn.add(view);
    }
    const y = terrain.height(building.x, building.z);
    view.position.set(building.x, y, building.z);
    view.rotation.y = building.rot;
    const pop = building.alive ? 0.78 + 0.22 * building.pop : 1;
    view.scale.setScalar(pop);
    const intact = view.getObjectByName("intact");
    if (intact) applyMeshTint(intact, building.flash > 0 ? hitFlashMat : null);
    const ruin = view.getObjectByName("ruin");
    if (intact) intact.visible = building.alive;
    if (ruin) ruin.visible = !building.alive;
    const blade = view.getObjectByName("blade");
    if (blade && !reduce) blade.rotation.z = time * 0.0016;
    const ratio = building.max > 0 ? Math.max(0, building.hp / building.max) : 0;
    let bar = view.getObjectByName("hp") as THREE.Mesh | null;
    if (ratio < 0.98 && building.alive) {
      if (!bar) {
        bar = new THREE.Mesh(barGeo, basic(building.kind === "castle" ? "#7dce8a" : "#e2b13a"));
        bar.name = "hp";
        view.add(bar);
      }
      bar.visible = true;
      bar.scale.set(Math.max(0.05, 1.1 * ratio), 0.08, 0.08);
      bar.position.set((ratio - 1) * 0.55, building.kind === "tower" ? 2.6 : 1.7, 0);
    } else if (bar) bar.visible = false;
  }
  for (const [id, view] of buildingViews) {
    if (!seen.has(id)) {
      drop(view);
      buildingViews.delete(id);
    }
  }
}

function syncPads(): void {
  const active = match.state.phase !== "win" && match.state.phase !== "lose";
  for (const pad of match.level.pads) {
    const built = match.state.buildings.some((building) => building.padId === pad.id);
    const open = padOpen(pad);
    let view = padViews.get(pad.id);
    if (!view) {
      view = makePad(pad.kind);
      padViews.set(pad.id, view);
      dyn.add(view);
    }
    view.visible = open && !built;
    if (!view.visible) continue;
    view.position.set(pad.x, terrain.height(pad.x, pad.z), pad.z);
    const actions = active ? match.actionsFor(pad.id) : [];
    const cost = actions.length ? Math.min(...actions.map((action) => action.cost)) : 0;
    const affordable = cost > 0 && match.state.gold >= cost;
    const focus = match.state.focusPad === pad.id;
    const pulse = (focus || affordable) && !reduce ? 1 + Math.sin(time * (focus ? 0.006 : 0.0042)) * (focus ? 0.08 : 0.055) : 1;
    view.scale.setScalar((focus ? 1.2 : affordable ? 1.07 : 1) * pulse);
    const label = cost > 0 ? `${cost}` : "";
    ensurePrice(view, label, affordable);
  }
}

function padOpen(pad: PadDef): boolean {
  if (pad.kind === "tower" && save.mutators.includes("noTowers")) return false;
  if ((pad.kind === "mill" || pad.kind === "field") && !match.opts.millOpen) return false;
  if (pad.hero && !hasUnit("golem", save)) return false;
  return true;
}

function ensurePrice(parent: THREE.Object3D, text: string, affordable: boolean): void {
  const key = text ? (affordable ? "1|" : "0|") + text : "";
  const prev = parent.getObjectByName("price") as THREE.Sprite | undefined;
  if (prev?.userData.key === key) return;
  if (prev) drop(prev);
  if (!text) return;
  const sprite = makePriceBadge(text, affordable);
  sprite.name = "price";
  sprite.userData.key = key;
  sprite.position.set(0, 1.38, 0);
  parent.add(sprite);
}

function syncShots(): void {
  const seen = new Set<number>();
  for (const shot of match.state.shots) {
    if (shot.gone) continue;
    seen.add(shot.id);
    let mesh = shotViews.get(shot.id);
    if (!mesh || mesh.userData.kind !== shot.kind) {
      if (mesh) mesh.removeFromParent();
      mesh = makeShot(shot.kind);
      mesh.userData.kind = shot.kind;
      shotViews.set(shot.id, mesh);
      dyn.add(mesh);
    }
    const sy = shot.y + terrain.height(shot.x, shot.z);
    const sty = shot.ty + terrain.height(shot.tx, shot.tz);
    mesh.position.set(shot.x, sy, shot.z);
    if (Math.hypot(shot.tx - shot.x, sty - sy, shot.tz - shot.z) > 0.05) mesh.lookAt(shot.tx, sty, shot.tz);
  }
  for (const [id, mesh] of shotViews) {
    if (!seen.has(id)) {
      mesh.removeFromParent();
      shotViews.delete(id);
    }
  }
}

function syncCoins(): void {
  const seen = new Set<number>();
  for (const coin of match.state.coins) {
    seen.add(coin.id);
    let mesh = coinViews.get(coin.id);
    if (!mesh) {
      mesh = makeCoin();
      coinViews.set(coin.id, mesh);
      dyn.add(mesh);
    }
    mesh.position.set(coin.x, terrain.height(coin.x, coin.z) + coin.y, coin.z);
    mesh.rotation.y = time * 0.002 + coin.id;
  }
  for (const [id, mesh] of coinViews) {
    if (!seen.has(id)) {
      mesh.removeFromParent();
      coinViews.delete(id);
    }
  }
}

function syncFloats(): void {
  const seen = new Set<number>();
  for (const item of match.state.floats) {
    seen.add(item.id);
    let sprite = floatViews.get(item.id);
    if (!sprite) {
      sprite = makeLabel(item.text, item.color || "#f4efe4");
      floatViews.set(item.id, sprite);
      dyn.add(sprite);
    }
    sprite.position.set(item.x, terrain.height(item.x, item.z) + item.y + 0.4, item.z);
    sprite.scale.set(1.15, 0.42, 1);
  }
  for (const [id, sprite] of floatViews) {
    if (!seen.has(id)) {
      drop(sprite);
      floatViews.delete(id);
    }
  }
}

function syncPreviews(): void {
  const show = match.state.phase === "dawn";
  const sig = show ? JSON.stringify(match.state.previews) : "";
  if (sig === previewSig) return;
  clearPreviews();
  previewSig = sig;
  if (!show) return;
  for (const preview of match.state.previews) {
    preview.stacks.forEach((stack, row) => {
      const n = Math.min(stack.count, 5);
      for (let i = 0; i < n; i++) {
        const sprite = new THREE.Sprite(iconMaterial(stack.type));
        sprite.scale.set(0.58, 0.58, 1);
        const py = terrain.height(preview.x, preview.z);
        sprite.position.set(preview.x + (i - (n - 1) / 2) * 0.46, py + 2.05, preview.z + row * 0.62);
        previews.add(sprite);
      }
      if (stack.count > 1) {
        const label = makeLabel(String(stack.count), "#1c140f");
        label.position.set(preview.x, terrain.height(preview.x, preview.z) + 2.55, preview.z + row * 0.62);
        label.scale.set(0.8, 0.3, 1);
        previews.add(label);
      }
    });
  }
}

function iconMaterial(type: EnemyId): THREE.SpriteMaterial {
  const cached = iconMats.get(type);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = "#16120e";
    ctx.beginPath();
    ctx.arc(64, 64, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f4efe4";
    ctx.lineWidth = 6;
    ctx.stroke();
    drawGlyph(ctx, type);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  sharedMats.add(material);
  iconMats.set(type, material);
  return material;
}

function drawGlyph(ctx: CanvasRenderingContext2D, type: EnemyId): void {
  ctx.save();
  ctx.translate(64, 64);
  ctx.fillStyle = "#f4efe4";
  ctx.strokeStyle = "#f4efe4";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  if (type === "barrel") ctx.fillRect(-22, -28, 44, 56);
  else if (type === "thrower") {
    ctx.beginPath();
    ctx.moveTo(-18, 26);
    ctx.lineTo(24, -30);
    ctx.stroke();
  } else if (type === "bat") {
    ctx.beginPath();
    ctx.moveTo(-42, 2);
    ctx.lineTo(-8, -10);
    ctx.lineTo(0, 12);
    ctx.lineTo(8, -10);
    ctx.lineTo(42, 2);
    ctx.lineTo(0, 18);
    ctx.fill();
  } else if (type === "ram") {
    ctx.fillRect(-36, -16, 62, 28);
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.lineTo(44, -2);
    ctx.lineTo(26, 14);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-18, 22, 10, 0, Math.PI * 2);
    ctx.arc(16, 22, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "caster") {
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(22, 24);
    ctx.lineTo(-22, 24);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(22, -16, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "siege") {
    ctx.fillRect(-34, -14, 68, 26);
    ctx.beginPath();
    ctx.arc(-16, 20, 10, 0, Math.PI * 2);
    ctx.arc(18, 20, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "troll") {
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "slime" || type === "slimelet") {
    ctx.beginPath();
    ctx.ellipse(0, 4, type === "slime" ? 28 : 18, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "necro") {
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(20, 22);
    ctx.lineTo(-20, 22);
    ctx.fill();
  } else {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-20, -20, 40, 40);
  }
  ctx.restore();
}

function syncRings(): void {
  const king = match.state.king;
  kingRing.visible = king.alive;
  kingRing.position.set(king.x, terrain.height(king.x, king.z) + 0.08, king.z);
  const pulse = reduce ? 1 : 1 + Math.sin(time * 0.003) * 0.05;
  kingRing.scale.setScalar(pulse);
  const hold = match.state.hold;
  holdRing.visible = Boolean(hold);
  if (hold) {
    holdRing.position.set(hold.x, terrain.height(hold.x, hold.z) + 0.09, hold.z);
    holdRing.scale.setScalar(0.45 + hold.p * 1.7);
  }
  const focusId = match.state.focusPad;
  const pad = match.level.pads.find((item) => item.id === focusId);
  focusRing.visible = Boolean(pad) && match.state.actions.length > 0;
  if (pad) {
    focusRing.position.set(pad.x, terrain.height(pad.x, pad.z) + 0.08, pad.z);
    focusRing.scale.setScalar(pad.kind === "wall" ? 1.8 : 1.25);
  }
}

function projectScreenMove(sx: number, sy: number): { moveX: number; moveZ: number } {
  if (Math.abs(sx) < 1e-4 && Math.abs(sy) < 1e-4) return { moveX: 0, moveZ: 0 };
  let fx = lookX - camera.position.x;
  let fz = lookZ - camera.position.z;
  const flen = Math.hypot(fx, fz) || 1;
  fx /= flen;
  fz /= flen;
  // right = normalize(cross(forward, (0, 1, 0))) = (-fz, 0, fx)
  const rx = -fz;
  const rz = fx;
  return {
    moveX: rx * sx + fx * sy,
    moveZ: rz * sx + fz * sy,
  };
}

function aimCamera(dt: number): void {
  const w = app!.clientWidth || 1;
  const h = app!.clientHeight || 1;
  const portrait = w < h;
  const menu = !playing;
  const full = !menu && camFull;
  const king = match.state.king;
  const tx = menu ? match.level.castle.x + 1.2 : full ? 0 : king.x;
  const tz = menu ? match.level.castle.z : full ? 0 : king.z;
  const ty = Math.max(-0.4, terrain.height(tx, tz)) + 0.35;
  if (snap) {
    lookX = tx;
    lookY = ty;
    lookZ = tz;
    snap = false;
  } else {
    const k = 1 - Math.exp(-Math.max(dt, 0.001) * (menu ? 2.2 : full ? 5.5 : 4.2));
    lookX += (tx - lookX) * k;
    lookY += (ty - lookY) * k;
    lookZ += (tz - lookZ) * k;
  }
  const elev = ((full ? 62 : portrait ? 58 : 50) * Math.PI) / 180;
  const yaw = 0.74;
  const dist = full ? 54 : 46;
  const sway = menu && !reduce ? Math.sin(time * 0.0003) * 0.7 : 0;
  const shake = full ? match.state.shake * 0.35 : match.state.shake;
  const jx = Math.sin(time * 0.05) * shake * 0.6;
  const jz = Math.cos(time * 0.043) * shake * 0.6;
  camera.position.set(
    lookX + Math.cos(yaw) * Math.cos(elev) * dist + sway + jx,
    lookY + Math.sin(elev) * dist,
    lookZ + Math.sin(yaw) * Math.cos(elev) * dist + jz,
  );
  camera.lookAt(lookX, lookY, lookZ);
  const aspect = w / Math.max(1, h);
  let halfW = menu
    ? portrait
      ? 14.2
      : 19.5
    : full
      ? portrait
        ? 21.8
        : 24.5
      : portrait
        ? 14.6
        : isMobile()
          ? 16.8
          : 17.8;
  if (full && halfW / aspect < 16.5) halfW = 16.5 * aspect;
  camera.left = -halfW;
  camera.right = halfW;
  camera.top = halfW / aspect;
  camera.bottom = -camera.top;
  if (menu && portrait) camera.setViewOffset(w, h, 0, h * 0.22, w, h);
  else if (menu && w < 980) camera.setViewOffset(w, h, -w * 0.14, 0, w, h);
  else camera.clearViewOffset();
}

function applyLight(): void {
  const look = BIOMES[match.level.biome];
  const t = match.state.light;
  mixHex(skyColor, look.sky, look.nightSky, t);
  scene.background = skyColor;
  mixHex(fogColor, look.fog, look.nightFog, t);
  const fog = scene.fog as THREE.Fog;
  fog.color.copy(fogColor);
  mixHex(hemi.color, look.hemiSky, look.nightHemiSky, t);
  mixHex(hemi.groundColor, look.hemiGround, look.nightHemiGround, t);
  // Keep night hemisphere rich & readable indigo moonlight (never pitch black!)
  hemi.intensity = 0.9 + (0.95 - 0.9) * t;
  mixHex(sun.color, look.sun, look.moon, t);
  sun.intensity = 2.45 + (1.08 - 2.45) * t;
  renderer.toneMappingExposure = 1.06 + (0.96 - 1.06) * t;
  sun.position.set(lookX - 20, lookY + 26, lookZ + 12);
  sun.target.position.set(lookX, lookY, lookZ);
  setNightGlow(t);

  // Shift river color smoothly from bright sky-blue (day) to royal cobalt-indigo (night)
  if (scenery) {
    const water = scenery.getObjectByName("water") as THREE.Mesh | undefined;
    if (water && water.material instanceof THREE.MeshStandardMaterial) {
      mixHex(water.material.color, water.userData.waterDay || look.waterDay, water.userData.waterNight || look.waterNight, t);
      water.material.emissiveIntensity = 0.04 + 0.28 * t;
      if (!reduce) water.position.y = Math.sin(time * 0.0018) * 0.014;
    }
  }

  // Warm amber torch/lantern pool on castle, king, towers, and houses at dusk/night
  const spots: { x: number; z: number; power: number; lift: number }[] = [];
  for (const building of match.state.buildings) {
    if (!building.alive) continue;
    if (building.kind === "castle") spots.push({ x: building.x, z: building.z, power: 9.5, lift: 2.8 });
  }
  if (match.state.king.alive) {
    spots.push({ x: match.state.king.x, z: match.state.king.z, power: 4.5, lift: 1.9 });
  }
  for (const building of match.state.buildings) {
    if (!building.alive || spots.length >= torches.length) continue;
    if (building.kind === "tower" || building.kind === "house") {
      spots.push({ x: building.x, z: building.z, power: building.kind === "tower" ? 7.5 : 5.5, lift: building.kind === "tower" ? 3.0 : 1.8 });
    }
  }
  torches.forEach((torch, index) => {
    const spot = spots[index];
    torch.intensity = spot ? spot.power * t : 0;
    torch.visible = torch.intensity > 0.02;
    if (!spot) return;
    torch.position.set(spot.x, terrain.height(spot.x, spot.z) + spot.lift, spot.z);
  });
}

function mixHex(out: THREE.Color, a: string, b: string, t: number): void {
  out.set(a);
  mixB.set(b);
  out.lerp(mixB, t);
}

function syncHud(): void {
  const state = match.state;
  ui.gold.textContent = `🪙 ${state.gold}`;
  const chalTag = activeChallenge
    ? activeChallenge.kind === "daily"
      ? text("日挑·", "Daily·")
      : text("周挑·", "Weekly·")
    : state.endless
      ? text("长夜·", "Endless·")
      : "";
  const waveBase = state.endless
    ? `${chalTag}${text("波次", "Wave")} ${state.night}`
    : `${chalTag}${text("波次", "Wave")} ${state.night}/${state.nightTotal}`;
  ui.night.textContent = state.phase === "dawn" && state.nextWaveIn > 0.2
    ? `${waveBase} · ${Math.ceil(state.nextWaveIn)}s`
    : waveBase;
  const castle = state.buildings.find((b) => b.kind === "castle");
  const hpPct = castle && castle.max > 0 ? Math.max(0, Math.round((castle.hp / castle.max) * 100)) : 0;
  ui.hp.textContent = `🏰 ${hpPct}%`;
  ui.down.hidden = state.king.alive || state.kingDown <= 0;
  ui.down.textContent = copy.down(state.kingDown);
  if (state.boss) {
    ui.boss.hidden = false;
    ui.bossName.textContent = copy.bossPhase(state.boss.name, state.boss.phase);
    ui.bossFill.style.width = `${Math.round((state.boss.hp / state.boss.max) * 100)}%`;
  } else ui.boss.hidden = true;
  const showOnboard = playing && !save.onboarded && match.level.id === 1 && state.night === 1 && state.phase === "night" && state.buildings.length <= 1;
  ui.onboard.hidden = !showOnboard;
  if (playing && !save.onboarded && state.buildings.length > 1 && state.night >= 2) {
    save.onboarded = true;
    void writeSave(save);
  }
  ui.nightNow.hidden = !(playing && state.phase === "dawn" && state.nextWaveIn > 0.3);
  syncChoices();
  syncResult();
}

function syncChoices(): void {
  // Multi-option pads keep the tap menu. A single option waits on the confirm button.
  const actions = match.state.actions.length > 1 ? match.state.actions : [];
  const single = match.state.actions.length === 1 ? match.state.actions[0] : null;
  const offer = match.state.undoOffer;
  const sig = actions.map((action) => action.key + ":" + action.cost).join("|")
    + "#" + (single ? single.mode + ":" + single.key + ":" + single.cost : "")
    + "#" + (offer ? offer.cost : "");
  const confirmBtn = document.getElementById("confirmBtn") as HTMLButtonElement | null;
  const undoBtn = document.getElementById("undoBtn") as HTMLButtonElement | null;
  if (sig !== choiceSig) {
    choiceSig = sig;
    ui.choices.replaceChildren();
    if (actions.length) {
      const head = document.createElement("div");
      head.className = "choice-head";
      head.textContent = text("选择要建造的内容", "Choose what to build");
      ui.choices.appendChild(head);
    }
    actions.forEach((action, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.choice = String(index);
      const info = copy.action(action);
      const top = document.createElement("span");
      top.className = "choice-top";
      const num = document.createElement("i");
      num.textContent = String(index + 1);
      const name = document.createElement("b");
      name.textContent = info.label;
      const cost = document.createElement("em");
      cost.textContent = action.cost + " " + copy.gold;
      top.append(num, name, cost);
      const detail = document.createElement("small");
      detail.textContent = info.detail;
      btn.title = info.detail;
      btn.append(top, detail);
      ui.choices.appendChild(btn);
    });
    if (confirmBtn) {
      if (!single) confirmBtn.hidden = true;
      else {
        const verb = single.mode === "upgrade" ? text("升级", "Upgrade") : text("建造", "Build");
        const info = copy.action(single);
        confirmBtn.hidden = false;
        confirmBtn.textContent = `${verb} ${info.label} (${single.cost}🪙)`;
      }
    }
    if (undoBtn) {
      if (!offer) undoBtn.hidden = true;
      else {
        undoBtn.hidden = false;
        undoBtn.textContent = `${text("撤销", "Undo")} (+${offer.cost}🪙)`;
      }
    }
  }
  const nodes = ui.choices.querySelectorAll(".choice");
  nodes.forEach((btn, index) => {
    const action = actions[index];
    const afford = Boolean(action) && match.state.gold >= action.cost;
    btn.classList.toggle("poor", !afford);
    btn.setAttribute("aria-disabled", afford ? "false" : "true");
  });
  if (confirmBtn && single) confirmBtn.classList.toggle("poor", match.state.gold < single.cost);
}

function syncResult(): void {
  const result = match.state.result;
  if (!result) {
    resultSig = "";
    return;
  }
  const sig = `${result.win}:${result.score}:${result.stars}`;
  if (sig === resultSig) return;
  resultSig = sig;
  ui.resultTitle.textContent = result.win ? copy.resultWin : copy.resultLose;
  const lines = [
    copy.stars(result.stars),
    copy.resultNights(result.nights),
    copy.resultCastle(Math.round(result.castleRatio * 100)),
    result.econLost ? copy.resultEconBad : copy.resultEconOk,
    copy.resultScore(result.score),
    copy.crownsReward(lastCrownsEarned),
  ];
  if (activeChallenge) {
    const label = activeChallenge.kind === "daily" ? copy.dailyTitle : copy.weeklyTitle;
    const best = (activeChallenge.kind === "daily" ? save.dailyBest : save.weeklyBest)[activeChallenge.key];
    lines.unshift(`${label} (${activeChallenge.key})${best ? ` · ${copy.challengeBest(best.wave, best.stars)}` : ""}`);
  }
  ui.resultBody.textContent = lines.join("\n");
  ui.next.hidden = Boolean(activeChallenge) || !(result.win && match.level.id < 10);
}

function text(zh: string, en: string): string {
  return copy.lang === "zh" ? zh : en;
}

function renderChallengeCard(challenge: SeededChallenge): string {
  const level = getLevel(challenge.levelId);
  const title = challenge.kind === "daily" ? copy.dailyTitle : copy.weeklyTitle;
  const best = (challenge.kind === "daily" ? save.dailyBest : save.weeklyBest)[challenge.key];
  const bestText = best ? copy.challengeBest(best.wave, best.stars) : copy.challengeNone;
  const tags = [
    copy.weaponName(challenge.weapon),
    ...challenge.mutators.map((id) => copy.mutatorName(id)),
  ].join(" · ");
  return `<div class="challenge-card ${challenge.kind}">
    <div class="challenge-head">
      <b>${escapeText(title)}</b>
      <small>${escapeText(challenge.key)}</small>
    </div>
    <div class="challenge-map">${challenge.levelId}. ${escapeText(copy.levelName(level.id, level.name))}</div>
    <div class="challenge-tags">${escapeText(tags)}</div>
    <div class="challenge-best">${escapeText(bestText)}</div>
    <button type="button" class="primary" data-challenge="${challenge.kind}">${escapeText(copy.challengePlay)}</button>
  </div>`;
}

function paintMenu(): void {
  const sheet = ui.menu.querySelector(".sheet");
  const scroll = sheet?.scrollTop ?? 0;
  const daily = buildSeededChallenge("daily");
  const weekly = buildSeededChallenge("weekly");
  const levels = LEVELS.map((level) => {
    const open = levelUnlocked(level.id, save);
    const stars = save.stars[String(level.id)] || 0;
    const sub = copy.levelSubtitle(level.id);
    return `<button type="button" class="level${open ? "" : " locked"}${level.id === selected ? " on" : ""}" data-level="${level.id}" ${open ? "" : "disabled"}>
      <span class="idx">${level.id}</span>
      <span class="name">${escapeText(copy.levelName(level.id, level.name))}</span>
      <span class="sub">${escapeText(sub)}</span>
      <span class="meta">${open ? `${copy.nights(level.nights)} ${copy.stars(stars)}` : copy.locked}</span>
      <span class="blurb">${open ? escapeText(copy.levelBlurb(level.id, level.blurb)) : ""}</span>
    </button>`;
  }).join("");
  const weapons = WEAPONS.map((row) => {
    const open = weaponUnlocked(row.id, save);
    const on = save.weapon === row.id;
    return `<button type="button" data-weapon="${row.id}" class="${on ? "on" : ""}" ${open ? "" : "disabled"} title="${escapeText(open ? copy.weaponDetail(row.id) : copy.weaponLock(row.id))}">${escapeText(copy.weaponName(row.id))}</button>`;
  }).join("");
  const slots = perkSlots(save);
  const perks = PERK_ORDER.map((id) => {
    const open = perkUnlocked(id, save);
    const on = save.perks.includes(id);
    return `<button type="button" class="perk${on ? " on" : ""}" data-perk="${id}" ${open ? "" : "disabled"} title="${escapeText(open ? copy.perkDetail(id) : copy.locked)}">${escapeText(copy.perkName(id))}</button>`;
  }).join("");
  const mutOpen = mutatorsUnlocked(save);
  const mutators = mutOpen
    ? MUTATORS.map((id) => {
        const on = save.mutators.includes(id);
        return `<button type="button" data-mut="${id}" class="${on ? "on" : ""}" title="${escapeText(copy.mutatorDetail(id))}">${escapeText(copy.mutatorName(id))}</button>`;
      }).join("")
    : `<p class="locknote">${escapeText(copy.mutatorLock)}</p>`;
  const endlessCard = `<div class="endless-card">
    <div class="endless-info">
      <b>🌙 ${escapeText(copy.endlessTitle)}</b>
      <small>${escapeText(mutOpen ? copy.endlessHelp : copy.endlessLock)}</small>
    </div>
    <button type="button" class="${mutOpen ? "gold" : ""}" data-act="endless" ${mutOpen ? "" : "disabled"}>${escapeText(copy.endlessPlay)}</button>
  </div>`;
  const loadoutSummary = text(
    `配装：${copy.weaponName(save.weapon)} · 祝福 ${save.perks.length}/${slots} · 变体 ${save.mutators.length}`,
    `Loadout: ${copy.weaponName(save.weapon)} · Blessings ${save.perks.length}/${slots} · Mutators ${save.mutators.length}`
  );
  ui.menu.innerHTML = `
    <div class="head">
      <p class="kicker">${escapeText(copy.kicker)}</p>
      <h1>${escapeText(copy.title)}</h1>
      <p class="tag">${escapeText(copy.tagline)}</p>
      <div class="unlock-box">
        <label class="unlock"><input id="unlockAll" type="checkbox" ${save.unlockAll ? "checked" : ""}/> ${escapeText(copy.unlock)}</label>
        <p class="hint">${escapeText(copy.unlockHelp)}</p>
      </div>
      <p class="progress">${escapeText(copy.progress(save.cleared.length))} · ★ ${totalStars(save)} · 👑 ${save.crowns}</p>
    </div>
    <div class="sheet">
      <div class="talent-banner">
        <div class="talent-banner-info">
          <b>👑 ${escapeText(copy.talentsTitle)}</b>
          <small>${escapeText(text("可用王冠徽记：" + save.crowns + "（永久强化全关卡）", "Royal Crowns: " + save.crowns + " (permanent upgrades)"))}</small>
        </div>
        <button type="button" class="gold" data-act="talents">${escapeText(copy.talentsBtn)}</button>
      </div>
      <div class="challenge-grid">
        ${renderChallengeCard(daily)}
        ${renderChallengeCard(weekly)}
      </div>
      ${endlessCard}
      <div class="loadout-bar">
        <span>${escapeText(loadoutSummary)}</span>
        <button type="button" data-act="jumpLoadout">${escapeText(copy.loadoutJump)}</button>
      </div>
      <div class="section">${escapeText(copy.choose)}</div>
      <div class="levels">${levels}</div>
      <div class="section" id="loadoutSection">${escapeText(copy.weapon)}</div>
      <div class="chips">${weapons}</div>
      <div class="section">${escapeText(copy.perks)} · ${escapeText(copy.perkSlots(slots))}</div>
      <div class="chips">${perks}</div>
      <div class="section">${escapeText(copy.mutators)}</div>
      <div class="chips">${mutators}</div>
    </div>
    <div class="launch">
      <div class="row">
        <button type="button" data-act="talents">👑 ${escapeText(copy.talentsBtn)}</button>
        <button type="button" data-act="help">${escapeText(copy.help)}</button>
        <button type="button" class="primary" data-act="start">${escapeText(copy.start)}</button>
      </div>
    </div>`;
  const next = ui.menu.querySelector(".sheet");
  if (next) next.scrollTop = scroll;
}

function escapeText(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

function mountUi(): {
  menu: HTMLElement;
  result: HTMLElement;
  pause: HTMLElement;
  talents: HTMLElement;
  gold: HTMLElement;
  night: HTMLElement;
  hp: HTMLElement;
  down: HTMLElement;
  boss: HTMLElement;
  bossName: HTMLElement;
  bossFill: HTMLElement;
  choices: HTMLElement;
  onboard: HTMLElement;
  nightNow: HTMLButtonElement;
  resultTitle: HTMLElement;
  resultBody: HTMLElement;
  next: HTMLButtonElement;
} {
  const splash = document.getElementById("splash");
  if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
  const hud = document.createElement("div");
  hud.id = "hud";
  hud.innerHTML = `
    <div class="top">
      <div class="status-pills">
        <span class="pill" id="gold"></span>
        <span class="pill" id="night"></span>
        <span class="pill" id="hp"></span>
      </div>
      <div class="top-actions">
        <button type="button" class="cam-btn" id="muteBtn" aria-pressed="false" aria-label="${text("静音", "Mute")}">🔊</button>
        <button type="button" class="cam-btn" id="camBtn" aria-pressed="false" data-cam-mode="follow">🗺 ${escapeText(copy.camFull)}</button>
        <button type="button" class="menu-btn" id="pauseBtn" aria-label="${text("菜单", "Menu")}">☰</button>
      </div>
    </div>
    <div class="boss" id="boss" hidden>
      <div id="bossName"></div>
      <div class="track"><div class="fill" id="bossFill"></div></div>
    </div>
    <div class="onboard-hint" id="onboardHint" hidden>${escapeText(copy.onboardHint)}</div>
    <div class="down" id="down" hidden></div>
    <div class="stick" id="stick"><div class="knob"></div></div>
    <div class="build-dock" id="buildDock">
      <button type="button" id="nightNowBtn" class="night-now-btn" hidden>⚔ ${escapeText(copy.startNightBtn)}</button>
      <button type="button" id="undoBtn" class="undo-btn" hidden></button>
      <div class="choice-bar" id="choices"></div>
      <button type="button" id="confirmBtn" class="confirm-btn primary" hidden></button>
    </div>`;
  const menu = document.createElement("div");
  menu.id = "menu";
  menu.className = "panel";
  const result = document.createElement("div");
  result.id = "result";
  result.className = "card";
  result.hidden = true;
  result.innerHTML = `
    <h2 id="resultTitle"></h2>
    <p id="resultBody" style="white-space:pre-line"></p>
    <div class="row">
      <button type="button" id="nextBtn" class="primary">${copy.next}</button>
      <button type="button" id="resultTalentsBtn" class="gold">👑 ${copy.talentsBtn}</button>
      <button type="button" id="retryBtn">${copy.retry}</button>
      <button type="button" id="mapBtn">${copy.map}</button>
    </div>`;
  const pause = document.createElement("div");
  pause.id = "pause";
  pause.className = "card";
  pause.hidden = true;
  pause.innerHTML = `
    <h2>${text("暂停", "Paused")}</h2>
    <div class="row">
      <button type="button" id="resumeBtn" class="primary">${copy.resume}</button>
      <button type="button" id="pauseRetryBtn">${copy.retry}</button>
      <button type="button" id="pauseMapBtn">${copy.map}</button>
    </div>`;
  const help = document.createElement("div");
  help.id = "help";
  help.className = "card";
  help.hidden = true;
  help.innerHTML = `<h2>${copy.help}</h2><pre id="helpBody"></pre><button type="button" id="helpClose">${copy.close}</button>`;
  const talents = document.createElement("div");
  talents.id = "talents";
  talents.className = "card talents-modal";
  talents.hidden = true;
  app!.append(hud, menu, result, pause, help, talents);
  const q = <T extends HTMLElement>(id: string) => {
    const node = document.getElementById(id);
    if (!node) throw new Error("missing " + id);
    return node as T;
  };
  const stick = q<HTMLElement>("stick");
  const choices = q<HTMLElement>("choices");
  input.bindStick(stick);
  const muteBtn = q<HTMLButtonElement>("muteBtn");
  muteBtn.addEventListener("click", () => {
    const muted = audio.toggleMute();
    muteBtn.textContent = muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-pressed", String(muted));
  });
  q<HTMLButtonElement>("camBtn").addEventListener("click", () => setCameraMode(!camFull));
  const nightNowBtn = q<HTMLButtonElement>("nightNowBtn");
  nightNowBtn.addEventListener("click", () => {
    audio.unlock();
    if (!save.onboarded) {
      save.onboarded = true;
      void writeSave(save);
    }
    match.forceNight();
  });
  q<HTMLButtonElement>("resultTalentsBtn").addEventListener("click", () => setTalents(true));
  talents.addEventListener("click", onTalentsClick);
  window.addEventListener("keydown", (event) => {
    if (!event.repeat && event.code === "KeyV" && document.body.dataset.mode === "play" && !helpOpen && !pauseOpen) {
      setCameraMode(!camFull);
    }
  });
  q<HTMLButtonElement>("pauseBtn").addEventListener("click", () => setPause(!pauseOpen));
  q<HTMLButtonElement>("resumeBtn").addEventListener("click", () => setPause(false));
  q<HTMLButtonElement>("pauseRetryBtn").addEventListener("click", () => startPlay(true));
  q<HTMLButtonElement>("pauseMapBtn").addEventListener("click", () => {
    setPause(false);
    activeChallenge = null;
    playing = false;
    loadLevel(selected);
    paintMenu();
    document.body.dataset.mode = "menu";
  });
  // A tap on a choice card locks that option in immediately (no hold needed).
  choices.addEventListener("pointerdown", (event) => {
    const btn = (event.target as HTMLElement).closest<HTMLElement>("[data-choice]");
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();
    if (btn.getAttribute("aria-disabled") === "true") return;
    input.pickChoice(Number(btn.dataset.choice));
  });
  choices.addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
  const confirmBtn = q<HTMLButtonElement>("confirmBtn");
  const undoBtn = q<HTMLButtonElement>("undoBtn");
  const pressBuild = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
    input.pressConfirm();
  };
  const pressUndo = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
    input.pressUndo();
  };
  confirmBtn.addEventListener("pointerdown", pressBuild);
  undoBtn.addEventListener("pointerdown", pressUndo);
  confirmBtn.addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
  undoBtn.addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
  menu.addEventListener("click", onMenuClick);
  menu.addEventListener("change", onMenuChange);
  q<HTMLButtonElement>("retryBtn").addEventListener("click", () => startPlay(true));
  q<HTMLButtonElement>("mapBtn").addEventListener("click", () => {
    activeChallenge = null;
    playing = false;
    loadLevel(selected);
    paintMenu();
    document.body.dataset.mode = "menu";
  });
  q<HTMLButtonElement>("nextBtn").addEventListener("click", () => {
    selected = Math.min(10, match.level.id + 1);
    startPlay(true);
  });
  q<HTMLButtonElement>("helpClose").addEventListener("click", () => setHelp(false));
  const helpBody = q<HTMLElement>("helpBody");
  helpBody.textContent = copy.helpBody;
  return {
    menu,
    result,
    pause,
    talents,
    gold: q("gold"),
    night: q("night"),
    hp: q("hp"),
    down: q("down"),
    boss: q("boss"),
    bossName: q("bossName"),
    bossFill: q("bossFill"),
    choices,
    onboard: q("onboardHint"),
    nightNow: nightNowBtn,
    resultTitle: q("resultTitle"),
    resultBody: q("resultBody"),
    next: q("nextBtn"),
  };
}

function setTalents(open: boolean): void {
  talentsOpen = open;
  ui.talents.hidden = !open;
  if (open) paintTalents();
}

function paintTalents(): void {
  const spent = totalSpentCrowns(save.talents);
  const rows = TALENT_ORDER.map((id) => {
    const def = TALENT_DEFS[id];
    const lv = save.talents[id] || 0;
    const cost = talentNextCost(id, lv);
    const canBuy = cost !== null && save.crowns >= cost;
    const btnText = cost === null ? copy.talentsMax : copy.talentsUpgrade(cost);
    return '<div class="talent-row">' +
      '<div class="talent-meta">' +
        '<div class="talent-title"><span>' + def.icon + " " + escapeText(copy.talentName(id)) + '</span><em>Lv.' + lv + "/" + def.max + '</em></div>' +
        '<div class="talent-desc">' + escapeText(copy.talentDetail(id, lv)) + '</div>' +
      '</div>' +
      '<button type="button" class="' + (canBuy ? "primary" : "") + '" data-talent-buy="' + id + '" ' + (canBuy ? "" : "disabled") + '>' + escapeText(btnText) + '</button>' +
    '</div>';
  }).join("");
  ui.talents.innerHTML =
    '<div class="talents-head"><h2>👑 ' + escapeText(copy.talentsTitle) + '</h2><span class="pill">👑 ' + save.crowns + '</span></div>' +
    '<div class="talents-list">' + rows + '</div>' +
    '<div class="row talents-foot">' +
      '<button type="button" data-talent-act="reset" ' + (spent > 0 ? "" : "disabled") + '>' + escapeText(copy.talentsReset) + " (+" + spent + "👑)" + '</button>' +
      '<button type="button" class="primary" data-talent-act="close">' + escapeText(copy.close) + '</button>' +
    '</div>';
}

function onTalentsClick(event: MouseEvent): void {
  const target = event.target as HTMLElement;
  const buy = target.closest<HTMLElement>("[data-talent-buy]");
  if (buy && !buy.hasAttribute("disabled")) {
    const id = buy.dataset.talentBuy as TalentId;
    if (upgradeTalent(save, id)) {
      audio.unlock();
      audio.play("talent");
      void writeSave(save);
      if (!playing) loadLevel(selected);
      paintMenu();
      paintTalents();
    }
    return;
  }
  const actBtn = target.closest<HTMLElement>("[data-talent-act]");
  if (!actBtn) return;
  if (actBtn.dataset.talentAct === "reset") {
    if (refundTalents(save) > 0) {
      audio.unlock();
      audio.play("ui");
      void writeSave(save);
      if (!playing) loadLevel(selected);
      paintMenu();
      paintTalents();
    }
  } else if (actBtn.dataset.talentAct === "close") {
    setTalents(false);
  }
}

function setHelp(open: boolean): void {
  helpOpen = open;
  const node = document.getElementById("help");
  if (node) node.hidden = !open;
}

function setPause(open: boolean): void {
  pauseOpen = open;
  const node = document.getElementById("pause");
  if (node) node.hidden = !open;
}

function onMenuClick(event: MouseEvent): void {
  const target = event.target as HTMLElement;
  const levelBtn = target.closest<HTMLElement>("[data-level]");
  if (levelBtn && !levelBtn.hasAttribute("disabled")) {
    const id = Number(levelBtn.dataset.level);
    if (!levelUnlocked(id, save)) return;
    selected = id;
    if (!playing) loadLevel(id);
    paintMenu();
    return;
  }
  const weapon = target.closest<HTMLElement>("[data-weapon]");
  if (weapon && !weapon.hasAttribute("disabled")) {
    const id = weapon.dataset.weapon as WeaponId;
    if (!weaponUnlocked(id, save)) return;
    save.weapon = id;
    sanitizeLoadout(save);
    writeSave(save);
    if (!playing) loadLevel(selected);
    paintMenu();
    return;
  }
  const perk = target.closest<HTMLElement>("[data-perk]");
  if (perk && !perk.hasAttribute("disabled")) {
    const id = perk.dataset.perk as PerkId;
    if (!perkUnlocked(id, save)) return;
    const index = save.perks.indexOf(id);
    if (index >= 0) save.perks.splice(index, 1);
    else if (save.perks.length < perkSlots(save)) save.perks.push(id);
    writeSave(save);
    if (!playing) loadLevel(selected);
    paintMenu();
    return;
  }
  const mut = target.closest<HTMLElement>("[data-mut]");
  if (mut) {
    const id = mut.dataset.mut as MutatorId;
    if (!mutatorsUnlocked(save)) return;
    const index = save.mutators.indexOf(id);
    if (index >= 0) save.mutators.splice(index, 1);
    else save.mutators.push(id);
    writeSave(save);
    if (!playing) loadLevel(selected);
    paintMenu();
    return;
  }
  const chalBtn = target.closest<HTMLElement>("[data-challenge]");
  if (chalBtn) {
    const kind = chalBtn.dataset.challenge === "weekly" ? "weekly" : "daily";
    startChallenge(kind);
    return;
  }
  if (target.closest("[data-act=endless]")) {
    startEndless();
    return;
  }
  if (target.closest("[data-act=jumpLoadout]")) {
    ui.menu.querySelector("#loadoutSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (target.closest("[data-act=start]")) {
    activeChallenge = null;
    if (selected !== 10 && save.endless) save.endless = false;
    startPlay(false);
  }
  if (target.closest("[data-act=talents]")) setTalents(true);
  if (target.closest("[data-act=help]")) setHelp(true);
}

function onMenuChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (target.id === "unlockAll") {
    save.unlockAll = target.checked;
    sanitizeLoadout(save);
    writeSave(save);
    if (!levelUnlocked(selected, save)) selected = firstUnlocked();
    if (!playing) loadLevel(selected);
    paintMenu();
  }
  if (target.id === "endless") {
    save.endless = target.checked;
    writeSave(save);
    if (!playing) loadLevel(selected);
  }
}

function selfTest(): string[] {
  const issues: string[] = [];
  if (LEVELS.length !== 10) issues.push("expected 10 levels, saw " + LEVELS.length);
  const kinds: BuildingKind[] = ["castle", "house", "field", "mill", "wall", "tower", "barracks"];
  try {
    for (const weapon of ["hunt", "heavy", "rune"] as const) makeKing(weapon);
    for (const unit of ["spear", "crossbow", "knight", "fire", "golem"] as const) makeUnit(unit);
    for (const foe of ["barrel", "thrower", "bat", "siege", "ram", "caster", "troll", "slime", "slimelet", "necro", "boss"] as const) makeFoe(foe);
    for (const kind of kinds) makeStructure(kind, 1, null, kind === "barracks" ? "spear" : null, false, 4, kind === "wall");
    makeStructure("tower", 1, "c", null, false, 4, false);
    makeStructure("tower", 2, "c", null, false, 4, false);
  } catch (error) {
    issues.push("mesh " + String(error));
  }
  for (const level of LEVELS) {
    if (!level.pads.some((pad) => pad.kind === "castle")) issues.push("level " + level.id + " has no castle");
    if (!level.paths.length) issues.push("level " + level.id + " has no path");
    if (level.waves.length < level.nights) issues.push("level " + level.id + " waves " + level.waves.length + " < nights " + level.nights);
  }
  try {
    // Test 1: Immediate Wave 1 invasion without pressing any night button
    const l1 = new Match(optsFor(getLevel(1)));
    const blank = emptyControls();
    let l1Spawned = false;
    for (let i = 0; i < 60; i++) {
      l1.step(0.1, blank);
      if (l1.state.actors.some((actor) => actor.side === "enemy")) l1Spawned = true;
    }
    if (!l1Spawned) issues.push("level 1 did not auto-spawn enemies");

    // Test 2: Level 3 all building kinds & troops + combat
    const level = getLevel(3);
    const opts = optsFor(level);
    opts.unlockAll = true;
    opts.hasCross = true;
    opts.hasKnight = true;
    opts.hasFire = true;
    opts.hasGolem = true;
    opts.millOpen = true;
    opts.houseBranch = true;
    opts.towerBranch = true;
    opts.wallBranch = true;
    opts.castleBranch = true;
    opts.tutorial = false;
    const probe = new Match(opts);
    probe.buildAll();
    const built = new Set(probe.state.buildings.map((building) => building.kind));
    for (const kind of kinds) if (!built.has(kind)) issues.push("level 3 did not build " + kind);
    const units = new Set(probe.state.actors.map((actor) => actor.unit).filter((unit): unit is UnitId => Boolean(unit)));
    if (!units.has("spear") && !units.has("knight") && !units.has("crossbow") && !units.has("fire")) issues.push("no troops");
    let spawned = false;
    for (let i = 0; i < 160; i++) {
      probe.step(0.1, blank);
      if (probe.state.actors.some((actor) => actor.side === "enemy")) spawned = true;
    }
    if (!spawned) issues.push("level 3 spawned no enemies");
    if (probe.state.king.hp <= 0 && probe.state.phase !== "lose") issues.push("king state");

    for (const level of LEVELS) {
      const spawned = new Match({
        ...optsFor(level),
        unlockAll: true,
        hasCross: true,
        hasKnight: true,
        hasFire: true,
        hasGolem: true,
        millOpen: true,
        houseBranch: true,
        towerBranch: true,
        wallBranch: true,
        castleBranch: true,
      });
      const gap = spawned.spawnClearance();
      if (gap < 0.45) {
        const k = spawned.state.king;
        issues.push("spawn L" + level.id + " gap " + gap.toFixed(2) + " at " + k.x.toFixed(1) + "," + k.z.toFixed(1));
      }
      const gold = spawned.state.gold;
      const builtCount = spawned.state.buildings.length;
      for (let i = 0; i < 50; i++) spawned.step(0.1, blank);
      if (spawned.state.gold < gold) issues.push("L" + level.id + " spent gold while idle");
      if (spawned.state.buildings.length !== builtCount) issues.push("L" + level.id + " auto built");
      if (spawned.state.actions.length > 0) issues.push("L" + level.id + " offered a build at spawn");
    }

    const level1 = getLevel(1);
    const wallPad = level1.pads.find((pad) => pad.kind === "wall");
    if (!wallPad) issues.push("level 1 has no wall");
    else {
      const buyer = new Match({
        ...optsFor(level1),
        mutators: [],
        unlockAll: false,
        wallBranch: false,
        castleBranch: false,
        millOpen: false,
      });
      buyer.grant(10);
      buyer.teleport(wallPad.x - 1.2, wallPad.z);
      buyer.step(1 / 60, blank);
      const offer = buyer.state.actions;
      if (offer.length !== 1 || offer[0].key !== "wall" || offer[0].cost !== 4) {
        issues.push("wall confirm missing " + offer.map((action) => action.key).join(","));
      }
      const before = buyer.state.gold;
      buyer.step(1 / 60, { ...blank, confirmBuild: true });
      const wall = buyer.state.buildings.find((building) => building.kind === "wall");
      if (buyer.state.gold !== before - 4 || !wall) issues.push("confirm did not buy the wall");
      else {
        wall.hp -= 8;
        const spent = buyer.state.gold;
        buyer.step(1 / 60, { ...blank, undoBuild: true });
        if (!buyer.state.buildings.some((building) => building.kind === "wall") || buyer.state.gold !== spent) {
          issues.push("damaged wall was undone");
        }
      }
      const again = new Match({
        ...optsFor(level1),
        mutators: [],
        unlockAll: false,
        wallBranch: false,
        castleBranch: false,
        millOpen: false,
      });
      again.grant(10);
      again.teleport(wallPad.x - 1.2, wallPad.z);
      again.step(1 / 60, blank);
      const pocket = again.state.gold;
      again.step(1 / 60, { ...blank, confirmBuild: true });
      again.step(1 / 60, { ...blank, undoBuild: true });
      const undone = !again.state.buildings.some((building) => building.kind === "wall");
      if (again.state.gold !== pocket || !undone) issues.push("undo refund failed gold " + again.state.gold + " pocket " + pocket);
      const timer = new Match({
        ...optsFor(level1),
        mutators: [],
        unlockAll: false,
        wallBranch: false,
        castleBranch: false,
        millOpen: false,
      });
      timer.grant(10);
      timer.teleport(wallPad.x - 1.2, wallPad.z);
      timer.step(1 / 60, blank);
      timer.step(1 / 60, { ...blank, confirmBuild: true });
      for (let i = 0; i < 200; i++) timer.step(1 / 60, blank);
      if (timer.state.undoOffer) issues.push("undo lasted past 3s");
      if (!timer.state.buildings.some((building) => building.kind === "wall")) issues.push("wall vanished when undo expired");
    }
  } catch (error) {
    issues.push("sim " + String(error));
  }
  const dA = buildSeededChallenge("daily", new Date("2026-12-24T00:00:00Z"));
  const dB = buildSeededChallenge("daily", new Date("2026-12-24T12:00:00Z"));
  const wA = buildSeededChallenge("weekly", new Date("2026-12-24T00:00:00Z"));
  const wB = buildSeededChallenge("weekly", new Date("2026-12-26T00:00:00Z"));
  if (dA.key !== dB.key || dA.levelId !== dB.levelId || dA.weapon !== dB.weapon) issues.push("daily challenge not deterministic");
  if (wA.key !== wB.key || wA.levelId !== wB.levelId || wA.weapon !== wB.weapon) issues.push("weekly challenge not deterministic");

  // v2 Tests: Talents, Frost Tower slow debuff, Ram/Caster/Boss spawn & defeat, Save round-trip
  try {
    const blank = emptyControls();
    const l1 = getLevel(1);
    const noTal = new Match({ ...optsFor(l1), mutators: [], talents: freshTalents() });
    const boosted = { ...freshTalents(), treasury: 2, fortress: 2, king: 2, towers: 2, economy: 2, frost: 2 };
    const withTal = new Match({ ...optsFor(l1), mutators: [], talents: boosted });
    if (withTal.state.gold !== noTal.state.gold + 6) issues.push("treasury talent gold mismatch");
    const c0 = noTal.state.buildings.find((b) => b.kind === "castle");
    const c1 = withTal.state.buildings.find((b) => b.kind === "castle");
    if (!c0 || !c1 || c1.max <= c0.max) issues.push("fortress talent castle hp mismatch");
    if (withTal.state.king.dmg <= noTal.state.king.dmg || withTal.state.skillMax >= noTal.state.skillMax) {
      issues.push("king talent dmg/cd mismatch");
    }

    // Frost Tower build & slow debuff
    const towerPad = l1.pads.find((p) => p.kind === "tower");
    if (!towerPad) issues.push("L1 missing tower pad");
    else {
      const frostMatch = new Match({ ...optsFor(l1), mutators: [], talents: boosted });
      frostMatch.grant(20);
      frostMatch.teleport(towerPad.x - 1.1, towerPad.z);
      frostMatch.step(1 / 60, blank);
      const frostIdx = frostMatch.state.actions.findIndex((a) => a.key === "tower-frost");
      if (frostIdx < 0) issues.push("tower-frost build option missing");
      else {
        frostMatch.step(1 / 60, { ...blank, choicePick: frostIdx });
        const frostTower = frostMatch.state.buildings.find((b) => b.padId === towerPad.id && b.branch === "c");
        if (!frostTower) issues.push("frost tower did not build");
        else {
          let slowed = false;
          for (let i = 0; i < 240; i++) {
            frostMatch.step(0.1, blank);
            if (frostMatch.state.actors.some((a) => a.side === "enemy" && a.slow > 0 && a.slowAmt > 0)) {
              slowed = true;
              break;
            }
          }
          if (!slowed) issues.push("frost tower did not apply slow debuff");
        }
      }
    }

    // Ram, Caster & Boss spawn & defeat on Level 3 final night
    const l3 = getLevel(3);
    const bossMatch = new Match({
      ...optsFor(l3),
      mutators: [],
      unlockAll: true,
      hasCross: true,
      hasKnight: true,
      hasFire: true,
      hasGolem: true,
      towerBranch: true,
      wallBranch: true,
      castleBranch: true,
      millOpen: true,
      houseBranch: true,
      talents: boosted,
    });
    bossMatch.buildAll();
    bossMatch.jumpToNight(l3.nights);
    let sawBoss = false;
    let sawRam = false;
    let sawCaster = false;
    for (let i = 0; i < 120; i++) {
      bossMatch.step(0.1, blank);
      for (const a of bossMatch.state.actors) {
        if (a.kind === "boss") sawBoss = true;
        if (a.kind === "ram") sawRam = true;
        if (a.kind === "caster") sawCaster = true;
      }
      if (sawBoss && sawRam && sawCaster) break;
    }
    if (!sawBoss) issues.push("L3 milestone boss did not spawn");
    if (!sawRam) issues.push("L3 battering ram did not spawn");
    if (!sawCaster) issues.push("L3 shadow caster did not spawn");
    const bossActor = bossMatch.state.actors.find((a) => a.alive && a.kind === "boss");
    if (bossActor) {
      bossMatch.state.king.dmg = 999;
      bossMatch.teleport(bossActor.x - 1.5, bossActor.z);
      for (let i = 0; i < 40 && bossActor.alive; i++) bossMatch.step(0.1, blank);
      if (bossActor.alive || bossMatch.state.bossKills < 1) issues.push("boss defeat did not record bossKills");
    }

    // Save/load & talent upgrade/refund round-trip
    const s0 = freshSave();
    s0.crowns = computeCrownReward({ win: true, nights: 5, stars: 3, bossKills: 1, challenge: false, endless: false });
    if (s0.crowns < 10) issues.push("crown reward too low: " + s0.crowns);
    const beforeCrowns = s0.crowns;
    if (!upgradeTalent(s0, "towers") || s0.talents.towers !== 1) issues.push("talent upgrade failed");
    const roundTrip = parseSaveJson(JSON.stringify(s0));
    if (roundTrip.talents.towers !== 1 || roundTrip.crowns !== s0.crowns) issues.push("save round-trip lost talent state");
    const refunded = refundTalents(roundTrip);
    if (refunded <= 0 || roundTrip.crowns !== beforeCrowns || roundTrip.talents.towers !== 0) issues.push("talent refund failed");
  } catch (err) {
    issues.push("v2 test " + String(err));
  }

  return issues;
}
