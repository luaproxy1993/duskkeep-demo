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
  selfTest: () => string[];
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
