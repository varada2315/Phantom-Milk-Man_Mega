import { useLogout } from "@/hooks/use-phantom-api";
import { LogOut, Milk } from "lucide-react";
import { USERNAME_KEY } from "@/lib/auth";

export function TopNav() {
  const logout = useLogout();
  const username = localStorage.getItem(USERNAME_KEY) || "Admin";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-6 w-full max-w-[1600px] mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-black flex items-center justify-center shadow-md">
            <Milk className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-display font-bold tracking-tight">
            <span className="text-foreground">Phantom</span>
            <span className="text-purple-500">: The Milk Man</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">System Online</span>
          </div>
          <div className="h-6 w-px bg-white/10 hidden md:block" />
          <span className="text-sm font-medium text-foreground hidden sm:block">
            {username}
          </span>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Disconnect</span>
          </button>
        </div>
      </div>
    </header>
  );
}
