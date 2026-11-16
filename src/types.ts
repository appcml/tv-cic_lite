export type NavSection = 'home' | 'live' | 'series' | 'favorites' | 'settings';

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

export interface Episode {
  id: string;
  number: number;
  title: string;
  durationLabel: string;
  synopsis: string;
  videoUrl: string;
  isHls: boolean;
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
  seasons: Season[];
}

export interface WatchProgressEntry {
  id: string;
  type: 'channel' | 'episode';
  title: string;
  subtitle: string;
  seconds: number;
  duration: number;
  updatedAt: number;
  seriesId?: string;
  episodeId?: string;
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
  type: 'channel' | 'episode';
  id: string;
  title: string;
  subtitle: string;
  streamUrl: string;
  isHls: boolean;
  channel?: Channel;
  series?: SeriesItem;
  episode?: Episode;
  seasonNumber?: number;
}

export interface SyncMetadata {
  lastCommitSha: string;
  lastCheckedAt: number;
  lastUpdatedAt: number;
  channelCount: number;
}
