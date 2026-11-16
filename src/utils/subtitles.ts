import { Capacitor, CapacitorHttp } from '@capacitor/core';
import type { SubtitleTrack } from '../types';

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

function parseTimestamp(raw: string): number {
  const clean = raw.trim().replace(',', '.');
  const parts = clean.split(':');
  if (parts.length === 3) {
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    const s = Number(parts[2]);
    if (Number.isFinite(h) && Number.isFinite(m) && Number.isFinite(s)) {
      return h * 3600 + m * 60 + s;
    }
  } else if (parts.length === 2) {
    const m = Number(parts[0]);
    const s = Number(parts[1]);
    if (Number.isFinite(m) && Number.isFinite(s)) {
      return m * 60 + s;
    }
  }
  return NaN;
}

function cleanCueHtml(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\{\\an\d+\}/gi, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .trim();
}

export function parseSubtitleTextToCues(rawText: string): SubtitleCue[] {
  if (!rawText) return [];
  const normalized = rawText
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');

  const blocks = normalized.split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    // Saltar cabecera WEBVTT / NOTE / STYLE
    if (
      lines[0].startsWith('WEBVTT') ||
      lines[0].startsWith('NOTE') ||
      lines[0].startsWith('STYLE')
    ) {
      continue;
    }

    const timingIdx = lines.findIndex((l) => l.includes('-->'));
    if (timingIdx === -1) continue;

    const timingLine = lines[timingIdx];
    const [startRaw, endRest] = timingLine.split('-->');
    if (!startRaw || !endRest) continue;

    const endRaw = endRest.trim().split(/\s+/)[0] || '';
    const start = parseTimestamp(startRaw);
    const end = parseTimestamp(endRaw);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
      continue;
    }

    const text = cleanCueHtml(lines.slice(timingIdx + 1).join('\n'));
    if (!text) continue;

    cues.push({ start, end, text });
  }

  return cues;
}

export function findActiveSubtitleText(
  cues: SubtitleCue[],
  currentTimeSec: number,
  offsetSec = 0
): string {
  if (cues.length === 0) return '';
  const target = currentTimeSec + offsetSec;
  let lo = 0;
  let hi = cues.length - 1;

  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const cue = cues[mid];
    if (target < cue.start) {
      hi = mid - 1;
    } else if (target > cue.end) {
      lo = mid + 1;
    } else {
      return cue.text;
    }
  }
  return '';
}

async function fetchTextDirectOrNative(url: string): Promise<string> {
  try {
    const resp = await fetch(url, { cache: 'no-store' });
    if (resp.ok) {
      return await resp.text();
    }
  } catch {
    // Reintentar con CapacitorHttp en APK Android si hay bloqueo CORS
  }

  try {
    if (Capacitor.isNativePlatform() && url.startsWith('http')) {
      const nativeResp = await CapacitorHttp.get({
        url,
        responseType: 'text',
        connectTimeout: 10000,
        readTimeout: 12000,
      });
      if (nativeResp.status >= 200 && nativeResp.status < 300) {
        return typeof nativeResp.data === 'string'
          ? nativeResp.data
          : JSON.stringify(nativeResp.data ?? '');
      }
    }
  } catch {
    // Error de red
  }

  return '';
}

async function fetchJsonDirectOrNative<T>(url: string): Promise<T | null> {
  const txt = await fetchTextDirectOrNative(url);
  if (!txt) return null;
  try {
    return JSON.parse(txt) as T;
  } catch {
    return null;
  }
}

export async function loadSubtitleCues(url: string): Promise<SubtitleCue[]> {
  const text = await fetchTextDirectOrNative(url);
  return parseSubtitleTextToCues(text);
}

function cleanLookupTitle(rawTitle: string): string {
  return rawTitle
    .replace(/—.*$/g, '')
    .replace(/\(\d{4}\)/g, '')
    .replace(/\[[^\]]+\]/g, '')
    .replace(/\b(en español|latam|latino|castellano|24\/7|hd|1080p|720p|serie completa|completa)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const LANG_LABELS: Record<string, string> = {
  spa: 'Español',
  spl: 'Español (Latino)',
  es: 'Español',
  pob: 'Portugués (BR)',
  por: 'Portugués',
  eng: 'Inglés',
  en: 'Inglés',
  fre: 'Francés',
  fra: 'Francés',
  ita: 'Italiano',
};

function langPriority(lang: string): number {
  const l = lang.toLowerCase();
  if (l === 'spa' || l === 'spl' || l === 'es') return 0;
  if (l === 'pob' || l === 'por') return 1;
  if (l === 'eng' || l === 'en') return 2;
  return 3;
}

export async function searchExternalSubtitles(params: {
  imdbId?: string;
  title: string;
  type: 'movie' | 'series';
  season?: number;
  episode?: number;
}): Promise<SubtitleTrack[]> {
  let imdbId = params.imdbId?.trim() || '';

  if (!imdbId) {
    const clean = cleanLookupTitle(params.title);
    if (clean.length >= 2) {
      const catalogType = params.type === 'series' ? 'series' : 'movie';
      const searchUrl = `https://v3-cinemeta.strem.io/catalog/${catalogType}/top/search=${encodeURIComponent(clean)}.json`;
      const meta = await fetchJsonDirectOrNative<{
        metas?: Array<{ id?: string; imdb_id?: string }>;
      }>(searchUrl);
      imdbId = meta?.metas?.[0]?.imdb_id || meta?.metas?.[0]?.id || '';
    }
  }

  if (!imdbId || !imdbId.startsWith('tt')) {
    return [];
  }

  interface OpenSubEntry {
    id?: string;
    url?: string;
    lang?: string;
    subtitleFileName?: string;
  }

  const endpointIds: Array<{ kind: 'movie' | 'series'; target: string }> =
    params.type === 'series'
      ? [
          {
            kind: 'series',
            target: `${imdbId}:${params.season || 1}:${params.episode || 1}`,
          },
          { kind: 'movie', target: imdbId },
        ]
      : [{ kind: 'movie', target: imdbId }];

  let rawSubs: OpenSubEntry[] = [];
  for (const ep of endpointIds) {
    const data = await fetchJsonDirectOrNative<{ subtitles?: OpenSubEntry[] }>(
      `https://opensubtitles-v3.strem.io/subtitles/${ep.kind}/${encodeURIComponent(ep.target)}.json`
    );
    if (Array.isArray(data?.subtitles) && data.subtitles.length > 0) {
      rawSubs = data.subtitles;
      break;
    }
  }

  if (rawSubs.length === 0) return [];

  const filtered = rawSubs
    .filter((s) => s.url && s.lang)
    .sort((a, b) => langPriority(a.lang || '') - langPriority(b.lang || ''));

  const out: SubtitleTrack[] = [];
  const seenUrls = new Set<string>();
  const langCount = new Map<string, number>();

  for (const s of filtered) {
    const url = s.url!;
    const lang = (s.lang || 'und').toLowerCase();
    if (seenUrls.has(url)) continue;
    const countForLang = langCount.get(lang) || 0;
    if (countForLang >= 3) continue;
    if (langPriority(lang) > 2 && out.length >= 6) continue;

    seenUrls.add(url);
    langCount.set(lang, countForLang + 1);

    const baseLabel = LANG_LABELS[lang] || lang.toUpperCase();
    const versionSuffix = countForLang > 0 ? ` #${countForLang + 1}` : '';
    out.push({
      id: `os-${s.id || out.length}`,
      lang,
      label: `${baseLabel}${versionSuffix}`,
      url,
      format: 'srt',
    });

    if (out.length >= 9) break;
  }

  return out;
}
