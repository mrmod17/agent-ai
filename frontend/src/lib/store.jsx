import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const ChatContext = createContext(null);

const CHATS_KEY = "agentai_chats_v1";
const THEME_KEY = "agentai_theme";

function loadChats() {
  try {
    const raw = localStorage.getItem(CHATS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(loadChats);
  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_KEY) || "light"
  );

  useEffect(() => {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  const createChat = useCallback((bot, firstMessage) => {
    const id = uid();
    const chat = {
      id,
      botId: bot.id,
      botName: bot.name,
      botColor: bot.color,
      botInitial: bot.initial,
      botTagline: bot.tagline || "",
      botDescription: bot.description || "",
      title: firstMessage
        ? firstMessage.slice(0, 40)
        : `Chat with ${bot.name}`,
      messages: firstMessage
        ? [{ id: uid(), role: "user", content: firstMessage, ts: Date.now() }]
        : [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setChats((prev) => [chat, ...prev]);
    return chat;
  }, []);

  const addMessage = useCallback((chatId, message) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: [...c.messages, { id: uid(), ts: Date.now(), ...message }],
              title:
                c.messages.length === 0 && message.role === "user"
                  ? message.content.slice(0, 40)
                  : c.title,
              updatedAt: Date.now(),
            }
          : c
      )
    );
  }, []);

  const updateLastMessage = useCallback((chatId, content) => {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        const msgs = [...c.messages];
        if (msgs.length) msgs[msgs.length - 1] = { ...msgs[msgs.length - 1], content };
        return { ...c, messages: msgs, updatedAt: Date.now() };
      })
    );
  }, []);

  const deleteChat = useCallback((chatId) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
  }, []);

  const renameChat = useCallback((chatId, title) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title } : c))
    );
  }, []);

  const getChat = useCallback(
    (chatId) => chats.find((c) => c.id === chatId),
    [chats]
  );

  return (
    <ChatContext.Provider
      value={{
        chats,
        theme,
        toggleTheme,
        createChat,
        addMessage,
        updateLastMessage,
        deleteChat,
        renameChat,
        getChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChats() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChats must be used within ChatProvider");
  return ctx;
}
