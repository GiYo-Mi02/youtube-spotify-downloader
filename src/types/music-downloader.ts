export type Platform = "youtube" | "spotify" | null;

export type AudioFormat = "mp3" | "wav" | "flac";

export type AudioQuality = "128" | "192" | "256" | "320";

export type DownloadStatus =
  | "queued"
  | "downloading"
  | "completed"
  | "failed"
  | "paused";

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  thumbnail: string;
  selected: boolean;
}

export interface DownloadItem {
  id: string;
  track: Track;
  status: DownloadStatus;
  progress: number;
  format: AudioFormat;
  quality: AudioQuality;
  error?: string;
}

export interface PlaylistData {
  id: string;
  title: string;
  platform: Platform;
  thumbnail: string;
  trackCount: number;
  tracks: Track[];
}
