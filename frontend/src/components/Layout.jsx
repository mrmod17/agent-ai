import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Menu, Sparkles, Moon, Sun, Crown } from "lucide-react";
import Sidebar from "./Sidebar";
import { useChats } from "../lib/store";
import { Sheet, SheetContent } from "./ui/sheet";

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useChats();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-[272px] border-none">
          <Sidebar onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 shrink-0 flex items-center justify-between px-4 md:px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <button
              className="md:hidden p-2 -ml-2 rounded-md hover:bg-secondary"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              className="md:hidden flex items-center gap-1.5 font-extrabold"
              onClick={() => navigate("/")}
            >
              <span className="grid place-items-center w-7 h-7 rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="w-4 h-4" />
              </span>
              Agent<span className="text-primary -ml-1">AI</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>
            <button
              onClick={() => navigate("/settings")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Crown className="w-4 h-4" />
              Subscribe
            </button>
          </div>
        </header>

        <main className="flex-1 min-h-0 overflow-y-auto scroll-thin">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
