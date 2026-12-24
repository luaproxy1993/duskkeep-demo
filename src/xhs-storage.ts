interface XhsMiniToolApi {
  getStorage?: (opts: { key: string; encrypt?: boolean }) => Promise<{ data?: string; errMsg?: string } | undefined>;
  setStorage?: (opts: { key: string; data: string; encrypt?: boolean }) => Promise<{ errMsg?: string } | undefined>;
  removeStorage?: (opts: { key: string }) => Promise<{ errMsg?: string } | undefined>;
  getLaunchOptions?: () => Promise<{ buildVersion?: string | number; appVersion?: string } | undefined>;
}

interface XhsWindow {
  xhs?: {
    launchOptions?: { buildVersion?: string | number; appVersion?: string };
    miniTool?: XhsMiniToolApi;
  };
}

const STORAGE_MIN_CLIENT_VERSION = 9460;
const memoryStore = new Map<string, string>();

function parseVersionNumber(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (/^\d+$/.test(trimmed)) return Number(trimmed);
    const parts = trimmed.split(".").map((n) => parseInt(n, 10));
    if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
      return parts[0] * 1000 + parts[1] * 10 + (Number.isFinite(parts[2]) ? parts[2] : 0);
    }
  }
  return null;
}

function getXhs(): XhsWindow["xhs"] {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as XhsWindow).xhs;
}

export function isXhsContainer(): boolean {
  const xhs = getXhs();
  return Boolean(xhs && xhs.miniTool);
}

async function canUseXhsStorage(): Promise<boolean> {
  const xhs = getXhs();
  const miniTool = xhs && xhs.miniTool;
  if (!miniTool || typeof miniTool.getStorage !== "function" || typeof miniTool.setStorage !== "function") {
    return false;
  }
  let rawVer: unknown = xhs && xhs.launchOptions ? xhs.launchOptions.buildVersion || xhs.launchOptions.appVersion : undefined;
  if (rawVer === undefined && typeof miniTool.getLaunchOptions === "function") {
    try {
      const opts = await miniTool.getLaunchOptions();
      rawVer = opts && (opts.buildVersion !== undefined ? opts.buildVersion : opts.appVersion);
    } catch {
      rawVer = undefined;
    }
  }
  if (rawVer === undefined || rawVer === null || rawVer === "") return true;
  const parsed = parseVersionNumber(rawVer);
  if (parsed === null) return true;
  return parsed >= STORAGE_MIN_CLIENT_VERSION;
}

export async function readPersistentItem(key: string): Promise<string | null> {
  if (isXhsContainer()) {
    const xhs = getXhs();
    const miniTool = xhs && xhs.miniTool;
    if (!(await canUseXhsStorage()) || !miniTool || typeof miniTool.getStorage !== "function") {
      return memoryStore.get(key) ?? null;
    }
    try {
      const res = await miniTool.getStorage({ key });
      if (res && typeof res.data === "string" && res.data.length > 0) {
        memoryStore.set(key, res.data);
        return res.data;
      }
      return memoryStore.get(key) ?? null;
    } catch {
      return memoryStore.get(key) ?? null;
    }
  }
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(key) : null;
    if (typeof raw === "string") memoryStore.set(key, raw);
    return raw;
  } catch {
    return memoryStore.get(key) ?? null;
  }
}

export function readSyncItem(key: string): string | null {
  if (memoryStore.has(key)) return memoryStore.get(key) ?? null;
  if (isXhsContainer()) return null;
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(key) : null;
    if (typeof raw === "string") memoryStore.set(key, raw);
    return raw;
  } catch {
    return null;
  }
}

export async function writePersistentItem(key: string, data: string): Promise<boolean> {
  memoryStore.set(key, data);
  if (isXhsContainer()) {
    const xhs = getXhs();
    const miniTool = xhs && xhs.miniTool;
    if (!(await canUseXhsStorage()) || !miniTool || typeof miniTool.setStorage !== "function") {
      return false;
    }
    try {
      const res = await miniTool.setStorage({ key, data });
      if (!res || !res.errMsg) return true;
      return res.errMsg === "setStorage:ok";
    } catch {
      return false;
    }
  }
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, data);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
