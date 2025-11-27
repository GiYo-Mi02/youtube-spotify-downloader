"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, Download, Trash2, FileAudio } from "lucide-react";
import { DownloadItem } from "@/types/music-downloader";

interface DownloadHistoryProps {
  history: DownloadItem[];
  onClearHistory: () => void;
  onRedownload: (item: DownloadItem) => void;
}

export default function DownloadHistory({
  history,
  onClearHistory,
  onRedownload,
}: DownloadHistoryProps) {
  const completedDownloads = history.filter((h) => h.status === "completed");

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50 h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Download History</CardTitle>
          </div>
          {completedDownloads.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearHistory}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {completedDownloads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <FileAudio className="h-12 w-12 text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">No downloads yet</p>
            <p className="text-xs text-muted-foreground/70">
              Your completed downloads will appear here
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[400px]">
            <div className="space-y-2">
              {completedDownloads.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-background/30 hover:bg-background/50 transition-colors"
                >
                  <img
                    src={item.track.thumbnail}
                    alt={item.track.title}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.track.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.format.toUpperCase()} • {item.quality}kbps
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onRedownload(item)}
                    className="h-8 w-8 shrink-0"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
