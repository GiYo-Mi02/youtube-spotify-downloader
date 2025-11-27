"use client";

import { useState, useCallback, useEffect } from "react";
import UrlInput from "./url-input";
import TrackList from "./track-list";
import DownloadQueue from "./download-queue";
import DownloadHistory from "./download-history";
import {
  Platform,
  Track,
  PlaylistData,
  DownloadItem,
  AudioFormat,
  AudioQuality,
} from "@/types/music-downloader";
import { Music2, Headphones } from "lucide-react";

// Mock data generator for demo purposes
const generateMockPlaylist = (
  url: string,
  platform: Platform
): PlaylistData => {
  const mockTracks: Track[] = [
    {
      id: "1",
      title: "Blinding Lights",
      artist: "The Weeknd",
      duration: "3:20",
      thumbnail:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80",
      selected: true,
    },
    {
      id: "2",
      title: "Shape of You",
      artist: "Ed Sheeran",
      duration: "3:53",
      thumbnail:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80",
      selected: true,
    },
    {
      id: "3",
      title: "Dance Monkey",
      artist: "Tones and I",
      duration: "3:29",
      thumbnail:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&q=80",
      selected: true,
    },
    {
      id: "4",
      title: "Someone You Loved",
      artist: "Lewis Capaldi",
      duration: "3:02",
      thumbnail:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&q=80",
      selected: true,
    },
    {
      id: "5",
      title: "Bad Guy",
      artist: "Billie Eilish",
      duration: "3:14",
      thumbnail:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80",
      selected: true,
    },
    {
      id: "6",
      title: "Watermelon Sugar",
      artist: "Harry Styles",
      duration: "2:54",
      thumbnail:
        "https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=100&q=80",
      selected: false,
    },
    {
      id: "7",
      title: "Levitating",
      artist: "Dua Lipa",
      duration: "3:23",
      thumbnail:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=100&q=80",
      selected: false,
    },
    {
      id: "8",
      title: "Stay",
      artist: "The Kid LAROI & Justin Bieber",
      duration: "2:21",
      thumbnail:
        "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=100&q=80",
      selected: false,
    },
    {
      id: "9",
      title: "Peaches",
      artist: "Justin Bieber",
      duration: "3:18",
      thumbnail:
        "https://images.unsplash.com/photo-1619983081563-430f63602796?w=100&q=80",
      selected: false,
    },
    {
      id: "10",
      title: "Save Your Tears",
      artist: "The Weeknd",
      duration: "3:35",
      thumbnail:
        "https://images.unsplash.com/photo-1446057032654-9d8885db76c6?w=100&q=80",
      selected: false,
    },
  ];

  return {
    id: "playlist-1",
    title:
      platform === "youtube"
        ? "Top Hits 2024 - YouTube Music"
        : "Today's Top Hits - Spotify",
    platform,
    thumbnail:
      "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=200&q=80",
    trackCount: mockTracks.length,
    tracks: mockTracks,
  };
};

export default function MusicDownloader() {
  const [isLoading, setIsLoading] = useState(false);
  const [playlist, setPlaylist] = useState<PlaylistData | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [history, setHistory] = useState<DownloadItem[]>([]);
  const [format, setFormat] = useState<AudioFormat>("mp3");
  const [quality, setQuality] = useState<AudioQuality>("320");

  const handleUrlSubmit = useCallback(
    async (url: string, platform: Platform) => {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const mockPlaylist = generateMockPlaylist(url, platform);
      setPlaylist(mockPlaylist);
      setTracks(mockPlaylist.tracks);
      setIsLoading(false);
    },
    []
  );

  const handleToggleTrack = useCallback((trackId: string) => {
    setTracks((prev) =>
      prev.map((t) => (t.id === trackId ? { ...t, selected: !t.selected } : t))
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setTracks((prev) => prev.map((t) => ({ ...t, selected: true })));
  }, []);

  const handleDeselectAll = useCallback(() => {
    setTracks((prev) => prev.map((t) => ({ ...t, selected: false })));
  }, []);

  const handleStartDownload = useCallback(() => {
    const selectedTracks = tracks.filter((t) => t.selected);
    const newDownloads: DownloadItem[] = selectedTracks.map((track) => ({
      id: `download-${track.id}-${Date.now()}`,
      track,
      status: "queued",
      progress: 0,
      format,
      quality,
    }));
    setDownloads((prev) => [...prev, ...newDownloads]);
  }, [tracks, format, quality]);

  // Simulate download progress
  useEffect(() => {
    const interval = setInterval(() => {
      setDownloads((prev) => {
        const updated = [...prev];
        let hasChanges = false;

        // Find first queued item and start downloading
        const queuedIndex = updated.findIndex((d) => d.status === "queued");
        if (queuedIndex !== -1) {
          const downloadingCount = updated.filter(
            (d) => d.status === "downloading"
          ).length;
          if (downloadingCount < 3) {
            updated[queuedIndex] = {
              ...updated[queuedIndex],
              status: "downloading",
            };
            hasChanges = true;
          }
        }

        // Update progress for downloading items
        updated.forEach((item, index) => {
          if (item.status === "downloading") {
            const newProgress = Math.min(item.progress + Math.random() * 15, 100);
            if (newProgress >= 100) {
              updated[index] = { ...item, status: "completed", progress: 100 };
              // Add to history
              setHistory((h) => [
                { ...item, status: "completed", progress: 100 },
                ...h,
              ]);
            } else {
              updated[index] = { ...item, progress: Math.round(newProgress) };
            }
            hasChanges = true;
          }
        });

        return hasChanges ? updated : prev;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const handlePause = useCallback((id: string) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "paused" } : d))
    );
  }, []);

  const handleResume = useCallback((id: string) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "downloading" } : d))
    );
  }, []);

  const handleCancel = useCallback((id: string) => {
    setDownloads((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const handleRetry = useCallback((id: string) => {
    setDownloads((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "queued", progress: 0, error: undefined } : d
      )
    );
  }, []);

  const handlePauseAll = useCallback(() => {
    setDownloads((prev) =>
      prev.map((d) =>
        d.status === "downloading" || d.status === "queued"
          ? { ...d, status: "paused" }
          : d
      )
    );
  }, []);

  const handleResumeAll = useCallback(() => {
    setDownloads((prev) =>
      prev.map((d) => (d.status === "paused" ? { ...d, status: "queued" } : d))
    );
  }, []);

  const handleCancelAll = useCallback(() => {
    setDownloads((prev) => prev.filter((d) => d.status === "completed"));
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const handleRedownload = useCallback(
    (item: DownloadItem) => {
      const newDownload: DownloadItem = {
        ...item,
        id: `download-${item.track.id}-${Date.now()}`,
        status: "queued",
        progress: 0,
      };
      setDownloads((prev) => [...prev, newDownload]);
    },
    []
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6 lg:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-purple-600">
                <Headphones className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  Bulk Music Downloader
                </h1>
                <p className="text-muted-foreground">
                  Download music from YouTube & Spotify playlists
                </p>
              </div>
            </div>

            {/* URL Input */}
            <UrlInput onSubmit={handleUrlSubmit} isLoading={isLoading} />

            {/* Track List */}
            {playlist && (
              <TrackList
                playlist={playlist}
                tracks={tracks}
                onToggleTrack={handleToggleTrack}
                onSelectAll={handleSelectAll}
                onDeselectAll={handleDeselectAll}
                format={format}
                quality={quality}
                onFormatChange={setFormat}
                onQualityChange={setQuality}
                onStartDownload={handleStartDownload}
              />
            )}

            {/* Download Queue */}
            <DownloadQueue
              downloads={downloads}
              onPause={handlePause}
              onResume={handleResume}
              onCancel={handleCancel}
              onRetry={handleRetry}
              onPauseAll={handlePauseAll}
              onResumeAll={handleResumeAll}
              onCancelAll={handleCancelAll}
            />
          </div>
        </div>

        {/* Sidebar - Download History */}
        <div className="hidden lg:block w-80 border-l border-border/50 p-6 bg-card/30">
          <DownloadHistory
            history={history}
            onClearHistory={handleClearHistory}
            onRedownload={handleRedownload}
          />
        </div>
      </div>
    </div>
  );
}
