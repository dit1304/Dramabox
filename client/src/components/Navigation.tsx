import { Link, useLocation } from "wouter";
import { Home, Flame, Trophy, Search, Tv } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { label: "For You", icon: Home, href: "/" },
    { label: "New Releases", icon: Flame, href: "/new" },
    { label: "Top Rated", icon: Trophy, href: "/rank" },
    { label: "Search", icon: Search, href: "/search" },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-white/5 md:hidden">
        <nav className="flex items-center justify-around p-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors min-w-[64px]",
              location === item.href 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}>
              <item.icon className={cn("w-5 h-5", location === item.href && "fill-current")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-card/30 backdrop-blur-xl">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              <Tv className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              DramaBox
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
              location === item.href 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-muted-foreground hover:text-white hover:bg-white/5"
            )}>
              <item.icon className={cn("w-5 h-5", location === item.href && "fill-current")} />
              <span className="font-medium">{item.label}</span>
              {location === item.href && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 animate-pulse" />
              )}
            </Link>
          ))}
        </nav>

        <div className="p-6">
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/10">
            <h4 className="font-bold text-sm text-white mb-1">Premium Access</h4>
            <p className="text-xs text-indigo-200/70 mb-3">Unlock all episodes in 4K quality.</p>
            <button className="w-full py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-indigo-50 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
