import { useEffect } from "react";
import { useLocation } from "wouter";
import { useDramas, useSearchDramas } from "@/hooks/use-dramas";
import { DramaCard, DramaCardSkeleton } from "@/components/DramaCard";
import { Sidebar } from "@/components/Navigation";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce"; // We'll create this utility inside this file for simplicity or use a package? No, let's just make it inline or use state carefully.
import { useState } from "react";

// Inline debounce hook for simplicity since we can't create extra files easily
function useDebounceValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

interface BrowseProps {
  mode: "foryou" | "new" | "rank" | "search";
}

export default function Browse({ mode }: BrowseProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounceValue(searchQuery, 500);

  // Decide which hook to use
  const isSearch = mode === "search";
  
  // Conditionally fetch based on mode
  const { data: browseData, isLoading: isLoadingBrowse, error: browseError } = useDramas(
    mode as any, 
    1 // page 1 for now
  );

  const { data: searchData, isLoading: isLoadingSearch, error: searchError } = useSearchDramas(
    debouncedSearch,
    1
  );

  // Derived state
  const isLoading = isSearch ? (debouncedSearch && isLoadingSearch) : isLoadingBrowse;
  const error = isSearch ? searchError : browseError;
  const list = isSearch ? (searchData?.list || []) : (browseData?.list || []);

  const getTitle = () => {
    switch (mode) {
      case "foryou": return "Recommended For You";
      case "new": return "New Releases";
      case "rank": return "Top Rated";
      case "search": return "Search Library";
      default: return "Browse";
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 pb-24 md:pb-12">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-display font-bold text-white">{getTitle()}</h1>
          
          {isSearch && (
            <div className="relative w-full max-w-md ml-4">
              <Input
                type="search"
                placeholder="Search dramas, actors..."
                className="bg-secondary/50 border-white/10 focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className="p-6">
          {error ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-destructive mb-2 font-semibold">Something went wrong</div>
              <p className="text-muted-foreground text-sm max-w-md">
                {(error as Error).message || "Failed to load content. Please check your connection."}
              </p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <DramaCardSkeleton key={i} />
              ))}
            </div>
          ) : list.length === 0 && !isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
              {isSearch && !debouncedSearch ? (
                <>Type something to start searching...</>
              ) : (
                <>No dramas found.</>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 animate-in fade-in duration-500">
              {list.map((drama, idx) => (
                <DramaCard key={drama.bookId} drama={drama} index={idx} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
