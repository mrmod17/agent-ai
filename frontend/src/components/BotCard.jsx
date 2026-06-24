import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, BadgeCheck } from "lucide-react";
import BotAvatar from "./BotAvatar";

export default function BotCard({ bot, compact = false }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/chat/new/${bot.id}`)}
      className="group text-left bg-card border border-border rounded-2xl p-4 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
    >
      <div className="flex items-start gap-3">
        <BotAvatar color={bot.color} initial={bot.initial} size={compact ? 40 : 48} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
              {bot.name}
            </h3>
            {bot.official && (
              <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground truncate">by {bot.by}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
        {bot.tagline}
      </p>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Users className="w-3.5 h-3.5" />
        {bot.monthlyUsers} monthly users
      </div>
    </button>
  );
}
