import { Capacitor, CapacitorHttp } from '@capacitor/core';
import type { Channel, CustomPlaylist, SeriesItem, SyncMetadata } from '../types';
import { classifyChannelCategory, isHlsStream, parseM3UContent } from './m3uParser';

declare const __LOCAL_LIST_FILES__: string[];

// Configuración interna del catálogo remoto (no visible al usuario final)
const REPO_OWNER = 'appcml';
const REPO_NAME = 'CIC-TV';
const REPO_BRANCH = 'main';
const LISTS_FOLDER = 'listas';
const TDT_CHANNELS_URL = 'https://www.tdtchannels.com/lists/tv.m3u';

const APP_REPO_FULL = (import.meta.env.VITE_APP_GITHUB_REPO || '').trim();
const APP_REPO_BRANCH = (import.meta.env.VITE_APP_GITHUB_BRANCH || 'main').trim();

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
  logo?: string;
  type?: string;
  vivo?: boolean;
}

interface FuentesRegistryJson {
  listas?: Array<{
    nombre?: string;
    url?: string;
    activa?: boolean;
  }>;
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

async function fetchRepoCommitSha(fullRepo: string, branch: string): Promise<string> {
  if (!fullRepo) return '';
  try {
    const url = `https://api.github.com/repos/${fullRepo}/commits/${branch}`;
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) return '';
    const data = (await resp.json()) as { sha?: string };
    return data?.sha ?? '';
  } catch {
    return '';
  }
}

async function fetchJsonOptional<T>(path: string, fullRepo = `${REPO_OWNER}/${REPO_NAME}`, branch = REPO_BRANCH): Promise<T | null> {
  try {
    const url = `https://raw.githubusercontent.com/${fullRepo}/${branch}/${path}`;
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) return null;
    return (await resp.json()) as T;
  } catch {
    return null;
  }
}

async function fetchLocalJsonOptional<T>(url: string): Promise<T | null> {
  try {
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
    if (resp.ok) {
      return await resp.text();
    }
  } catch {
    // Continúa con puente HTTP nativo si está en APK Android (sin bloqueos CORS)
  }

  try {
    if (Capacitor.isNativePlatform() && url.startsWith('http')) {
      const nativeResp = await CapacitorHttp.get({
        url,
        responseType: 'text',
        connectTimeout: 12000,
        readTimeout: 15000,
      });
      if (nativeResp.status >= 200 && nativeResp.status < 300) {
        return typeof nativeResp.data === 'string'
          ? nativeResp.data
          : JSON.stringify(nativeResp.data ?? '');
      }
    }
  } catch {
    // Sin conexión o servidor remoto no disponible
  }

  return '';
}

async function fetchGitHubM3uFiles(
  fullRepo: string,
  branch: string,
  folderPath: string
): Promise<Array<{ name: string; download_url: string }>> {
  if (!fullRepo) return [];
  try {
    const contentsUrl = `https://api.github.com/repos/${fullRepo}/contents/${folderPath}?ref=${branch}`;
    const resp = await fetch(contentsUrl, { cache: 'no-store' });
    if (!resp.ok) return [];
    const items = (await resp.json()) as Array<{
      name: string;
      type: string;
      download_url: string | null;
    }>;
    if (!Array.isArray(items)) return [];
    return items
      .filter(
        (it): it is { name: string; type: string; download_url: string } =>
          it.type === 'file' &&
          Boolean(it.download_url) &&
          (it.name.toLowerCase().endsWith('.m3u') ||
            it.name.toLowerCase().endsWith('.m3u8'))
      )
      .map((it) => ({ name: it.name, download_url: it.download_url }));
  } catch {
    return [];
  }
}

export async function fetchAndParseCustomPlaylist(
  playlist: CustomPlaylist,
  startNumber = 1
): Promise<{ channels: Channel[]; error?: string }> {
  const url = playlist.url.trim();
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return {
      channels: [],
      error: 'La URL debe empezar con http:// o https://',
    };
  }

  const text = await fetchTextOptional(url);
  if (!text) {
    return {
      channels: [],
      error: Capacitor.isNativePlatform()
        ? 'No se pudo descargar la lista. Verifica el enlace o tu conexión.'
        : 'El servidor bloqueó la descarga desde el navegador (CORS). En el APK Android funcionará normalmente.',
    };
  }

  const trimmed = text.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as
        | RepoChannelJson[]
        | { canales?: RepoChannelJson[]; channels?: RepoChannelJson[] };
      const list = Array.isArray(parsed)
        ? parsed
        : parsed.canales || parsed.channels || [];
      const out: Channel[] = [];
      let idx = startNumber;
      for (const item of list) {
        if (item.vivo === false) continue;
        const streamUrl = item.url?.trim();
        const name = item.name?.trim();
        if (!streamUrl || !name) continue;
        const category = classifyChannelCategory(
          item.cat || '',
          name,
          playlist.name
        );
        const hls = isHlsStream(streamUrl);
        out.push({
          id: `custom-${playlist.id}-${idx}`,
          number: String(idx).padStart(2, '0'),
          name,
          category,
          streamUrl,
          isHls: hls,
          country: item.co || 'TV',
          language: 'Español',
          currentProgram: `En emisión · ${category}`,
          nextProgram: 'Programación continua',
          resolutionHint: hls ? 'Adaptativa' : 'Directa',
          logo: item.logo?.trim() || undefined,
        });
        idx += 1;
      }
      return {
        channels: out,
        error: out.length === 0 ? 'La lista JSON no contiene canales válidos.' : undefined,
      };
    } catch {
      return { channels: [], error: 'El archivo JSON de la lista no es válido.' };
    }
  }

  const m3uChannels = parseM3UContent(
    text,
    `custom-${playlist.id}`,
    startNumber,
    playlist.name
  );
  return {
    channels: m3uChannels,
    error:
      m3uChannels.length === 0
        ? 'No se encontraron enlaces válidos (#EXTINF / http) en esta lista.'
        : undefined,
  };
}

export async function syncCustomPlaylists(playlists: CustomPlaylist[]): Promise<{
  channels: Channel[];
  updatedLists: CustomPlaylist[];
}> {
  const active = playlists.filter((p) => p.enabled);
  const allCustomChannels: Channel[] = [];
  const seen = new Set<string>();
  const resultsMap = new Map<string, { count: number; error?: string }>();

  for (const list of active) {
    const res = await fetchAndParseCustomPlaylist(list, allCustomChannels.length + 1);
    let added = 0;
    for (const ch of res.channels) {
      if (!ch.streamUrl || seen.has(ch.streamUrl)) continue;
      seen.add(ch.streamUrl);
      allCustomChannels.push(ch);
      added += 1;
    }
    resultsMap.set(list.id, { count: added, error: res.error });
  }

  const now = Date.now();
  const updatedLists = playlists.map((p) => {
    const info = resultsMap.get(p.id);
    if (!info) return p;
    return {
      ...p,
      channelCount: info.count,
      lastSyncedAt: now,
      lastError: info.error,
    };
  });

  return { channels: allCustomChannels, updatedLists };
}

export async function syncInternalCatalog(
  previousMeta: SyncMetadata | null,
  forceRefresh = false,
  startNumber = 1,
  onPartialResult?: (channels: Channel[], series: SeriesItem[] | null) => void
): Promise<InternalCatalogSyncResult> {
  const [cicSha, appSha] = await Promise.all([
    fetchRepoCommitSha(`${REPO_OWNER}/${REPO_NAME}`, REPO_BRANCH),
    APP_REPO_FULL
      ? fetchRepoCommitSha(APP_REPO_FULL, APP_REPO_BRANCH)
      : Promise.resolve(''),
  ]);
  const combinedSha = appSha ? `${cicSha}|${appSha}` : cicSha;

  if (
    !forceRefresh &&
    previousMeta &&
    combinedSha &&
    previousMeta.lastCommitSha === combinedSha &&
    previousMeta.channelCount > 0
  ) {
    return {
      channels: [],
      series: null,
      commitSha: combinedSha,
      updated: false,
    };
  }

  // FASE 1 (Instantánea):
  // - Carpeta public/listas del propio repositorio (fuentes.json + archivos .m3u/.m3u8)
  // - Catálogo curado de appcml/CIC-TV + TDTChannels
  const [
    cicFilesRaw,
    appPublicFiles,
    appRootListFiles,
    remoteAppFuentes,
    localFuentes,
    canalesLiteJson,
    radiosLiteJson,
    remoteSeries,
  ] = await Promise.all([
    fetchGitHubM3uFiles(`${REPO_OWNER}/${REPO_NAME}`, REPO_BRANCH, LISTS_FOLDER),
    fetchGitHubM3uFiles(APP_REPO_FULL, APP_REPO_BRANCH, 'public/listas'),
    fetchGitHubM3uFiles(APP_REPO_FULL, APP_REPO_BRANCH, 'listas'),
    APP_REPO_FULL
      ? fetchJsonOptional<FuentesRegistryJson>(
          'public/listas/fuentes.json',
          APP_REPO_FULL,
          APP_REPO_BRANCH
        )
      : Promise.resolve(null),
    fetchLocalJsonOptional<FuentesRegistryJson>('/listas/fuentes.json'),
    fetchJsonOptional<{ canales?: RepoChannelJson[] }>('canales-lite.json'),
    fetchJsonOptional<{ radios?: RepoChannelJson[] }>('radios-lite.json'),
    fetchJsonOptional<SeriesItem[]>('series.json'),
  ]);

  const files = cicFilesRaw.sort(
    (a, b) => (FILE_PRIORITY[a.name] ?? 50) - (FILE_PRIORITY[b.name] ?? 50)
  );
  const lightFiles = files.filter((f) => f.name !== 'Lista_Base.m3u');
  const heavyBaseFiles = files.filter((f) => f.name === 'Lista_Base.m3u');

  // Combinar URLs declaradas en public/listas/fuentes.json (remoto de GitHub + local)
  const fuentesRegistry = remoteAppFuentes?.listas?.length
    ? remoteAppFuentes
    : localFuentes;
  const declaredExternalUrls = new Map<string, string>();
  declaredExternalUrls.set(TDT_CHANNELS_URL, 'TDTChannels');
  if (Array.isArray(fuentesRegistry?.listas)) {
    for (const item of fuentesRegistry.listas) {
      if (item.activa === false) continue;
      const u = item.url?.trim();
      if (u && (u.startsWith('http://') || u.startsWith('https://'))) {
        declaredExternalUrls.set(u, item.nombre?.trim() || 'Lista externa');
      }
    }
  }

  // Combinar archivos .m3u/.m3u8 de la carpeta public/listas y listas del repo de la app
  const appRepoListFiles = [...appPublicFiles, ...appRootListFiles];
  const localBundledFiles =
    typeof __LOCAL_LIST_FILES__ !== 'undefined' && Array.isArray(__LOCAL_LIST_FILES__)
      ? __LOCAL_LIST_FILES__
      : [];

  // Descargar en paralelo listas ligeras, URLs de fuentes.json y archivos de public/listas
  const [lightM3uTexts, externalUrlTexts, appRepoM3uTexts, localRepoM3uTexts] =
    await Promise.all([
      Promise.all(
        lightFiles.map(async (file) => ({
          name: file.name,
          text: await fetchTextOptional(file.download_url),
        }))
      ),
      Promise.all(
        Array.from(declaredExternalUrls.entries()).map(async ([url, label]) => ({
          label,
          text: await fetchTextOptional(url),
        }))
      ),
      Promise.all(
        appRepoListFiles.map(async (file) => ({
          name: file.name,
          text: await fetchTextOptional(file.download_url),
        }))
      ),
      Promise.all(
        localBundledFiles.map(async (fileName) => ({
          name: fileName,
          text: await fetchTextOptional(`/listas/${fileName}`),
        }))
      ),
    ]);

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
        logo: item.logo?.trim() || undefined,
      });
    }
  }

  // 1b. URLs declaradas en public/listas/fuentes.json (TDTChannels + listas añadidas)
  for (const ext of externalUrlTexts) {
    if (!ext.text) continue;
    const parsed = parseM3UContent(ext.text, 'ext-src', cursor, ext.label);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 1c. Archivos .m3u / .m3u8 de la carpeta public/listas y listas del repo de la app (remotos y locales)
  for (const item of [...appRepoM3uTexts, ...localRepoM3uTexts]) {
    if (!item.text) continue;
    const parsed = parseM3UContent(item.text, `repo-${item.name}`, cursor, item.name);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 1d. Listas M3U curadas de CIC-TV (Lista_General, Mexicco, PERU, TVmusica, Español, radio_latinas)
  for (const item of lightM3uTexts) {
    if (!item.text) continue;
    const parsed = parseM3UContent(item.text, `cat-${item.name}`, cursor, item.name);
    for (const ch of parsed) {
      pushUniqueChannel(ch);
    }
  }

  // 1e. radios-lite.json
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
        logo: r.logo?.trim() || undefined,
      });
    }
  }

  // Entregar Fase 1 inmediatamente para arranque instantáneo en BoxTV
  if (onPartialResult && allChannels.length > 0) {
    onPartialResult([...allChannels], Array.isArray(remoteSeries) ? remoteSeries : null);
  }

  // FASE 2 (Completa): procesar archivos grandes de forma secuencial para evitar picos de RAM en BoxTV de 1 GB
  const yieldFrame = () => new Promise<void>((resolve) => window.setTimeout(resolve, 24));
  const deviceMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const isLowRamDevice = typeof deviceMem === 'number' && deviceMem <= 1;
  const maxChannelBudget = isLowRamDevice ? 18000 : Infinity;

  const emitProgress = () => {
    if (onPartialResult && allChannels.length > 0) {
      onPartialResult(
        allChannels.slice(),
        Array.isArray(remoteSeries) ? remoteSeries : null
      );
    }
  };

  // 2a. Lista_Base.m3u
  for (const file of heavyBaseFiles) {
    if (allChannels.length >= maxChannelBudget || !file.download_url) break;
    await yieldFrame();
    const text = await fetchTextOptional(file.download_url);
    if (!text) continue;
    const parsed = parseM3UContent(text, `cat-${file.name}`, cursor, file.name);
    for (const ch of parsed) {
      if (allChannels.length >= maxChannelBudget) break;
      pushUniqueChannel(ch);
    }
    emitProgress();
  }

  // 2b. canales.json (23,710 canales validados)
  if (allChannels.length < maxChannelBudget) {
    await yieldFrame();
    const canalesFullJson = await fetchJsonOptional<{ canales?: RepoChannelJson[] }>('canales.json');
    if (Array.isArray(canalesFullJson?.canales)) {
      for (const item of canalesFullJson.canales) {
        if (allChannels.length >= maxChannelBudget) break;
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
          language:
            item.co === 'ES' ||
            item.co === 'CL' ||
            item.co === 'MX' ||
            item.co === 'AR' ||
            item.co === 'PE'
              ? 'Español'
              : 'Internacional',
          currentProgram: category,
          nextProgram: 'Programación continua',
          resolutionHint: hls ? 'Adaptativa' : 'Directa',
          logo: item.logo?.trim() || undefined,
        });
      }
      emitProgress();
    }
  }

  // 2c. playlist.m3u raíz (TV + Radios adicionales)
  if (allChannels.length < maxChannelBudget) {
    await yieldFrame();
    const playlistRootText = await fetchTextOptional(
      `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/playlist.m3u`
    );
    if (playlistRootText) {
      const parsed = parseM3UContent(playlistRootText, 'root-pl', cursor);
      for (const ch of parsed) {
        if (allChannels.length >= maxChannelBudget) break;
        pushUniqueChannel(ch);
      }
      emitProgress();
    }
  }

  // 2d. radios.json (36,930 emisoras)
  if (allChannels.length < maxChannelBudget) {
    await yieldFrame();
    const radiosFullJson = await fetchJsonOptional<{ radios?: RepoChannelJson[] }>('radios.json');
    if (Array.isArray(radiosFullJson?.radios)) {
      for (const r of radiosFullJson.radios) {
        if (allChannels.length >= maxChannelBudget) break;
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
          logo: r.logo?.trim() || undefined,
        });
      }
    }
  }

  return {
    channels: allChannels,
    series: Array.isArray(remoteSeries) ? remoteSeries : null,
    commitSha: combinedSha || `ts-${Date.now()}`,
    updated: true,
  };
}
