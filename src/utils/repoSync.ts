import { Capacitor, CapacitorHttp } from '@capacitor/core';
import type { Channel, CustomPlaylist, MovieItem, SeriesItem, SyncMetadata } from '../types';
import { classifyChannelCategory, isHlsStream, parseM3UContent } from './m3uParser';

declare const __LOCAL_LIST_FILES__: string[];

// Configuración interna del catálogo remoto (no visible al usuario final)
const REPO_OWNER = 'appcml';
const REPO_NAME = 'CIC-TV';
const REPO_BRANCH = 'main';
const LISTS_FOLDER = 'listas';
const TDT_CHANNELS_URL = 'https://www.tdtchannels.com/lists/tv.m3u';

// Respeta la subcarpeta de GitHub Pages (en el APK es '/')
const LOCAL_LISTS = `${import.meta.env.BASE_URL}listas/`;

const APP_REPO_FULL = (import.meta.env.VITE_APP_GITHUB_REPO || '').trim();
const APP_REPO_BRANCH = (import.meta.env.VITE_APP_GITHUB_BRANCH || 'main').trim();

export const DAILY_SCAN_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface InternalCatalogSyncResult {
  channels: Channel[];
  series: SeriesItem[] | null;
  movies: MovieItem[] | null;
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
    fase?: number;
  }>;
}

const HEAVY_LIST_FILENAMES = new Set(['Lista_Base.m3u', 'iptv_org_index.m3u']);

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

export function normalizePlaylistUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  // Convierte enlaces web de Gist (gist.github.com/user/id) a formato /raw
  const gistMatch = trimmed.match(/^https?:\/\/gist\.github\.com\/([^/]+)\/([a-f0-9]+)\/?$/i);
  if (gistMatch) {
    return `https://gist.githubusercontent.com/${gistMatch[1]}/${gistMatch[2]}/raw`;
  }
  // Convierte enlaces web de archivo GitHub (github.com/user/repo/blob/branch/file) a raw.githubusercontent.com
  const ghBlobMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i);
  if (ghBlobMatch) {
    return `https://raw.githubusercontent.com/${ghBlobMatch[1]}/${ghBlobMatch[2]}/${ghBlobMatch[3]}/${ghBlobMatch[4]}`;
  }
  return trimmed;
}

async function fetchTextOptional(url: string): Promise<string> {
  const targetUrl = normalizePlaylistUrl(url);
  try {
    const resp = await fetch(targetUrl, { cache: 'no-store' });
    if (resp.ok) {
      return await resp.text();
    }
  } catch {
    // Continúa con puente HTTP nativo si está en APK Android (sin bloqueos CORS)
  }

  try {
    if (Capacitor.isNativePlatform() && targetUrl.startsWith('http')) {
      const nativeResp = await CapacitorHttp.get({
        url: targetUrl,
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
      .filter((it): it is { name: string; type: string; download_url: string } => {
        if (it.type !== 'file' || !it.download_url) return false;
        const lower = it.name.toLowerCase();
        return (
          lower.endsWith('.m3u') ||
          lower.endsWith('.m3u8') ||
          !it.name.includes('.')
        );
      })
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
  onPartialResult?: (
    channels: Channel[],
    series: SeriesItem[] | null,
    movies: MovieItem[] | null
  ) => void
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
      movies: null,
      commitSha: combinedSha,
      updated: false,
    };
  }

  // FASE 1 (Instantánea):
  // - Carpeta public/listas del propio repositorio (fuentes.json + archivos .m3u/.m3u8 + series/películas)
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
    remoteAppSeries,
    localAppSeries,
    remoteSeriesBulk,
    localSeriesBulk,
    remoteAppMovies,
    localAppMovies,
    remoteMoviesBulk,
    localMoviesBulk,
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
    fetchLocalJsonOptional<FuentesRegistryJson>(`${LOCAL_LISTS}fuentes.json`),
    fetchJsonOptional<{ canales?: RepoChannelJson[] }>('canales-lite.json'),
    fetchJsonOptional<{ radios?: RepoChannelJson[] }>('radios-lite.json'),
    fetchJsonOptional<SeriesItem[] | { series?: SeriesItem[] }>('series.json'),
    APP_REPO_FULL
      ? fetchJsonOptional<SeriesItem[] | { series?: SeriesItem[] }>(
          'public/listas/series.json',
          APP_REPO_FULL,
          APP_REPO_BRANCH
        )
      : Promise.resolve(null),
    fetchLocalJsonOptional<SeriesItem[] | { series?: SeriesItem[] }>(`${LOCAL_LISTS}series.json`),
    APP_REPO_FULL
      ? fetchJsonOptional<SeriesItem[] | { series?: SeriesItem[] }>(
          'public/listas/series_catalogo.json',
          APP_REPO_FULL,
          APP_REPO_BRANCH
        )
      : Promise.resolve(null),
    fetchLocalJsonOptional<SeriesItem[] | { series?: SeriesItem[] }>(
      `${LOCAL_LISTS}series_catalogo.json`
    ),
    APP_REPO_FULL
      ? fetchJsonOptional<MovieItem[] | { movies?: MovieItem[] }>(
          'public/listas/peliculas.json',
          APP_REPO_FULL,
          APP_REPO_BRANCH
        )
      : Promise.resolve(null),
    fetchLocalJsonOptional<MovieItem[] | { movies?: MovieItem[] }>(`${LOCAL_LISTS}peliculas.json`),
    APP_REPO_FULL
      ? fetchJsonOptional<MovieItem[] | { movies?: MovieItem[] }>(
          'public/listas/peliculas_catalogo.json',
          APP_REPO_FULL,
          APP_REPO_BRANCH
        )
      : Promise.resolve(null),
    fetchLocalJsonOptional<MovieItem[] | { movies?: MovieItem[] }>(
      `${LOCAL_LISTS}peliculas_catalogo.json`
    ),
  ]);

  const extractSeries = (
    payload: SeriesItem[] | { series?: SeriesItem[] } | null
  ): SeriesItem[] => {
    if (!payload) return [];
    if (Array.isArray(payload)) return payload;
    return Array.isArray(payload.series) ? payload.series : [];
  };

  const extractMovies = (
    payload: MovieItem[] | { movies?: MovieItem[] } | null
  ): MovieItem[] => {
    if (!payload) return [];
    if (Array.isArray(payload)) return payload;
    return Array.isArray(payload.movies) ? payload.movies : [];
  };

  const mergedSeriesList: SeriesItem[] = [];
  const seenSeriesIds = new Set<string>();
  for (const ser of [
    ...extractSeries(remoteAppSeries),
    ...extractSeries(localAppSeries),
    ...extractSeries(remoteSeriesBulk),
    ...extractSeries(localSeriesBulk),
    ...extractSeries(remoteSeries),
  ]) {
    if (!ser?.id || !ser?.title || !Array.isArray(ser.seasons) || seenSeriesIds.has(ser.id)) {
      continue;
    }
    seenSeriesIds.add(ser.id);
    mergedSeriesList.push(ser);
  }
  const resolvedRemoteSeries: SeriesItem[] | null =
    mergedSeriesList.length > 0 ? mergedSeriesList : null;

  const mergedMoviesList: MovieItem[] = [];
  const seenMovieIds = new Set<string>();
  for (const mov of [
    ...extractMovies(remoteAppMovies),
    ...extractMovies(localAppMovies),
    ...extractMovies(remoteMoviesBulk),
    ...extractMovies(localMoviesBulk),
  ]) {
    if (!mov?.id || !mov?.title || !mov?.videoUrl || seenMovieIds.has(mov.id)) {
      continue;
    }
    seenMovieIds.add(mov.id);
    mergedMoviesList.push(mov);
  }
  const resolvedRemoteMovies: MovieItem[] | null =
    mergedMoviesList.length > 0 ? mergedMoviesList : null;

  const files = cicFilesRaw.sort(
    (a, b) => (FILE_PRIORITY[a.name] ?? 50) - (FILE_PRIORITY[b.name] ?? 50)
  );
  const lightFiles = files.filter((f) => f.name !== 'Lista_Base.m3u');
  const heavyBaseFiles = files.filter((f) => f.name === 'Lista_Base.m3u');

  // Combinar URLs declaradas en public/listas/fuentes.json (remoto de GitHub + local)
  const fuentesRegistry = remoteAppFuentes?.listas?.length
    ? remoteAppFuentes
    : localFuentes;
  const phase1ExternalUrls = new Map<string, string>();
  const phase2ExternalUrls = new Map<string, string>();
  phase1ExternalUrls.set(TDT_CHANNELS_URL, 'TDTChannels');
  if (Array.isArray(fuentesRegistry?.listas)) {
    for (const item of fuentesRegistry.listas) {
      if (item.activa === false) continue;
      const u = item.url?.trim();
      if (!u || (!u.startsWith('http://') && !u.startsWith('https://'))) continue;
      const label = item.nombre?.trim() || 'Lista externa';
      if (item.fase === 2) {
        if (!phase1ExternalUrls.has(u)) {
          phase2ExternalUrls.set(u, label);
        }
      } else {
        phase1ExternalUrls.set(u, label);
      }
    }
  }

  // Combinar archivos .m3u/.m3u8 de la carpeta public/listas y listas del repo de la app (priorizando ligeros en Fase 1)
  const appRepoAllFiles = [...appPublicFiles, ...appRootListFiles];
  const appRepoLightFiles = appRepoAllFiles.filter(
    (f) => !HEAVY_LIST_FILENAMES.has(f.name)
  );
  const appRepoHeavyFiles = appRepoAllFiles.filter((f) =>
    HEAVY_LIST_FILENAMES.has(f.name)
  );

  const localBundledFiles =
    typeof __LOCAL_LIST_FILES__ !== 'undefined' && Array.isArray(__LOCAL_LIST_FILES__)
      ? __LOCAL_LIST_FILES__
      : [];
  const localLightFiles = localBundledFiles.filter(
    (f) => !HEAVY_LIST_FILENAMES.has(f)
  );
  const localHeavyFiles = localBundledFiles.filter((f) =>
    HEAVY_LIST_FILENAMES.has(f)
  );

  // Descargar en paralelo listas ligeras, URLs Fase 1 de fuentes.json y archivos ligeros de public/listas
  const [lightM3uTexts, externalUrlTexts, appRepoM3uTexts, localRepoM3uTexts] =
    await Promise.all([
      Promise.all(
        lightFiles.map(async (file) => ({
          name: file.name,
          text: await fetchTextOptional(file.download_url),
        }))
      ),
      Promise.all(
        Array.from(phase1ExternalUrls.entries()).map(async ([url, label]) => ({
          label,
          text: await fetchTextOptional(url),
        }))
      ),
      Promise.all(
        appRepoLightFiles.map(async (file) => ({
          name: file.name,
          text: await fetchTextOptional(file.download_url),
        }))
      ),
      Promise.all(
        localLightFiles.map(async (fileName) => ({
          name: fileName,
          text: await fetchTextOptional(`${LOCAL_LISTS}${encodeURIComponent(fileName)}`),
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
  if (
    onPartialResult &&
    (allChannels.length > 0 || resolvedRemoteSeries || resolvedRemoteMovies)
  ) {
    onPartialResult([...allChannels], resolvedRemoteSeries, resolvedRemoteMovies);
  }

  // FASE 2 (Completa): procesar archivos grandes de forma secuencial para evitar picos de RAM en BoxTV de 1 GB
  const yieldFrame = () => new Promise<void>((resolve) => window.setTimeout(resolve, 24));
  const deviceMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const isLowRamDevice = typeof deviceMem === 'number' && deviceMem <= 1;
  const maxChannelBudget = isLowRamDevice ? 18000 : Infinity;

  const emitProgress = () => {
    if (
      onPartialResult &&
      (allChannels.length > 0 || resolvedRemoteSeries || resolvedRemoteMovies)
    ) {
      onPartialResult(allChannels.slice(), resolvedRemoteSeries, resolvedRemoteMovies);
    }
  };

  // 2a. Listas pesadas secuenciales (Lista_Base.m3u, iptv-org Global / URLs Fase 2)
  const heavySources: Array<{ name: string; url: string }> = [
    ...Array.from(phase2ExternalUrls.entries()).map(([url, label]) => ({
      name: label,
      url,
    })),
    ...heavyBaseFiles.map((f) => ({ name: f.name, url: f.download_url })),
    ...appRepoHeavyFiles.map((f) => ({ name: f.name, url: f.download_url })),
    ...localHeavyFiles.map((f) => ({
      name: f,
      url: `${LOCAL_LISTS}${encodeURIComponent(f)}`,
    })),
  ];
  for (const file of heavySources) {
    if (allChannels.length >= maxChannelBudget || !file.url) break;
    await yieldFrame();
    const text = await fetchTextOptional(file.url);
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
    series: resolvedRemoteSeries,
    movies: resolvedRemoteMovies,
    commitSha: combinedSha || `ts-${Date.now()}`,
    updated: true,
  };
}
