import type { Channel, SeriesItem, SyncMetadata } from '../types';
import { classifyChannelCategory, isHlsStream, parseM3UContent } from './m3uParser';

// Configuración interna del catálogo remoto (no visible al usuario final)
const REPO_OWNER = 'appcml';
const REPO_NAME = 'CIC-TV';
const REPO_BRANCH = 'main';
const LISTS_FOLDER = 'listas';

export const DAILY_SCAN_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface InternalCatalogSyncResult {
  channels: Channel[];
  series: SeriesItem[] | null;
  commitSha: string;
  updated: boolean;
}

interface RepoChannelJson {
  id?: string;
  name?: string;
  url?: string;
  cat?: string;
  co?: string;
  type?: string;
  vivo?: boolean;
}

const FILE_PRIORITY: Record<string, number> = {
  'Lista_General.m3u': 1,
  'Mexicco.m3u': 2,
  'PERU.m3u': 3,
  'TVmusica.m3u': 4,
  'iptv__languages_Español.m3u': 5,
  'radio_latinas.m3u': 6,
  'Lista_Base.m3u': 99,
};

async function fetchLatestCommitSha(): Promise<string> {
  try {
    const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/${REPO_BRANCH}`;
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) return '';
    const data = (await resp.json()) as { sha?: string };
    return data?.sha ?? '';
  } catch {
    return '';
  }
}

async function fetchJsonOptional<T>(path: string): Promise<T | null> {
  try {
    const url = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/${path}`;
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) return null;
    return (await resp.json()) as T;
  } catch {
    return null;
  }
}

async function fetchTextOptional(url: string): Promise<string> {
  try {
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) return '';
    return await resp.text();
  } catch {
    return '';
  }
}

export async function syncInternalCatalog(
  previousMeta: SyncMetadata | null,
  forceRefresh = false,
  startNumber = 1,
  onPartialResult?: (channels: Channel[], series: SeriesItem[] | null) => void
): Promise<InternalCatalogSyncResult> {
  const latestSha = await fetchLatestCommitSha();

  if (
    !forceRefresh &&
    previousMeta &&
    latestSha &&
    previousMeta.lastCommitSha === latestSha &&
    previousMeta.channelCount > 0
  ) {
    return {
      channels: [],
      series: null,
      commitSha: latestSha,
      updated: false,
    };
  }

  // FASE 1 (Instantánea): cargar listas ligeras curadas y estructura de /listas
  const contentsUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${LISTS_FOLDER}?ref=${REPO_BRANCH}`;
  const [listResp, canalesLiteJson, radiosLiteJson, remoteSeries] = await Promise.all([
    fetch(contentsUrl, { cache: 'no-store' }),
    fetchJsonOptional<{ canales?: RepoChannelJson[] }>('canales-lite.json'),
    fetchJsonOptional<{ radios?: RepoChannelJson[] }>('radios-lite.json'),
    fetchJsonOptional<SeriesItem[]>('series.json'),
  ]);

  let files: Array<{ name: string; download_url: string | null }> = [];
  if (listResp.ok) {
    const items = (await listResp.json()) as Array<{
      name: string;
      type: string;
      download_url: string | null;
    }>;
    if (Array.isArray(items)) {
      files = items
        .filter(
          (it) =>
            it.type === 'file' &&
            Boolean(it.download_url) &&
            (it.name.toLowerCase().endsWith('.m3u') ||
              it.name.toLowerCase().endsWith('.m3u8'))
        )
        .sort(
          (a, b) =>
            (FILE_PRIORITY[a.name] ?? 50) - (FILE_PRIORITY[b.name] ?? 50)
        );
    }
  }

  const lightFiles = files.filter((f) => f.name !== 'Lista_Base.m3u');
  const heavyBaseFiles = files.filter((f) => f.name === 'Lista_Base.m3u');

  // Descargar listas curadas ligeras primero
  const lightM3uTexts = await Promise.all(
    lightFiles.map(async (file) => ({
      name: file.name,
      text: file.download_url ? await fetchTextOptional(file.download_url) : '',
    }))
  );

  const allChannels: Channel[] = [];
  const seenUrls = new Set<string>();
  let cursor = startNumber;

  const pushUniqueChannel = (ch: Channel) => {
    if (!ch.streamUrl || seenUrls.has(ch.streamUrl)) return;
    seenUrls.add(ch.streamUrl);
    ch.number = String(cursor).padStart(2, '0');
    allChannels.push(ch);
    cursor += 1;
  };

  // 1a. canales-lite.json (210 canales principales)
  if (Array.isArray(canalesLiteJson?.canales)) {
    for (const item of canalesLiteJson.canales) {
      const url = item.url?.trim();
      const name = item.name?.trim();
      if (!url || !name) continue;
      const category = classifyChannelCategory(item.cat || '', name);
      const hls = isHlsStream(url);
      pushUniqueChannel({
        id: item.id || `lite-${cursor}`,
        number: '',
        name,
        category,
        streamUrl: url,
        isHls: hls,
        country: item.co || 'TV',
        language: 'Español',
        currentProgram: category,
        nextProgram: 'Programación continua',
        resolutionHint: hls ? 'Adaptativa' : 'Directa',
      });
    }
  }

  // 1b. Listas M3U curadas (Lista_General, Mexicco, PERU, TVmusica, Español, radio_latinas)
  for (const item of lightM3uTexts) {
    if (!item.text) continue;
    const parsed = parseM3UContent(item.text, `cat-${item.name}`, cursor, item.name);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 1c. radios-lite.json
  if (Array.isArray(radiosLiteJson?.radios)) {
    for (const r of radiosLiteJson.radios) {
      const url = r.url?.trim();
      const name = r.name?.trim();
      if (!url || !name) continue;
      pushUniqueChannel({
        id: r.id || `radlite-${cursor}`,
        number: '',
        name,
        category: 'Radio y Música',
        streamUrl: url,
        isHls: isHlsStream(url),
        country: r.co || 'LATAM',
        language: 'Español',
        currentProgram: r.cat || 'Radio en vivo',
        nextProgram: 'Emisión continua',
        resolutionHint: 'Audio directo',
      });
    }
  }

  // Entregar Fase 1 inmediatamente para arranque instantáneo en BoxTV
  if (onPartialResult && allChannels.length > 0) {
    onPartialResult([...allChannels], Array.isArray(remoteSeries) ? remoteSeries : null);
  }

  // FASE 2 (Completa): descargar Lista_Base.m3u, canales.json (23,710), playlist.m3u (45,194) y radios.json (36,930)
  const [heavyBaseTexts, canalesFullJson, playlistRootText, radiosFullJson] =
    await Promise.all([
      Promise.all(
        heavyBaseFiles.map(async (file) => ({
          name: file.name,
          text: file.download_url ? await fetchTextOptional(file.download_url) : '',
        }))
      ),
      fetchJsonOptional<{ canales?: RepoChannelJson[] }>('canales.json'),
      fetchTextOptional(
        `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/playlist.m3u`
      ),
      fetchJsonOptional<{ radios?: RepoChannelJson[] }>('radios.json'),
    ]);

  // 2a. Lista_Base.m3u
  for (const item of heavyBaseTexts) {
    if (!item.text) continue;
    const parsed = parseM3UContent(item.text, `cat-${item.name}`, cursor, item.name);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 2b. canales.json (23,710 canales validados)
  if (Array.isArray(canalesFullJson?.canales)) {
    for (const item of canalesFullJson.canales) {
      if (item.vivo === false) continue;
      const url = item.url?.trim();
      const name = item.name?.trim();
      if (!url || !name) continue;
      const category = classifyChannelCategory(item.cat || '', name);
      const hls = isHlsStream(url);
      pushUniqueChannel({
        id: item.id || `can-${cursor}`,
        number: '',
        name,
        category,
        streamUrl: url,
        isHls: hls,
        country: item.co || 'TV',
        language: item.co === 'ES' || item.co === 'CL' || item.co === 'MX' || item.co === 'AR' || item.co === 'PE' ? 'Español' : 'Internacional',
        currentProgram: category,
        nextProgram: 'Programación continua',
        resolutionHint: hls ? 'Adaptativa' : 'Directa',
      });
    }
  }

  // 2c. playlist.m3u raíz (TV + Radios adicionales)
  if (playlistRootText) {
    const parsed = parseM3UContent(playlistRootText, 'root-pl', cursor);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 2d. radios.json (36,930 emisoras)
  if (Array.isArray(radiosFullJson?.radios)) {
    for (const r of radiosFullJson.radios) {
      const url = r.url?.trim();
      const name = r.name?.trim();
      if (!url || !name) continue;
      pushUniqueChannel({
        id: r.id || `rad-${cursor}`,
        number: '',
        name,
        category: 'Radio y Música',
        streamUrl: url,
        isHls: isHlsStream(url),
        country: r.co || 'INT',
        language: 'Radio',
        currentProgram: r.cat || 'Radio en vivo',
        nextProgram: 'Emisión continua',
        resolutionHint: 'Audio directo',
      });
    }
  }

  return {
    channels: allChannels,
    series: Array.isArray(remoteSeries) ? remoteSeries : null,
    commitSha: latestSha || `ts-${Date.now()}`,
    updated: true,
  };
}
