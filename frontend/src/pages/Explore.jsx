import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { BOTS, CATEGORIES } from "../mock/mock";
import BotCard from "../components/BotCard";

export default function Explore() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BOTS;
    return BOTS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.by.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
      <div className="animate-fade-up">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Explore bots
        </h1>
        <p className="mt-1 text-muted-foreground">
          Discover {BOTS.length}+ AI bots powered by the world's best models.
        </p>

        {/* Search */}
        <div className="mt-5 relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bots..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-border bg-card outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {query.trim() ? (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground mb-4">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((bot) => (
              <BotCard key={bot.id} bot={bot} />
            ))}
          </div>
        </div>
      ) : (
        CATEGORIES.map((cat) => {
          const bots = BOTS.filter((b) => b.category === cat.id);
          if (!bots.length) return null;
          return (
            <section key={cat.id} className="mt-10">
              <h2 className="text-lg font-bold mb-4">{cat.label}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {bots.map((bot) => (
                  <BotCard key={bot.id} bot={bot} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
