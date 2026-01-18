import { cn } from "@/lib/utils";
import { Play, Lock } from "lucide-react";
import type { Episode } from "@shared/schema";

interface EpisodeListProps {
  episodes: Episode[];
  currentEpIndex: number;
  onEpisodeClick: (index: number) => void;
}

export function EpisodeList({ episodes, currentEpIndex, onEpisodeClick }: EpisodeListProps) {
  return (
    <div className="flex flex-col h-full bg-card/30 rounded-xl border border-white/5 overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <h3 className="font-bold text-white flex items-center gap-2">
          Episodes
          <span className="text-xs font-normal text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
            {episodes.length}
          </span>
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-1 max-h-[500px] lg:max-h-[600px]">
        {episodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-muted-foreground text-sm">
            <Lock className="w-8 h-8 mb-2 opacity-20" />
            No episodes available
          </div>
        ) : (
          episodes.map((ep) => {
            const isActive = ep.chapterIndex === currentEpIndex;
            return (
              <button
                key={ep.chapterIndex}
                onClick={() => onEpisodeClick(ep.chapterIndex)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-left group",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "hover:bg-white/5 text-gray-400 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0",
                  isActive ? "bg-white/20 text-white" : "bg-white/5 group-hover:bg-white/10"
                )}>
                  {isActive ? <Play className="w-3 h-3 fill-current" /> : ep.chapterIndex + 1}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    Episode {ep.chapterIndex + 1}
                  </div>
                  {ep.title && (
                    <div className="text-xs opacity-60 truncate">{ep.title}</div>
                  )}
                </div>

                {!ep.free && !isActive && (
                  <Lock className="w-3 h-3 opacity-40 shrink-0" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export function EpisodeListSkeleton() {
  return (
    <div className="flex flex-col h-full bg-card/30 rounded-xl border border-white/5 overflow-hidden">
      <div className="p-4 border-b border-white/5">
        <div className="h-6 w-24 bg-white/10 rounded animate-pulse" />
      </div>
      <div className="p-2 space-y-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-14 w-full bg-white/5 rounded-lg animate-pulse" />
        ))}
      </div>
    </div>
  );
}
