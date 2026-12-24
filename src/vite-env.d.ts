/// <reference types="vite/client" />

interface Window {
  __ready?: boolean;
  __dusk?: DuskApi;
  __balance?: BalanceReport;
}

interface DuskApi {
  mode: () => string;
  start: (levelId: number) => void;
  unlockAll: (on: boolean) => void;
  buildAll: () => void;
  night: () => void;
  grant: (n: number) => void;
  teleport: (x: number, z: number) => void;
  kingScreen: () => { x: number; y: number };
  pads: () => { id: string; kind: string; x: number; z: number; cost: number; built: boolean }[];
  coins: () => number;
  troops: () => { id: number; unit: string | null; padId: string; x: number; z: number; hp: number }[];
  foes: () => { id: number; kind: string; x: number; z: number; hp: number }[];
  buildingsDetail: () => { padId: string; kind: string; unit: string | null; alive: boolean; hp: number }[];
  selfTest: () => string[];
  cameraMode: () => "follow" | "full";
  setCameraMode: (mode: "follow" | "full") => void;
  startChallenge: (kind: "daily" | "weekly") => void;
  grantCrowns: (n: number) => void;
  getSave: () => { crowns: number; talents: Record<string, number>; onboarded: boolean };
  openTalents: () => void;
  skipToBossNight: () => void;
  state: () => {
    phase: string;
    gold: number;
    night: number;
    king: { x: number; z: number; hp: number };
    buildings: number;
    enemies: number;
  };
}

interface BalanceReport {
  lines: string[];
  wins: number;
  losses: number;
}
