"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Music, Clock, CheckSquare, Square, Download } from "lucide-react";
import {
  Track,
  PlaylistData,
  AudioFormat,
  AudioQuality,
} from "@/types/music-downloader";

interface TrackListProps {
  playlist: PlaylistData;
  tracks: Track[];
  onToggleTrack: (trackId: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  format: AudioFormat;
  quality: AudioQuality;
  onFormatChange: (format: AudioFormat) => void;
  onQualityChange: (quality: AudioQuality) => void;
  onStartDownload: () => void;
}

export default function TrackList({
  playlist,
  tracks,
  onToggleTrack,
  onSelectAll,
  onDeselectAll,
  format,
  quality,
  onFormatChange,
  onQualityChange,
  onStartDownload,
}: TrackListProps) {
  const selectedCount = tracks.filter((t) => t.selected).length;
  const allSelected = selectedCount === tracks.length;

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50">
      <CardHeader className="pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={playlist.thumbnail}
                alt={playlist.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-primary">
                <Music className="h-3 w-3 text-primary-foreground" />
              </div>
            </div>
            <div>
              <CardTitle className="text-xl">{playlist.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {playlist.trackCount} tracks •{" "}
                {playlist.platform === "youtube" ? "YouTube" : "Spotify"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Select value={format} onValueChange={(v) => onFormatChange(v as AudioFormat)}>
              <SelectTrigger className="w-24 bg-background/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mp3">MP3</SelectItem>
                <SelectItem value="wav">WAV</SelectItem>
                <SelectItem value="flac">FLAC</SelectItem>
              </SelectContent>
            </Select>

            <Select value={quality} onValueChange={(v) => onQualityChange(v as AudioQuality)}>
              <SelectTrigger className="w-28 bg-background/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="128">128 kbps</SelectItem>
                <SelectItem value="192">192 kbps</SelectItem>
                <SelectItem value="256">256 kbps</SelectItem>
                <SelectItem value="320">320 kbps</SelectItem>
              </SelectContent>
            </Select>

            <Button
              onClick={onStartDownload}
              disabled={selectedCount === 0}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
            >
              <Download className="mr-2 h-4 w-4" />
              Download ({selectedCount})
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={allSelected ? onDeselectAll : onSelectAll}
              className="text-muted-foreground hover:text-foreground"
            >
              {allSelected ? (
                <>
                  <Square className="mr-2 h-4 w-4" />
                  Deselect All
                </>
              ) : (
                <>
                  <CheckSquare className="mr-2 h-4 w-4" />
                  Select All
                </>
              )}
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">
            {selectedCount} of {tracks.length} selected
          </span>
        </div>

        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-2">
            {tracks.map((track, index) => (
              <div
                key={track.id}
                onClick={() => onToggleTrack(track.id)}
                className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all ${
                  track.selected
                    ? "bg-primary/10 border border-primary/30"
                    : "bg-background/30 hover:bg-background/50 border border-transparent"
                }`}
              >
                <Checkbox
                  checked={track.selected}
                  onCheckedChange={() => onToggleTrack(track.id)}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <span className="text-sm text-muted-foreground w-8">
                  {index + 1}
                </span>
                <img
                  src={track.thumbnail}
                  alt={track.title}
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{track.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {track.artist}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {track.duration}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
