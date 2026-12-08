import { ALL_MODULES } from '../data/curriculum';

export const STORAGE_KEY = 'ai_compass_th_progress_v1';

export interface SavedProgress {
  completedModules: string[];
  quizScores: Record<string, number>;
  bookmarkedModules: string[];
  readingProgress: Record<string, number>; // 0 - 100 per moduleId
  lastModuleId: string;
  lastStudiedAt?: string; // ISO timestamp
}

export const DEFAULT_PROGRESS: SavedProgress = {
  completedModules: [],
  quizScores: {},
  bookmarkedModules: [],
  readingProgress: {},
  lastModuleId: 'mod-1-1',
};

const VALID_IDS = new Set(ALL_MODULES.map((m) => m.id));

export function sanitizeProgress(raw: unknown): SavedProgress {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PROGRESS };
  const obj = raw as Record<string, unknown>;

  const completedModules = Array.isArray(obj.completedModules)
    ? Array.from(
        new Set(
          obj.completedModules.filter(
            (id): id is string => typeof id === 'string' && VALID_IDS.has(id)
          )
        )
      )
    : [];

  const bookmarkedModules = Array.isArray(obj.bookmarkedModules)
    ? Array.from(
        new Set(
          obj.bookmarkedModules.filter(
            (id): id is string => typeof id === 'string' && VALID_IDS.has(id)
          )
        )
      )
    : [];

  const quizScores: Record<string, number> = {};
  if (obj.quizScores && typeof obj.quizScores === 'object') {
    for (const [k, v] of Object.entries(obj.quizScores as Record<string, unknown>)) {
      if (VALID_IDS.has(k) && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        quizScores[k] = Math.min(10, Math.round(v));
      }
    }
  }

  const readingProgress: Record<string, number> = {};
  if (obj.readingProgress && typeof obj.readingProgress === 'object') {
    for (const [k, v] of Object.entries(obj.readingProgress as Record<string, unknown>)) {
      if (VALID_IDS.has(k) && typeof v === 'number' && Number.isFinite(v)) {
        readingProgress[k] = Math.max(0, Math.min(100, Math.round(v)));
      }
    }
  }

  const lastModuleId =
    typeof obj.lastModuleId === 'string' && VALID_IDS.has(obj.lastModuleId)
      ? obj.lastModuleId
      : 'mod-1-1';

  const lastStudiedAt =
    typeof obj.lastStudiedAt === 'string' ? obj.lastStudiedAt : undefined;

  return {
    completedModules,
    quizScores,
    bookmarkedModules,
    readingProgress,
    lastModuleId,
    lastStudiedAt,
  };
}

export function loadLocalProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveLocalProgress(progress: SavedProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota/private-mode errors
  }
}

export function mergeProgress(local: SavedProgress, incoming: SavedProgress): SavedProgress {
  const completedModules = Array.from(
    new Set([...local.completedModules, ...incoming.completedModules])
  );
  const bookmarkedModules = Array.from(
    new Set([...local.bookmarkedModules, ...incoming.bookmarkedModules])
  );

  const quizScores: Record<string, number> = { ...local.quizScores };
  for (const [k, v] of Object.entries(incoming.quizScores)) {
    quizScores[k] = Math.max(quizScores[k] ?? 0, v);
  }

  const readingProgress: Record<string, number> = { ...local.readingProgress };
  for (const [k, v] of Object.entries(incoming.readingProgress)) {
    readingProgress[k] = Math.max(readingProgress[k] ?? 0, v);
  }

  const localTime = local.lastStudiedAt ? Date.parse(local.lastStudiedAt) : 0;
  const incomingTime = incoming.lastStudiedAt ? Date.parse(incoming.lastStudiedAt) : 0;
  const useIncomingLast = incomingTime >= localTime;

  return {
    completedModules,
    quizScores,
    bookmarkedModules,
    readingProgress,
    lastModuleId: useIncomingLast ? incoming.lastModuleId : local.lastModuleId,
    lastStudiedAt: useIncomingLast
      ? incoming.lastStudiedAt ?? new Date().toISOString()
      : local.lastStudiedAt,
  };
}

/* Compact URL-safe Base64 encoding for Cross-Device Sync Links & Codes */
interface CompactPayload {
  v: 1;
  c: string[];
  b: string[];
  q: Record<string, number>;
  p: Record<string, number>;
  l: string;
  t?: string;
}

export function encodeSyncCode(progress: SavedProgress): string {
  // Only store non-zero reading progress to keep code short
  const compactP: Record<string, number> = {};
  for (const [k, v] of Object.entries(progress.readingProgress)) {
    if (v >= 5) compactP[k] = v;
  }

  const payload: CompactPayload = {
    v: 1,
    c: progress.completedModules,
    b: progress.bookmarkedModules,
    q: progress.quizScores,
    p: compactP,
    l: progress.lastModuleId,
    t: progress.lastStudiedAt,
  };

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSyncCode(rawInput: string): SavedProgress | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Allow users to paste either a full URL containing ?sync=... or just the raw code
  let code = trimmed;
  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      const parsedUrl = new URL(trimmed);
      const param = parsedUrl.searchParams.get('sync');
      if (param) code = param;
    } else if (trimmed.includes('sync=')) {
      const match = trimmed.match(/sync=([A-Za-z0-9_-]+)/);
      if (match) code = match[1];
    }
  } catch {
    // treat as raw code
  }

  // Also allow raw JSON paste
  if (code.startsWith('{')) {
    try {
      return sanitizeProgress(JSON.parse(code));
    } catch {
      return null;
    }
  }

  try {
    let base64 = code.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) base64 += '=';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);

    if (parsed && parsed.v === 1) {
      return sanitizeProgress({
        completedModules: parsed.c,
        bookmarkedModules: parsed.b,
        quizScores: parsed.q,
        readingProgress: parsed.p,
        lastModuleId: parsed.l,
        lastStudiedAt: parsed.t,
      });
    }
    return sanitizeProgress(parsed);
  } catch {
    return null;
  }
}

export function buildSyncUrl(progress: SavedProgress): string {
  const code = encodeSyncCode(progress);
  const url = new URL(window.location.href);
  url.searchParams.set('sync', code);
  return url.toString();
}

export function formatThaiDateTime(iso?: string): string {
  if (!iso) return 'ยังไม่ได้เริ่มเรียน';
  try {
    return new Intl.DateTimeFormat('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}
