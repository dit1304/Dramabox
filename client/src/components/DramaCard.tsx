import { Link } from "wouter";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import type { Drama } from "@shared/schema";

interface DramaCardProps {
  drama: Drama;
  index?: number;
}

export function DramaCard({ drama, index = 0 }: DramaCardProps) {
  // Extract ID reliably
  const id = drama.bookId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/watch/${id}`} className="group relative block w-full aspect-[2/3] rounded-xl overflow-hidden bg-card border border-white/5 shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
        {/* Image Container */}
        <div className="absolute inset-0">
          <img 
            src={drama.cover} 
            alt={drama.bookName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          
          {/* Hover Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-lg transform scale-50 group-hover:scale-100 transition-all duration-300">
              <Play className="w-5 h-5 text-white ml-1 fill-white" />
            </div>
          </div>
        </div>

        {/* Content Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-bold text-white text-lg leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {drama.bookName}
          </h3>
          <div className="flex items-center gap-2 text-xs text-gray-300">
            {drama.chapterCount ? (
              <span className="px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                {drama.chapterCount} Eps
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                Series
              </span>
            )}
            {drama.intro && (
               <span className="line-clamp-1 opacity-70">{drama.intro}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function DramaCardSkeleton() {
  return (
    <div className="w-full aspect-[2/3] rounded-xl bg-card animate-pulse border border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-shimmer" />
    </div>
  );
}
