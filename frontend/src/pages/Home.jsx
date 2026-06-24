import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUp, Sparkles, ArrowRight } from "lucide-react";
import { BOTS, SUGGESTED_PROMPTS } from "../mock/mock";
import { useChats } from "../lib/store";
import BotCard from "../components/BotCard";

export default function Home() {
  const navigate = useNavigate();
  const { createChat } = useChats();
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  const assistant = BOTS.find((b) => b.id === "agentai-assistant");
  const officialBots = BOTS.filter((b) => b.official);

  const start = (message) => {
    const content = (message ?? text).trim();
    if (!content) return;
    const chat = createChat(assistant, content);
    navigate(`/chat/${chat.id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      start();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16">
      {/* Hero */}
      <div className="text-center animate-fade-up">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          Every AI model, one place
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          What can I help you with?
        </h1>
        <p className="mt-3 text-muted-foreground md:text-lg">
          Chat with GPT-4o, Claude, Gemini and more — all from AgentAI.
        </p>
      </div>

      {/* Prompt box */}
      <div className="mt-8 animate-fade-up" style={{ animationDelay: "60ms" }}>
        <div className="bg-card border border-border rounded-3xl p-3 shadow-sm focus-within:border-primary/60 focus-within:shadow-lg focus-within:shadow-primary/5 transition-all">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="Ask anything..."
            className="w-full resize-none bg-transparent px-3 py-2 outline-none text-[15px] placeholder:text-muted-foreground"
          />
          <div className="flex items-center justify-between px-1">
            <span className="text-xs text-muted-foreground">
              Talking to <span className="font-medium text-foreground">Assistant</span>
            </span>
            <button
              onClick={() => start()}
              disabled={!text.trim()}
              className="grid place-items-center w-9 h-9 rounded-full bg-primary text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              aria-label="Send"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Suggested prompts */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {SUGGESTED_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => start(p)}
              className="text-sm px-3.5 py-1.5 rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Official bots */}
      <div className="mt-14">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Official bots</h2>
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-1.5 transition-all"
          >
            Explore all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {officialBots.slice(0, 6).map((bot) => (
            <BotCard key={bot.id} bot={bot} />
          ))}
        </div>
      </div>
    </div>
  );
}
