"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link2, Loader2, Music2, Youtube } from "lucide-react";
import { Platform } from "@/types/music-downloader";

interface UrlInputProps {
  onSubmit: (url: string, platform: Platform) => void;
  isLoading?: boolean;
}

export default function UrlInput({
  onSubmit,
  isLoading = false,
}: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const detectPlatform = (inputUrl: string): Platform => {
    if (
      inputUrl.includes("youtube.com") ||
      inputUrl.includes("youtu.be") ||
      inputUrl.includes("music.youtube.com")
    ) {
      return "youtube";
    }
    if (inputUrl.includes("spotify.com") || inputUrl.includes("open.spotify")) {
      return "spotify";
    }
    return null;
  };

  const validateUrl = (inputUrl: string): boolean => {
    const platform = detectPlatform(inputUrl);
    if (!platform) {
      setError("Please enter a valid YouTube or Spotify playlist URL");
      return false;
    }
    if (
      !inputUrl.includes("playlist") &&
      !inputUrl.includes("list=") &&
      !inputUrl.includes("album")
    ) {
      setError("Please enter a playlist or album URL");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = () => {
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }
    if (validateUrl(url)) {
      const platform = detectPlatform(url);
      onSubmit(url, platform);
    }
  };

  const detectedPlatform = detectPlatform(url);

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/30 border-border/50">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Link2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Paste Playlist URL</h2>
              <p className="text-sm text-muted-foreground">
                YouTube or Spotify playlist links supported
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Input
                placeholder="https://youtube.com/playlist?list=... or https://open.spotify.com/playlist/..."
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className="h-12 pl-12 bg-background/50 border-border/50 focus:border-primary"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                {detectedPlatform === "youtube" ? (
                  <Youtube className="h-5 w-5 text-red-500" />
                ) : detectedPlatform === "spotify" ? (
                  <Music2 className="h-5 w-5 text-green-500" />
                ) : (
                  <Link2 className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
            </div>
            <Button
              onClick={handleSubmit}
              disabled={isLoading || !url.trim()}
              className="h-12 px-8 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Load Playlist"
              )}
            </Button>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Youtube className="h-4 w-4 text-red-500" />
              <span>YouTube</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Music2 className="h-4 w-4 text-green-500" />
              <span>Spotify</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
