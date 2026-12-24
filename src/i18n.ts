import type { BuildAction, MutatorId, PerkId, TalentId, UnitId, WeaponId } from "./types";

export type Lang = "zh" | "en";

export function detectLang(): Lang {
  const q = new URLSearchParams(location.search).get("_dw_locale");
  if (q === "en") return "en";
  return "zh";
}

export interface Copy {
  lang: Lang;
  title: string;
  kicker: string;
  tagline: string;
  enter: string;
  choose: string;
  progress: (n: number) => string;
  start: string;
  back: string;
  unlock: string;
  unlockHelp: string;
  weapon: string;
  perks: string;
  perkSlots: (n: number) => string;
  mutators: string;
  mutatorLock: string;
  endless: string;
  endlessHelp: string;
  locked: string;
  nights: (n: number) => string;
  stars: (n: number) => string;
  gold: string;
  nightLabel: (n: number, total: number, endless: boolean) => string;
  phaseDay: string;
  phaseNight: string;
  phaseDusk: string;
  phaseDawn: string;
  holdBuild: string;
  holdNight: string;
  holdUpgrade: string;
  noGold: string;
  skill: string;
  rally: string;
  hold: string;
  follow: string;
  stay: string;
  buildBtn: string;
  nightBtn: string;
  bank: string;
  help: string;
  helpBody: string;
  close: string;
  king: string;
  down: (s: number) => string;
  resultWin: string;
  resultLose: string;
  resultNights: (n: number) => string;
  resultCastle: (pct: number) => string;
  resultEconOk: string;
  resultEconBad: string;
  resultScore: (n: number) => string;
  next: string;
  retry: string;
  map: string;
  bossPhase: (name: string, phase: number) => string;
  action: (a: BuildAction) => { label: string; detail: string };
  weaponName: (id: WeaponId) => string;
  weaponDetail: (id: WeaponId) => string;
  weaponLock: (id: WeaponId) => string;
  perkName: (id: PerkId) => string;
  perkDetail: (id: PerkId) => string;
  mutatorName: (id: MutatorId) => string;
  mutatorDetail: (id: MutatorId) => string;
  unitName: (id: UnitId) => string;
  banner: (id: string, n?: number, name?: string, mobile?: boolean) => string;
  padPrice: (label: string, cost: number) => string;
  resume: string;
  levelName: (id: number, authored: string) => string;
  levelBlurb: (id: number, authored: string) => string;
  levelSubtitle: (id: number) => string;
  camFull: string;
  camFollow: string;
  dailyTitle: string;
  weeklyTitle: string;
  challengePlay: string;
  challengeNone: string;
  challengeBest: (wave: number, stars: number) => string;
  endlessTitle: string;
  endlessPlay: string;
  endlessLock: string;
  loadoutJump: string;
  talentsBtn: string;
  talentsTitle: string;
  talentsReset: string;
  talentsMax: string;
  talentsUpgrade: (cost: number) => string;
  talentName: (id: TalentId) => string;
  talentDetail: (id: TalentId, lv: number) => string;
  crownsReward: (n: number) => string;
  onboardHint: string;
  startNightBtn: string;
}

const zh = {
  house: ["民居", "每天 +2 金"],
  "house-a": ["联排屋", "每天 +4 金"],
  "house-b": ["瞭望民居", "每天 +3 金，附近的人射得更快"],
  field: ["农田", "每天 +1 金。磨坊盖起来以后变成麦田"],
  mill: ["磨坊", "每天 +3 金"],
  "mill-a": ["大磨坊", "每天 +6 金"],
  "mill-b": ["风车磨坊", "每天 +4 金，每块相邻的田额外 +1"],
  wall: ["城墙", "挡住这条路上的地面敌人"],
  "wall-a": ["石墙", "血量加倍"],
  "wall-b": ["尖刺墙", "近战打墙的时候会自己受伤"],
  tower: ["箭塔", "自己找最近的敌人射"],
  "tower-a": ["连弩塔", "射得快，适合清小怪"],
  "tower-b": ["狙弩塔", "射程更远，优先打攻城车、巨魔和飞行单位"],
  "tower-frost": ["冰霜塔", "冰晶溅射，冻慢一整片敌人"],
  "tower-frost-2": ["寒晶塔", "更强的范围减速与冰霜伤害"],
  "castle-a": ["王城", "血量 +60%，附近友军减伤，并架起弩炮"],
  "castle-b": ["指挥所", "跟随的部队更快，驻守更耐打，下一局多一个祝福槽"],
  "castle-3": ["加固主城", "城墙再厚一截，弩炮射得更快"],
  "unit-spear": ["长矛营", "4 名长矛兵，第一下会把人顶开"],
  "unit-crossbow": ["弩手营", "4 名弩手，站在墙后点射"],
  "unit-knight": ["骑士营", "4 名骑士，会冲锋撞开敌人"],
  "unit-fire": ["火矢营", "4 名火矢手，箭落地烧一片"],
  "golem-a": ["石心魔像", "一只厚血魔像"],
  "golem-b": ["震地魔像", "砸地范围更大"],
  "golem-3": ["加固石躯", "血量和砸地再涨一截"],
  reinforce: ["增援", "再派 4 个人"],
  "king-arm": ["国王武装", "伤害和射程再升一档"],
  oil: ["油锅", "箭塔的箭会烧到落点周围"],
  treb: ["投石机", "城墙朝远处砸石头"],
} as const;

const en: Record<keyof typeof zh, [string, string]> = {
  house: ["House", "+2 gold each dawn"],
  "house-a": ["Row houses", "+4 gold each dawn"],
  "house-b": ["Watch house", "+3 gold, nearby allies shoot faster"],
  field: ["Field", "+1 gold. A mill turns it to wheat"],
  mill: ["Mill", "+3 gold each dawn"],
  "mill-a": ["Great mill", "+6 gold each dawn"],
  "mill-b": ["Windmill", "+4 gold, and +1 for each nearby field"],
  wall: ["Wall", "Stops ground enemies on this road"],
  "wall-a": ["Stone wall", "Double health"],
  "wall-b": ["Spiked wall", "Melee attackers bleed"],
  tower: ["Arrow tower", "Shoots the nearest enemy"],
  "tower-a": ["Repeater", "Fast shots for small enemies"],
  "tower-b": ["Sniper", "Long range, prefers siege, trolls, and fliers"],
  "tower-frost": ["Frost Spire", "Chills and slows enemies in an icy splash"],
  "tower-frost-2": ["Glacier Spire", "Deeper chill, wider frost burst and damage"],
  "castle-a": ["Royal keep", "+60% health, nearby armor, and a ballista"],
  "castle-b": ["Command", "Rallied troops move faster. Next run gains a perk slot"],
  "castle-3": ["Reinforce keep", "More health, faster ballista"],
  "unit-spear": ["Spearmen", "4 spears. The first hit knocks back"],
  "unit-crossbow": ["Crossbows", "4 crossbows for the wall"],
  "unit-knight": ["Knights", "4 riders with a charge"],
  "unit-fire": ["Fire archers", "4 archers. Arrows burn a patch"],
  "golem-a": ["Stone heart", "One very tough golem"],
  "golem-b": ["Quake golem", "A wider slam"],
  "golem-3": ["Thicker stone", "More health and a harder slam"],
  reinforce: ["Reinforce", "Send 4 more"],
  "king-arm": ["King's arm", "More damage and range"],
  oil: ["Oil", "Tower shots burn where they land"],
  treb: ["Trebuchet", "The wall throws stones"],
};

export function createCopy(lang: Lang): Copy {
  const zhOn = lang === "zh";
  const table = zhOn ? zh : en;
  return {
    lang,
    title: zhOn ? "暮守王国" : "Duskkeep",
    kicker: zhOn ? "黄昏王国" : "A dusk kingdom",
    tagline: zhOn ? "白天把城建起来，夜里你亲自射。" : "Build by day. Ride out and shoot by night.",
    enter: zhOn ? "进入领地" : "Enter",
    choose: zhOn ? "今晚守哪一块" : "Pick a land",
    progress: (n) => (zhOn ? `已守下 ${n} / 10` : `${n} / 10 cleared`),
    start: zhOn ? "出发" : "March",
    back: zhOn ? "返回" : "Back",
    unlock: zhOn ? "全部解锁试玩" : "Unlock everything",
    unlockHelp: zhOn
      ? "十关、六种兵、三把弓、十二个祝福和六个词条都能直接试。关掉以后，还是你自己的通关记录。"
      : "All 10 lands, 6 units, 3 bows, 12 perks, and 6 mutators. Turning it off restores your own progress.",
    weapon: zhOn ? "弓" : "Bow",
    perks: zhOn ? "祝福" : "Perks",
    perkSlots: (n) => (zhOn ? `带 ${n} 个` : `Bring ${n}`),
    mutators: zhOn ? "挑战词条" : "Mutators",
    mutatorLock: zhOn ? "守下暮守王城后开放" : "Clear the last land",
    endless: zhOn ? "长夜" : "Long night",
    endlessHelp: zhOn ? "第十夜之后敌人还来。白天可以见好就收。" : "After night 10 they keep coming. Bank the run by day.",
    locked: zhOn ? "还没打到" : "Locked",
    nights: (n) => (zhOn ? `${n} 夜` : `${n} nights`),
    stars: (n) => "★".repeat(n) + "☆".repeat(Math.max(0, 3 - n)),
    gold: zhOn ? "金" : "gold",
    nightLabel: (n, total, endless) =>
      endless ? (zhOn ? `第 ${n} 夜 · 长夜` : `Night ${n} · long`) : zhOn ? `第 ${n} / ${total} 夜` : `Night ${n} / ${total}`,
    phaseDay: zhOn ? "白天" : "Day",
    phaseNight: zhOn ? "守夜" : "Night",
    phaseDusk: zhOn ? "入夜" : "Dusk",
    phaseDawn: zhOn ? "清晨" : "Dawn",
    holdBuild: zhOn ? "按住建造" : "Hold to build",
    holdNight: zhOn ? "按住入夜" : "Hold to start night",
    holdUpgrade: zhOn ? "按住升级" : "Hold to upgrade",
    noGold: zhOn ? "金币不够" : "Not enough gold",
    skill: zhOn ? "技能" : "Skill",
    rally: zhOn ? "号令" : "Rally",
    hold: zhOn ? "驻守" : "Hold",
    follow: zhOn ? "跟随" : "Follow",
    stay: zhOn ? "驻守" : "Stay",
    buildBtn: zhOn ? "建造" : "Build",
    nightBtn: zhOn ? "入夜" : "Night",
    bank: zhOn ? "见好就收" : "Bank the run",
    help: zhOn ? "操作" : "Controls",
    helpBody: zhOn
      ? [
          "移动：桌面用 WASD 或方向键，手机拖动左下角摇杆。",
          "战斗：国王会自动射箭，冷却好自动放箭雨；击败敌人掉金币，走近就能吸走。",
          "建造与撤销：走到发光地块旁，点屏幕下方「建造」按钮（或按空格）确认建造或升级，站着不动不会乱扣钱。建完 3 秒内且还没挨打，可点「撤销」全额退回金币。",
          "镜头切换：点右上角「全图 / 跟随」可查看整张战场或切回跟随国王（桌面也能按 V）。",
          "玩法入口：菜单顶部有每日挑战、每周挑战和长夜无尽；往下拉可以配弓、祝福和变体。",
        ].join("\n")
      : [
          "Move: WASD / Arrow keys on desktop, or drag the lower-left joystick on mobile.",
          "Combat: The King auto-fires arrows and skills. Defeated foes drop gold that magnets to you.",
          "Build & Undo: Step near a glowing pad and tap Build (or press Space) to confirm. Standing idle never auto-spends gold. Within 3s—if undamaged—tap Undo for a full refund.",
          "Camera: Tap Full Map / Follow at the top-right (or press V on desktop) to switch between overview and follow view.",
          "Modes: Daily & Weekly seeded challenges and Endless mode sit at the top of the menu, with Bows, Blessings, and Mutators below.",
        ].join("\n"),
    close: zhOn ? "知道了" : "Close",
    king: zhOn ? "国王" : "King",
    down: (s) => (zhOn ? `国王倒地，${s.toFixed(0)} 秒后在主城爬起来` : `Down. Back in ${s.toFixed(0)}s`),
    resultWin: zhOn ? "天亮了" : "You held till dawn",
    resultLose: zhOn ? "主城被攻破了" : "The keep fell",
    resultNights: (n) => (zhOn ? `守过 ${n} 夜` : `${n} nights held`),
    resultCastle: (pct) => (zhOn ? `主城还剩 ${pct}% 血` : `Keep at ${pct}%`),
    resultEconOk: zhOn ? "经济建筑一夜都没被拆掉" : "Every economy building survived",
    resultEconBad: zhOn ? "有经济建筑被拆过，那天没有入账" : "An economy building fell, so that dawn paid nothing",
    resultScore: (n) => (zhOn ? `分数 ${n}` : `Score ${n}`),
    next: zhOn ? "下一关" : "Next land",
    retry: zhOn ? "再守一次" : "Retry",
    map: zhOn ? "回领地" : "Lands",
    bossPhase: (name, phase) =>
      zhOn
        ? phase === 1
          ? `${name}在召人`
          : phase === 2
            ? `${name}开始撞墙`
            : `${name}狂暴了`
        : phase === 1
          ? `${name} is calling`
          : phase === 2
            ? `${name} is charging the walls`
            : `${name} is enraged`,
    action: (a) => {
      const row = table[a.key as keyof typeof zh];
      if (!row) return { label: a.key, detail: "" };
      if (a.key === "reinforce") {
        return {
          label: row[0],
          detail: zhOn ? `再派 4 人，一共 ${a.count} 人` : `4 more, ${a.count} total`,
        };
      }
      return { label: row[0], detail: row[1] };
    },
    weaponName: (id) => (zhOn ? (id === "hunt" ? "猎弓" : id === "heavy" ? "重弩" : "符文弓") : id === "hunt" ? "Hunting bow" : id === "heavy" ? "Heavy crossbow" : "Rune bow"),
    weaponDetail: (id) =>
      zhOn
        ? id === "hunt"
          ? "射得快。技能是向前一冲，落下一片箭雨。"
          : id === "heavy"
            ? "一箭很疼，能穿透。技能是一条直线上的贯穿。"
            : "命中后会跳到旁边的敌人。技能给目标加伤。"
        : id === "hunt"
          ? "Fast shots. Skill: dash and rain arrows."
          : id === "heavy"
            ? "Slow, hard, piercing. Skill: a line through everyone."
            : "Arrows bounce. Skill: marked enemies take more damage.",
    weaponLock: (id) =>
      zhOn ? (id === "heavy" ? "守下赤砂隘口" : "守下群岛栈桥") : id === "heavy" ? "Clear the red pass" : "Clear the isles",
    perkName: (id) => {
      const names: Record<PerkId, [string, string]> = {
        harvest: ["丰收", "Harvest"],
        bastion: ["坚壁", "Bastion"],
        quick: ["快弦", "Quick string"],
        bounty: ["赏金", "Bounty"],
        march: ["急行军", "Forced march"],
        mender: ["修补匠", "Mender"],
        ember: ["余烬", "Ember"],
        cavalry: ["铁骑", "Cavalry"],
        heart: ["巨石之心", "Stone heart"],
        aegis: ["城防护盾", "Aegis"],
        dawn: ["黎明馈赠", "Dawn gift"],
        lone: ["孤王", "Lone king"],
      };
      return names[id][zhOn ? 0 : 1];
    },
    perkDetail: (id) => {
      const lines: Record<PerkId, [string, string]> = {
        harvest: ["每个还在出钱的经济建筑，每天多 1 金", "+1 gold from each paying building"],
        bastion: ["城墙血量 +30%", "Walls have +30% health"],
        quick: ["国王射速 +20%", "The king shoots 20% faster"],
        bounty: ["击杀更常掉金币", "Kills drop coins more often"],
        march: ["部队移动 +25%", "Troops move 25% faster"],
        mender: ["入夜结束时，建筑先回复 20% 血", "Buildings heal 20% when the night ends"],
        ember: ["燃烧时间翻倍", "Burns last twice as long"],
        cavalry: ["骑士冲锋伤害 +50%", "Knight charges hit 50% harder"],
        heart: ["石魔像血量 +40%", "The golem has +40% health"],
        aegis: ["主城每夜挡下第一下", "The keep ignores the first hit each night"],
        dawn: ["每天清晨额外 2 金", "+2 gold every dawn"],
        lone: ["没有部队跟随时，国王伤害 +35%", "King damage +35% when nobody is following"],
      };
      return lines[id][zhOn ? 0 : 1];
    },
    mutatorName: (id) => {
      const names: Record<MutatorId, [string, string]> = {
        noTowers: ["无箭塔", "No towers"],
        halfGold: ["经济减半", "Half economy"],
        haste: ["敌人加速", "Haste"],
        longNights: ["夜数 +2", "+2 nights"],
        frailKing: ["国王血量减半", "Frail king"],
        moreBats: ["飞翼增多", "More bats"],
      };
      return names[id][zhOn ? 0 : 1];
    },
    mutatorDetail: (id) => {
      const lines: Record<MutatorId, [string, string]> = {
        noTowers: ["这局不能造箭塔", "Tower pads are closed"],
        halfGold: ["起始金和清晨入账减半", "Start gold and dawn income are halved"],
        haste: ["敌人跑得更快", "Enemies move faster"],
        longNights: ["在原有夜数后再守两夜", "Two extra nights"],
        frailKing: ["国王最大生命减半", "King health is halved"],
        moreBats: ["从第二夜起，每夜多一队蝙蝠", "Extra bats from night 2"],
      };
      return lines[id][zhOn ? 0 : 1];
    },
    unitName: (id) => {
      const names: Record<UnitId, [string, string]> = {
        spear: ["长矛兵", "Spear"],
        crossbow: ["弩手", "Crossbow"],
        knight: ["骑士", "Knight"],
        fire: ["火矢手", "Fire archer"],
        golem: ["石魔像", "Golem"],
      };
      return names[id][zhOn ? 0 : 1];
    },
    banner: (id, n, name, mobile) => {
      if (zhOn) {
        if (id === "no-gold") return "金币不够";
        if (id === "night") return `第 ${n ?? 1} 夜开始了`;
        if (id === "dawn") return "清晨。被拆掉的房子自己立起来，但今天不产金。";
        if (id === "aegis") return "城防护盾挡下了这一下";
        if (id === "boss-1") return `${name ?? "巨像"}在召人`;
        if (id === "boss-2") return `${name ?? "巨像"}开始撞墙`;
        if (id === "boss-3") return `${name ?? "暗影领主"}狂暴了`;
        if (id === "boss-summon") return `${name ?? "暗影领主"}召出了暗影兵！`;
        if (id === "boss-shock") return `${name ?? "暗影领主"}震碎了地面！`;
        if (id === "down") return "国王倒了，过几秒在主城爬起来";
        if (id === "tut-move") return mobile ? "拖动左下摇杆移动，走到发亮的地块旁边。" : "WASD 移动。走到发亮的地块旁边。";
        if (id === "tut-build") return mobile ? "点下方「建造」按钮确认建造，不会自动扣钱。" : "按空格或点下方「建造」确认建造，不会自动扣钱。";
        if (id === "tut-night") return mobile ? "准备好了，按住右下角「入夜」。" : "准备好了，在空地上按住空格，或者按住右下角的入夜。";
        if (id === "win") return "这一片守住了";
        if (id === "lose") return "主城没了";
        return "";
      }
      if (id === "no-gold") return "Not enough gold";
      if (id === "night") return `Night ${n ?? 1}`;
      if (id === "dawn") return "Dawn. Ruins stand back up, but they pay nothing today.";
      if (id === "aegis") return "The aegis stopped that hit";
      if (id === "boss-1") return `${name ?? "The giant"} is calling`;
      if (id === "boss-2") return `${name ?? "The giant"} charges the walls`;
      if (id === "boss-3") return `${name ?? "Dusk Lord"} is enraged`;
      if (id === "boss-summon") return `${name ?? "Dusk Lord"} summons minions!`;
      if (id === "boss-shock") return `${name ?? "Dusk Lord"} unleashes a shockwave!`;
      if (id === "down") return "The king is down";
      if (id === "tut-move") return mobile ? "Drag the left stick to ride up to a glowing pad." : "WASD. Ride up to a glowing pad.";
      if (id === "tut-build") return mobile ? "Tap Build below to confirm—no auto-spending." : "Press Space or click Build below to confirm.";
      if (id === "tut-night") return mobile ? "Ready? Hold Night at the lower right." : "Hold Space on open ground, or hold Night.";
      if (id === "win") return "The land held";
      if (id === "lose") return "The keep fell";
      return "";
    },
    padPrice: (label, cost) => (zhOn ? `${label}  ${cost}金` : `${label}  ${cost}`),
    resume: zhOn ? "继续选关" : "Continue",
    levelName: (id, authored) => (zhOn ? authored : EN_LEVEL[id]?.name ?? authored),
    levelBlurb: (id, authored) => (zhOn ? authored : EN_LEVEL[id]?.blurb ?? authored),
    levelSubtitle: (id) => (zhOn ? ZH_SUB[id] ?? "" : EN_SUB[id] ?? ""),
    camFull: zhOn ? "全图" : "Map",
    camFollow: zhOn ? "跟随" : "Follow",
    dailyTitle: zhOn ? "每日挑战" : "Daily Challenge",
    weeklyTitle: zhOn ? "每周挑战" : "Weekly Challenge",
    challengePlay: zhOn ? "开打" : "Play",
    challengeNone: zhOn ? "还没打过" : "No record yet",
    challengeBest: (wave, stars) =>
      zhOn
        ? `最佳：第 ${wave} 夜${stars > 0 ? ` · ★${stars}` : ""}`
        : `Best: Wave ${wave}${stars > 0 ? ` · ★${stars}` : ""}`,
    endlessTitle: zhOn ? "长夜无尽" : "Endless Night",
    endlessPlay: zhOn ? "进入长夜" : "Play Endless",
    endlessLock: zhOn ? "通关第 10 关或勾选「全部解锁」后可进长夜" : "Clear Land 10 or enable Unlock All for Endless",
    loadoutJump: zhOn ? "配装 / 变体 ↓" : "Loadout ↓",
    talentsBtn: zhOn ? "王廷天赋" : "Royal Talents",
    talentsTitle: zhOn ? "王廷天赋" : "Royal Talents",
    talentsReset: zhOn ? "重置退还" : "Refund All",
    talentsMax: zhOn ? "已满级" : "MAX",
    talentsUpgrade: (cost) => (zhOn ? `升级 (${cost}👑)` : `Upgrade (${cost}👑)`),
    talentName: (id) => {
      const m: Record<TalentId, [string, string]> = {
        towers: ["箭楼精工", "Tower Craft"],
        fortress: ["石墙加固", "Stone Masonry"],
        king: ["王室剑术", "Royal Arms"],
        treasury: ["开局军费", "War Chest"],
        economy: ["丰饶税赋", "Crown Tithe"],
        frost: ["极寒符文", "Permafrost"],
      };
      return m[id][zhOn ? 0 : 1];
    },
    talentDetail: (id, lv) => {
      if (zhOn) {
        if (id === "towers") return `箭塔射程与攻速 +${lv * 6}%（下级 +${(lv + 1) * 6}%）`;
        if (id === "fortress") return `城墙与主城血量 +${lv * 12}%（下级 +${(lv + 1) * 12}%）`;
        if (id === "king") return `国王伤害 +${lv * 10}%、技能冷却 -${lv * 7}%`;
        if (id === "treasury") return `每局开局多带 +${lv * 3} 金币`;
        if (id === "economy") return `民居与风车每波额外产 +${lv} 金`;
        return `冰霜减速 +${(lv * 0.6).toFixed(1)} 秒、冰伤 +${lv * 15}%`;
      }
      if (id === "towers") return `Tower range & fire rate +${lv * 6}%`;
      if (id === "fortress") return `Wall & Keep HP +${lv * 12}%`;
      if (id === "king") return `King damage +${lv * 10}%, skill CD -${lv * 7}%`;
      if (id === "treasury") return `+${lv * 3} starting gold each run`;
      if (id === "economy") return `+${lv} dawn gold per house & mill`;
      return `Frost slow +${(lv * 0.6).toFixed(1)}s, frost dmg +${lv * 15}%`;
    },
    crownsReward: (n) => (zhOn ? `本局获得：👑 +${n} 王冠徽记` : `Earned: 👑 +${n} Royal Crowns`),
    onboardHint: zhOn ? "点发光地基建一座塔，再点「迎战黑夜」" : "Step to a glowing pad to build a tower, then tap Start Night",
    startNightBtn: zhOn ? "迎战黑夜" : "Start Night",
  };
}

const ZH_SUB: Record<number, string> = {
  1: "溪谷单道 · 筑墙入门",
  2: "秋河双渡 · 夹岸守桥",
  3: "风车高地 · 首次防空",
  4: "赤岩双口 · 攻城车袭",
  5: "冰湖阔路 · 巨魔压境",
  6: "深谷四桥 · 取舍防线",
  7: "雨沼泥途 · 分裂史莱姆",
  8: "沙洲栈桥 · 唤醒魔像",
  9: "环道王陵 · 双阶守墓人",
  10: "石城王都 · 三阶暮蚀巨像",
};

const EN_SUB: Record<number, string> = {
  1: "Single Valley Road · First Stand",
  2: "Autumn Twin Fords · Bridge Defense",
  3: "Windmill Ridge · First Air Raid",
  4: "Red Canyon Gaps · Siege Assault",
  5: "Frozen Lake Crossing · Troll March",
  6: "Four-Bridge Chasm · Split Fronts",
  7: "Rain Marsh · Splitting Slimes",
  8: "Isle Causeways · Golem Awakening",
  9: "Ring Tomb · Two-Phase Warden",
  10: "Stone Royal Capital · Three-Phase Colossus",
};

const EN_LEVEL: Record<number, { name: string; blurb: string }> = {
  1: { name: "Creek Hamlet", blurb: "One dirt road from the east. Wall and tower first, then shoot." },
  2: { name: "Twin Meadow", blurb: "Two fords. Throwers stand on the far bank." },
  3: { name: "Mill Hills", blurb: "The keep sits on the hill. Bats cross the wall from night 3." },
  4: { name: "Red Pass", blurb: "Two rock gaps. Siege carts start on night 3." },
  5: { name: "Frozen Lake", blurb: "The ice is a road. A troll walks it on the last night." },
  6: { name: "Broken Span", blurb: "Four bridges. Hold the ones you can afford." },
  7: { name: "Rain Marsh", blurb: "Mud underfoot. Slimes split when they die." },
  8: { name: "Isle Bridges", blurb: "Sand islands. A hero pad can raise a golem." },
  9: { name: "Dusk Tomb", blurb: "A ring road. The tomb guard has two phases." },
  10: { name: "Duskkeep", blurb: "The last castle. The colossus has three phases." },
};
