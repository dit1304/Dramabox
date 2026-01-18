import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useDramaChapters, useDramaPlayer } from "@/hooks/use-dramas";
import { EpisodeList, EpisodeListSkeleton } from "@/components/EpisodeList";
import { Button } from "@/components/ui/button";
import { ChevronLeft, SkipBack, SkipForward, AlertCircle, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Watch() {
  const params = useParams();
  const bookId = params.bookId;
  const [currentEpIndex, setCurrentEpIndex] = useState(0);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: chapters, isLoading: isLoadingChapters, error: chaptersError } = useDramaChapters(bookId || null);
  const { data: playerData, isLoading: isLoadingPlayer, error: playerError } = useDramaPlayer(bookId || null, currentEpIndex);

  // Auto-sort qualities if available
  const qualities = playerData?.qualities?.sort((a, b) => {
    const qa = typeof a.quality === 'number' ? a.quality : parseInt(a.quality as string) || 0;
    const qb = typeof b.quality === 'number' ? b.quality : parseInt(b.quality as string) || 0;
    return qb - qa;
  }) || [];

  const [selectedQuality, setSelectedQuality] = useState<string>("");

  // Update selected quality when new player data arrives
  useEffect(() => {
    if (qualities.length > 0) {
      // Find default or first
      const defaultQ = qualities.find(q => q.isDefault === 1) || qualities[0];
      setSelectedQuality(String(defaultQ.quality));
    }
  }, [playerData]);

  const activeVideoUrl = selectedQuality 
    ? qualities.find(q => String(q.quality) === selectedQuality)?.videoUrl 
    : playerData?.videoUrl;

  const handleNextEp = () => {
    if (chapters && currentEpIndex < chapters.length - 1) {
      setCurrentEpIndex(prev => prev + 1);
    }
  };

  const handlePrevEp = () => {
    if (currentEpIndex > 0) {
      setCurrentEpIndex(prev => prev - 1);
    }
  };

  if (!bookId) return <div>Invalid URL</div>;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span className="font-medium">Back to Browse</span>
        </Link>
      </header>

      <main className="pt-20 px-4 md:px-8 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[calc(100vh-120px)]">
          
          {/* Main Player Area */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              {isLoadingPlayer ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground animate-pulse">
                  <div className="w-16 h-16 border-4 border-white/10 border-t-primary rounded-full animate-spin mb-4" />
                  <p>Loading stream...</p>
                </div>
              ) : playerError ? (
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <Alert variant="destructive" className="max-w-md bg-destructive/10 border-destructive/20 text-white">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Playback Error</AlertTitle>
                    <AlertDescription>
                      {(playerError as Error).message || "Could not load video source."}
                    </AlertDescription>
                  </Alert>
                </div>
              ) : activeVideoUrl ? (
                <video 
                  key={activeVideoUrl}
                  src={activeVideoUrl}
                  controls 
                  autoPlay 
                  className="w-full h-full object-contain"
                  poster="https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1920&q=80"
                  onEnded={handleNextEp}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  No video source found.
                </div>
              )}
            </div>

            {/* Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card rounded-xl border border-white/5">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold font-display text-white">
                  Episode {currentEpIndex + 1}
                </h1>
                <div className="h-4 w-[1px] bg-white/10" />
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handlePrevEp}
                    disabled={currentEpIndex === 0}
                    className="hover:bg-white/10"
                  >
                    <SkipBack className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleNextEp}
                    disabled={!chapters || currentEpIndex === (chapters.length - 1)}
                    className="hover:bg-white/10"
                  >
                    <SkipForward className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {qualities.length > 0 && (
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-muted-foreground" />
                  <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                    <SelectTrigger className="w-[100px] bg-background/50 border-white/10 text-xs h-8">
                      <SelectValue placeholder="Quality" />
                    </SelectTrigger>
                    <SelectContent>
                      {qualities.map((q) => (
                        <SelectItem key={q.quality} value={String(q.quality)}>
                          {q.quality}p {q.isDefault === 1 && "(Auto)"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 text-sm text-primary-foreground/80">
              <span className="font-semibold text-primary mr-2">Tip:</span>
              Use the Next button to auto-play the subsequent episode.
            </div>
          </div>

          {/* Episode List Sidebar */}
          <div className="lg:h-full lg:overflow-hidden">
            {isLoadingChapters ? (
              <EpisodeListSkeleton />
            ) : chaptersError ? (
               <div className="p-4 text-red-400 border border-red-500/20 rounded-xl bg-red-500/5">
                 Failed to load episodes.
               </div>
            ) : (
              <EpisodeList 
                episodes={chapters || []} 
                currentEpIndex={currentEpIndex}
                onEpisodeClick={setCurrentEpIndex}
              />
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
