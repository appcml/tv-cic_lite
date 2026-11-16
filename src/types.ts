export type NavSection = 'home' | 'live' | 'series' | 'movies' | 'favorites' | 'settings';

export interface Channel {
  id: string;
  number: string;
  name: string;
  category: string;
  streamUrl: string;
  isHls: boolean;
  country: string;
  language: string;
  currentProgram: string;
  nextProgram: string;
  resolutionHint: string;
  logo?: string;
}

export interface CustomPlaylist {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
  addedAt: number;
  channelCount?: number;
  lastSyncedAt?: number;
  lastError?: string;
}

export interface SubtitleTrack {
  id: string;
  lang: string;
  label: string;
  url: string;
  format?: 'srt' | 'vtt';
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  durationLabel: string;
  synopsis: string;
  videoUrl: string;
  isHls: boolean;
  imdbId?: string;
  subtitleTracks?: SubtitleTrack[];
}

export interface Season {
  number: number;
  title: string;
  episodes: Episode[];
}

export interface SeriesItem {
  id: string;
  title: string;
  genre: string;
  year: number;
  ageRating: string;
  synopsis: string;
  image: string;
  language?: string;
  imdbId?: string;
  subtitleTracks?: SubtitleTrack[];
  seasons: Season[];
}

export interface MovieItem {
  id: string;
  title: string;
  genre: string;
  year: number;
  ageRating: string;
  durationLabel: string;
  synopsis: string;
  image: string;
  videoUrl: string;
  isHls: boolean;
  language?: string;
  imdbId?: string;
  subtitleTracks?: SubtitleTrack[];
}

export interface WatchProgressEntry {
  id: string;
  type: 'channel' | 'episode' | 'movie';
  title: string;
  subtitle: string;
  seconds: number;
  duration: number;
  updatedAt: number;
  seriesId?: string;
  episodeId?: string;
  movieId?: string;
  channelId?: string;
}

export type DefaultQuality = 'eco' | 'balanced' | 'auto';

export interface BoxSettings {
  liteMode: boolean;
  textScale: 'normal' | 'large';
  defaultQuality: DefaultQuality;
  lowBufferMode: boolean;
  autoplayNextEpisode: boolean;
  showRemoteBar: boolean;
}

export interface PlaybackTarget {
  type: 'channel' | 'episode' | 'movie';
  id: string;
  title: string;
  subtitle: string;
  streamUrl: string;
  isHls: boolean;
  imdbId?: string;
  language?: string;
  subtitleTracks?: SubtitleTrack[];
  channel?: Channel;
  series?: SeriesItem;
  episode?: Episode;
  seasonNumber?: number;
  episodeNumber?: number;
  movie?: MovieItem;
}

export interface SyncMetadata {
  lastCommitSha: string;
  lastCheckedAt: number;
  lastUpdatedAt: number;
  channelCount: number;
}
