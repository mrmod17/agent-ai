import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowUp, BadgeCheck, Sparkles } from "lucide-react";
import { BOTS, generateMockResponse } from "../mock/mock";
import { useChats } from "../lib/store";
import BotAvatar from "../components/BotAvatar";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function MessageContent({ text }) {
  // split into code fences and normal text
  const parts = text.split(/```/);
  return (
    <div className="chat-prose">
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          const cleaned = part.replace(/^\w+\n/, "");
          return (
            <pre key={i}>
              <code>{cleaned}</code>
            </pre>
          );
        }
        return part.split("\n").map((line, j) => {
          if (!line.trim()) return null;
          if (line.trim().startsWith("\u2022")) {
            return (
              <p key={`${i}-${j}`} className="pl-3">
                {line}
              </p>
            );
          }
          return <p key={`${i}-${j}`}>{line}</p>;
        });
      })}
    </div>
  );
}

export default function Chat() {
  const { chatId, botId } = useParams();
  const navigate = useNavigate();
  const { chats, createChat, addMessage, updateLastMessage } = useChats();
  const handledRef = useRef(null);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const chat = chats.find((c) => c.id === chatId);
  const resolveBot = (c) => {
    if (!c) return null;
    const found = BOTS.find((b) => b.id === c.botId);
    if (found) return found;
    return {
      id: c.botId,
      name: c.botName,
      color: c.botColor,
      initial: c.botInitial,
      tagline: c.botTagline || "Custom bot",
      description: c.botDescription || "A custom bot built with AgentAI",
      official: false,
      category: "popular",
      intro: "",
    };
  };
  const bot = chat
    ? resolveBot(chat)
    : BOTS.find((b) => b.id === botId);

  // Handle "new chat" route
  useEffect(() => {
    if (botId && handledRef.current !== botId) {
      handledRef.current = botId;
      const b = BOTS.find((x) => x.id === botId);
      if (!b) {
        navigate("/");
        return;
      }
      const newChat = createChat(b, null);
      addMessage(newChat.id, { role: "assistant", content: b.intro });
      navigate(`/chat/${newChat.id}`, { replace: true });
    }
  }, [botId, createChat, addMessage, navigate]);

  // Auto-respond if a chat opens with only a user message (started from Home)
  useEffect(() => {
    if (
      chat &&
      chat.messages.length === 1 &&
      chat.messages[0].role === "user" &&
      handledRef.current !== chat.id
    ) {
      handledRef.current = chat.id;
      respond(chat.messages[0].content);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chat?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages?.length, typing]);

  const respond = async (userContent) => {
    if (!chat && !chatId) return;
    const id = chatId;
    const targetBot = bot;
    setTyping(true);
    await sleep(650);
    const full = generateMockResponse(targetBot, userContent);
    addMessage(id, { role: "assistant", content: "" });
    setTyping(false);
    const words = full.split(" ");
    let acc = "";
    for (let i = 0; i < words.length; i++) {
      acc += (i ? " " : "") + words[i];
      updateLastMessage(id, acc);
      await sleep(16);
    }
  };

  const handleSend = async () => {
    const content = input.trim();
    if (!content || typing || !chat) return;
    setInput("");
    addMessage(chat.id, { role: "user", content });
    await respond(content);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!bot) {
    return (
      <div className="h-full grid place-items-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  const messages = chat?.messages || [];

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="shrink-0 flex items-center gap-3 px-4 md:px-6 py-3 border-b border-border">
        <BotAvatar color={bot.color} initial={bot.initial} size={38} />
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <h2 className="font-semibold truncate">{bot.name}</h2>
            {bot.official && <BadgeCheck className="w-4 h-4 text-primary" />}
          </div>
          <p className="text-xs text-muted-foreground truncate">{bot.tagline}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-6">
          {messages.length === 0 && (
            <div className="text-center py-16">
              <BotAvatar
                color={bot.color}
                initial={bot.initial}
                size={64}
                className="mx-auto"
              />
              <h3 className="mt-4 text-xl font-bold">{bot.name}</h3>
              <p className="mt-1 text-muted-foreground max-w-md mx-auto">
                {bot.description}
              </p>
            </div>
          )}

          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="flex justify-end animate-fade-up">
                <div className="max-w-[85%] bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2.5 text-[15px] whitespace-pre-wrap">
                  {m.content}
                </div>
              </div>
            ) : (
              <div key={m.id} className="flex gap-3 animate-fade-up">
                <BotAvatar color={bot.color} initial={bot.initial} size={32} />
                <div className="max-w-[85%] text-[15px] pt-1">
                  <MessageContent text={m.content} />
                </div>
              </div>
            )
          )}

          {typing && (
            <div className="flex gap-3">
              <BotAvatar color={bot.color} initial={bot.initial} size={32} />
              <div className="flex items-center gap-1 pt-3">
                <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
                <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
                <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="shrink-0 px-4 md:px-6 pb-4 pt-2">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-3xl p-2.5 flex items-end gap-2 focus-within:border-primary/60 focus-within:shadow-lg focus-within:shadow-primary/5 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder={`Message ${bot.name}...`}
              className="flex-1 resize-none bg-transparent px-3 py-2 outline-none text-[15px] placeholder:text-muted-foreground max-h-40"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || typing}
              className="grid place-items-center w-9 h-9 rounded-full bg-primary text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              aria-label="Send message"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-[11px] text-muted-foreground mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            AgentAI prototype — responses are simulated
          </p>
        </div>
      </div>
    </div>
  );
}
