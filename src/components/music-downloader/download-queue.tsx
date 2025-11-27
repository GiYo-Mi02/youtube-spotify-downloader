"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Download,
  Pause,
  Play,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  RotateCcw,
  PauseCircle,
  PlayCircle,
  XCircle,
} from "lucide-react";
import { DownloadItem, DownloadStatus } from "@/types/music-downloader";

interface DownloadQueueProps {
  downloads: DownloadItem[];
  onPause: (id: string) => void;
  onResume: (id: string) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onPauseAll: () => void;
  onResumeAll: () => void;
  onCancelAll: () => void;
}

const statusConfig: Record<
  DownloadStatus,
  { icon: React.ReactNode; color: string; label: string }
> = {
  queued: {
    icon: <Clock className="h-4 w-4" />,
    color: "text-muted-foreground",
    label: "Queued",
  },
  downloading: {
    icon: <Loader2 className="h-4 w-4 animate-spin" />,
    color: "text-blue-500",
    label: "Downloading",
  },
  completed: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    color: "text-green-500",
    label: "Completed",
  },
  failed: {
    icon: <AlertCircle className="h-4 w-4" />,
    color: "text-destructive",
    label: "Failed",
  },
  paused: {
    icon: <Pause className="h-4 w-4" />,
    color: "text-yellow-500",
    label: "Paused",
  },
};

export default function DownloadQueue({
  downloads,
  onPause,
  onResume,
  onCancel,
  onRetry,
  onPauseAll,
  onResumeAll,
  onCancelAll,
}: DownloadQueueProps) {
  const completedCount = downloads.filter((d) => d.status === "completed").length;
  const failedCount = downloads.filter((d) => d.status === "failed").length;
  const activeCount = downloads.filter(
    (d) => d.status === "downloading" || d.status === "queued"
  ).length;

  if (downloads.length === 0) {
    return null;
  }

  return (
    <Card className="bg-gradient-to-br from-card to-secondary/20 border-border/50">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Download className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Download Queue</CardTitle>
              <p className="text-sm text-muted-foreground">
                {completedCount} completed • {activeCount} active
                {failedCount > 0 && ` • ${failedCount} failed`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onPauseAll}
              disabled={activeCount === 0}
              className="border-border/50"
            >
              <PauseCircle className="mr-2 h-4 w-4" />
              Pause All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onResumeAll}
              className="border-border/50"
            >
              <PlayCircle className="mr-2 h-4 w-4" />
              Resume All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onCancelAll}
              className="border-destructive/50 text-destructive hover:bg-destructive/10"
            >
              <XCircle className="mr-2 h-4 w-4" />
              Cancel All
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {downloads.map((item) => {
              const status = statusConfig[item.status];
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-background/30 border border-border/30"
                >
                  <img
                    src={item.track.thumbnail}
                    alt={item.track.title}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium truncate pr-4">
                        {item.track.title}
                      </p>
                      <div className={`flex items-center gap-1.5 ${status.color}`}>
                        {status.icon}
                        <span className="text-xs">{status.label}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-2">
                      {item.track.artist} • {item.format.toUpperCase()} •{" "}
                      {item.quality}kbps
                    </p>
                    {(item.status === "downloading" ||
                      item.status === "paused") && (
                      <div className="flex items-center gap-3">
                        <Progress value={item.progress} className="h-1.5 flex-1" />
                        <span className="text-xs text-muted-foreground w-10">
                          {item.progress}%
                        </span>
                      </div>
                    )}
                    {item.status === "failed" && item.error && (
                      <p className="text-xs text-destructive">{item.error}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {item.status === "downloading" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onPause(item.id)}
                        className="h-8 w-8"
                      >
                        <Pause className="h-4 w-4" />
                      </Button>
                    )}
                    {item.status === "paused" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onResume(item.id)}
                        className="h-8 w-8"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    )}
                    {item.status === "failed" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRetry(item.id)}
                        className="h-8 w-8"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    )}
                    {item.status !== "completed" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onCancel(item.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
