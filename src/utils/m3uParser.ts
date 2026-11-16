import type { Channel } from '../types';

function extractAttr(line: string, attr: string): string {
  const token = `${attr}="`;
  const start = line.indexOf(token);
  if (start === -1) return '';
  const valStart = start + token.length;
  const end = line.indexOf('"', valStart);
  if (end === -1) return '';
  return line.slice(valStart, end).trim();
}

export function isHlsStream(url: string): boolean {
  const qIdx = url.indexOf('?');
  const clean = (qIdx === -1 ? url : url.slice(0, qIdx)).toLowerCase();
  if (clean.endsWith('.mp4') || clean.endsWith('.mp3') || clean.endsWith('.aac')) {
    return false;
  }
  return (
    clean.endsWith('.m3u8') ||
    clean.includes('/hls/') ||
    clean.includes('.m3u8') ||
    clean.includes('jmp2.uk/')
  );
}

const GROUP_TRANSLATIONS: Record<string, string> = {
  news: 'Noticias',
  noticias: 'Noticias',
  sports: 'Deportes',
  sport: 'Deportes',
  deportes: 'Deportes',
  movies: 'Cine y Series',
  movie: 'Cine y Series',
  cinema: 'Cine y Series',
  cine: 'Cine y Series',
  series: 'Cine y Series',
  kids: 'Infantil',
  children: 'Infantil',
  animation: 'Infantil',
  infantil: 'Infantil',
  music: 'Música',
  musica: 'Música',
  música: 'Música',
  documentary: 'Ciencia y Cultura',
  science: 'Ciencia y Cultura',
  culture: 'Ciencia y Cultura',
  education: 'Ciencia y Cultura',
  entertainment: 'Entretenimiento',
  entretenimiento: 'Entretenimiento',
  general: 'General',
  generalistas: 'General',
  informativos: 'Noticias',
  infantiles: 'Infantil',
  family: 'Familiar',
  comedy: 'Entretenimiento',
  religious: 'Religión',
  shop: 'Compras',
  business: 'Economía',
  cooking: 'Estilo de Vida',
  lifestyle: 'Estilo de Vida',
  travel: 'Estilo de Vida',
  weather: 'Noticias',
  classic: 'Cine y Series',
  auto: 'Deportes',
  public: 'General',
  legislative: 'Noticias',
  outdoor: 'Deportes',
  relax: 'Música',
};

export function classifyChannelCategory(
  rawGroup: string,
  channelName: string,
  sourceHint = ''
): string {
  const primaryGroup = rawGroup.split(';')[0].trim();
  const groupLower = primaryGroup.toLowerCase();

  if (groupLower && groupLower !== 'undefined') {
    const direct = GROUP_TRANSLATIONS[groupLower];
    if (direct) return direct;
  }

  const hintLower = sourceHint.toLowerCase();
  if (hintLower.includes('radio')) return 'Radio y Música';
  if (hintLower.includes('musica') || hintLower.includes('música')) return 'Música';

  const text = `${groupLower} ${channelName.toLowerCase()}`;

  if (
    text.includes('noticia') ||
    text.includes('news') ||
    text.includes('24h') ||
    text.includes('24 horas') ||
    text.includes('informati') ||
    text.includes('cnn') ||
    text.includes('dw ') ||
    text.includes('france 24') ||
    text.includes('euronews') ||
    text.includes('telesur') ||
    text.includes('rtve')
  ) {
    return 'Noticias';
  }

  if (
    text.includes('deporte') ||
    text.includes('sport') ||
    text.includes('fútbol') ||
    text.includes('futbol') ||
    text.includes('gol') ||
    text.includes('espn') ||
    text.includes('fox sports') ||
    text.includes('red bull') ||
    text.includes('motor') ||
    text.includes('racing') ||
    text.includes('tennis') ||
    text.includes('nba')
  ) {
    return 'Deportes';
  }

  if (
    text.includes('infantil') ||
    text.includes('kids') ||
    text.includes('niño') ||
    text.includes('cartoon') ||
    text.includes('animac') ||
    text.includes('anime') ||
    text.includes('disney') ||
    text.includes('clan') ||
    text.includes('boing')
  ) {
    return 'Infantil';
  }

  if (
    text.includes('cine') ||
    text.includes('movie') ||
    text.includes('pelicula') ||
    text.includes('película') ||
    text.includes('film') ||
    text.includes('cinema') ||
    text.includes('action') ||
    text.includes('acción') ||
    text.includes('terror') ||
    text.includes('comedy') ||
    text.includes('comedia') ||
    text.includes('serie') ||
    text.includes('novela')
  ) {
    return 'Cine y Series';
  }

  if (
    text.includes('ciencia') ||
    text.includes('documenta') ||
    text.includes('cultura') ||
    text.includes('historia') ||
    text.includes('nature') ||
    text.includes('nasa') ||
    text.includes('educa') ||
    text.includes('science') ||
    text.includes('discovery') ||
    text.includes('natgeo')
  ) {
    return 'Ciencia y Cultura';
  }

  if (
    text.includes('música') ||
    text.includes('musica') ||
    text.includes('music') ||
    text.includes('mtv') ||
    text.includes('radio') ||
    text.includes('hits') ||
    text.includes('rock') ||
    text.includes('pop') ||
    text.includes('fm')
  ) {
    return 'Música';
  }

  if (
    text.includes('entretenimiento') ||
    text.includes('entertainment') ||
    text.includes('variedad') ||
    text.includes('lifestyle') ||
    text.includes('reality')
  ) {
    return 'Entretenimiento';
  }

  if (hintLower.includes('mexic')) return 'México';
  if (hintLower.includes('peru')) return 'Perú';

  if (primaryGroup && groupLower !== 'undefined') {
    return primaryGroup;
  }

  return 'General';
}

export function parseM3UContent(
  content: string,
  idPrefix: string,
  startNumber = 1,
  sourceHint = ''
): Channel[] {
  const channels: Channel[] = [];
  let pendingName = '';
  let pendingGroup = '';
  let pendingLang = '';
  let pendingCountry = '';
  let pendingLogo = '';
  let hasPendingMeta = false;
  let index = startNumber;

  let pos = 0;
  const len = content.length;

  while (pos < len) {
    let nextNewline = content.indexOf('\n', pos);
    if (nextNewline === -1) nextNewline = len;

    const raw = content.slice(pos, nextNewline).trim();
    pos = nextNewline + 1;

    if (!raw) continue;

    if (raw.startsWith('#EXTINF:')) {
      const commaIdx = raw.lastIndexOf(',');
      pendingName =
        commaIdx !== -1
          ? raw.slice(commaIdx + 1).trim() || `Canal ${index}`
          : `Canal ${index}`;
      pendingGroup = extractAttr(raw, 'group-title');
      pendingLang = extractAttr(raw, 'tvg-language') || 'Español';
      pendingCountry = extractAttr(raw, 'tvg-country') || 'TV';
      pendingLogo = extractAttr(raw, 'tvg-logo') || extractAttr(raw, 'logo');
      hasPendingMeta = true;
      continue;
    }

    if (raw.charCodeAt(0) === 35) {
      continue;
    }

    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      const name = hasPendingMeta ? pendingName : `Canal ${index}`;
      // Omitir líneas promocionales de índices M3U externos
      if (name.toLowerCase().includes('listas en m3u')) {
        hasPendingMeta = false;
        continue;
      }

      const category = classifyChannelCategory(
        hasPendingMeta ? pendingGroup : '',
        name,
        sourceHint
      );

      channels.push({
        id: `${idPrefix}-${index}`,
        number: String(index).padStart(2, '0'),
        name,
        category,
        streamUrl: raw,
        isHls: isHlsStream(raw),
        country: hasPendingMeta ? pendingCountry : 'TV',
        language: hasPendingMeta ? pendingLang : 'Español',
        currentProgram: `En emisión · ${category}`,
        nextProgram: 'Programación continua',
        resolutionHint: isHlsStream(raw) ? 'Adaptativa' : 'Directa',
        logo: hasPendingMeta && pendingLogo ? pendingLogo : undefined,
      });

      index += 1;
      hasPendingMeta = false;
    }
  }

  return channels;
}
