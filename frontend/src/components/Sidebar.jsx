import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Compass,
  PlusCircle,
  Settings,
  PenSquare,
  MoreHorizontal,
  Trash2,
  Sparkles,
  X,
} from "lucide-react";
import { BOTS } from "../mock/mock";
import { useChats } from "../lib/store";
import BotAvatar from "./BotAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const navItems = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/create", label: "Create bot", icon: PlusCircle },
];

export default function Sidebar({ onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { chats, deleteChat } = useChats();
  const officialBots = BOTS.filter((b) => b.official).slice(0, 7);

  const go = (path) => {
    navigate(path);
    onClose && onClose();
  };

  return (
    <aside className="bg-sidebar border-r border-sidebar flex flex-col h-full w-[272px]">
      {/* Brand */}
      <div className="flex items-center justify-between px-4 h-16 shrink-0">
        <button
          onClick={() => go("/")}
          className="flex items-center gap-2 group"
          aria-label="AgentAI home"
        >
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="w-[18px] h-[18px]" />
          </span>
          <span className="text-[20px] font-extrabold tracking-tight">
            Agent<span className="text-primary">AI</span>
          </span>
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-2 rounded-md hover-sidebar"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* New chat */}
      <div className="px-3">
        <button
          onClick={() => go("/")}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          <PenSquare className="w-[18px] h-[18px]" />
          New chat
        </button>
      </div>

      {/* Nav */}
      <nav className="px-2 mt-3 space-y-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground/80 hover-sidebar"
              }`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bots + recent */}
      <div className="flex-1 overflow-y-auto scroll-thin px-2 mt-4 pb-4">
        <p className="px-2 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Official bots
        </p>
        <div className="space-y-0.5">
          {officialBots.map((bot) => (
            <button
              key={bot.id}
              onClick={() => go(`/chat/new/${bot.id}`)}
              className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover-sidebar text-left"
            >
              <BotAvatar color={bot.color} initial={bot.initial} size={28} />
              <span className="text-sm font-medium truncate">{bot.name}</span>
            </button>
          ))}
        </div>

        {chats.length > 0 && (
          <>
            <p className="px-2 mt-5 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Recent
            </p>
            <div className="space-y-0.5">
              {chats.map((chat) => {
                const active = location.pathname === `/chat/${chat.id}`;
                return (
                  <div
                    key={chat.id}
                    className={`group flex items-center gap-2 px-2 py-1.5 rounded-lg ${
                      active ? "bg-accent" : "hover-sidebar"
                    }`}
                  >
                    <button
                      onClick={() => go(`/chat/${chat.id}`)}
                      className="flex items-center gap-2.5 flex-1 min-w-0 text-left"
                    >
                      <BotAvatar
                        color={chat.botColor}
                        initial={chat.botInitial}
                        size={24}
                      />
                      <span className="text-sm truncate">{chat.title}</span>
                    </button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-background/60">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => {
                            deleteChat(chat.id);
                            if (active) navigate("/");
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Delete chat
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-sidebar p-2">
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive ? "bg-accent text-accent-foreground" : "hover-sidebar"
            }`
          }
        >
          <Settings className="w-[18px] h-[18px]" />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
