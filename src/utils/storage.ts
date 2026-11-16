import type {
  BoxSettings,
  CustomPlaylist,
  SyncMetadata,
  WatchProgressEntry,
} from '../types';

const KEYS = {
  SETTINGS: 'viatv_settings_v1',
  FAVORITES: 'viatv_favorites_v1',
  PROGRESS: 'viatv_progress_v1',
  SYNC_META: 'viatv_sync_meta_v1',
  CUSTOM_PLAYLISTS: 'viatv_custom_playlists_v1',
};

export const DEFAULT_SETTINGS: BoxSettings = {
  liteMode: true,
  textScale: 'normal',
  defaultQuality: 'eco',
  lowBufferMode: true,
  autoplayNextEpisode: true,
  showRemoteBar: false,
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function loadSettings(): BoxSettings {
  return {
    ...DEFAULT_SETTINGS,
    ...safeParse<Partial<BoxSettings>>(localStorage.getItem(KEYS.SETTINGS), {}),
  };
}

export function saveSettings(settings: BoxSettings): void {
  safeSetItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export function loadFavorites(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.FAVORITES), []);
}

export function saveFavorites(ids: string[]): void {
  safeSetItem(KEYS.FAVORITES, JSON.stringify(ids));
}

export function loadProgress(): Record<string, WatchProgressEntry> {
  return safeParse<Record<string, WatchProgressEntry>>(
    localStorage.getItem(KEYS.PROGRESS),
    {}
  );
}

export function saveProgressEntry(
  entry: WatchProgressEntry
): Record<string, WatchProgressEntry> {
  const all = loadProgress();
  all[entry.id] = entry;
  const sorted = Object.values(all)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 24);
  const trimmed: Record<string, WatchProgressEntry> = {};
  for (const item of sorted) {
    trimmed[item.id] = item;
  }
  safeSetItem(KEYS.PROGRESS, JSON.stringify(trimmed));
  return trimmed;
}

export function loadSyncMeta(): SyncMetadata | null {
  return safeParse<SyncMetadata | null>(
    localStorage.getItem(KEYS.SYNC_META),
    null
  );
}

export function saveSyncMeta(meta: SyncMetadata): void {
  safeSetItem(KEYS.SYNC_META, JSON.stringify(meta));
}

export function loadCustomPlaylists(): CustomPlaylist[] {
  return safeParse<CustomPlaylist[]>(
    localStorage.getItem(KEYS.CUSTOM_PLAYLISTS),
    []
  );
}

export function saveCustomPlaylists(lists: CustomPlaylist[]): void {
  safeSetItem(KEYS.CUSTOM_PLAYLISTS, JSON.stringify(lists));
}

export function clearAllCache(): void {
  localStorage.removeItem(KEYS.PROGRESS);
  localStorage.removeItem(KEYS.FAVORITES);
  localStorage.removeItem(KEYS.SYNC_META);
}
