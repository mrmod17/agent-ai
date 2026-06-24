import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wand2, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { BASE_MODELS } from "../mock/mock";
import { useChats } from "../lib/store";
import BotAvatar from "../components/BotAvatar";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const COLORS = [
  "#6B4EFF",
  "#EC4899",
  "#10A37F",
  "#F59E0B",
  "#0EA5E9",
  "#EF4444",
  "#8B5CF6",
  "#14B8A6",
];

export default function CreateBot() {
  const navigate = useNavigate();
  const { createChat, addMessage } = useChats();
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(BASE_MODELS[0]);
  const [color, setColor] = useState(COLORS[0]);

  const initial = (name.trim()[0] || "B").toUpperCase();

  const handleCreate = () => {
    if (!name.trim()) {
      toast.error("Please give your bot a name");
      return;
    }
    const bot = {
      id: "custom-" + name.trim().toLowerCase().replace(/\s+/g, "-"),
      name: name.trim(),
      tagline: tagline.trim() || "A custom bot built with AgentAI",
      description: prompt.trim() || "A custom bot built with AgentAI",
      color,
      initial,
      by: "you",
      official: false,
      category: "popular",
      intro: `Hi! I'm ${name.trim()}. ${tagline.trim() || "How can I help you today?"}`,
    };
    const chat = createChat(bot, null);
    addMessage(chat.id, { role: "assistant", content: bot.intro });
    toast.success(`${bot.name} created!`);
    navigate(`/chat/${chat.id}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-10">
      <div className="animate-fade-up">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Create a bot
        </h1>
        <p className="mt-1 text-muted-foreground">
          Build your own AI bot with a custom personality and base model.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Bot name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Recipe-Wizard"
              maxLength={40}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tagline">Tagline</Label>
            <Input
              id="tagline"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="A short description shown on the bot card"
              maxLength={80}
            />
          </div>

          <div className="space-y-2">
            <Label>Base model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {BASE_MODELS.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="prompt">System prompt</Label>
            <Textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={5}
              placeholder="Describe how your bot should behave. e.g. 'You are a friendly chef who suggests recipes based on ingredients the user has.'"
            />
          </div>

          <div className="space-y-2">
            <Label>Avatar color</Label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-9 h-9 rounded-full transition-transform ${
                    color === c ? "ring-2 ring-offset-2 ring-foreground scale-110" : "hover:scale-110"
                  }`}
                  style={{ background: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            <Wand2 className="w-[18px] h-[18px]" />
            Create bot
          </button>
        </div>

        {/* Live preview */}
        <div className="lg:col-span-1">
          <p className="text-sm font-semibold text-muted-foreground mb-3">Preview</p>
          <div className="bg-card border border-border rounded-2xl p-4 sticky top-4">
            <div className="flex items-start gap-3">
              <BotAvatar color={color} initial={initial} size={48} />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <h3 className="font-semibold truncate">
                    {name.trim() || "Your bot"}
                  </h3>
                  <BadgeCheck className="w-4 h-4 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">by you</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {tagline.trim() || "A custom bot built with AgentAI"}
            </p>
            <div className="mt-3 inline-flex items-center px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
              Powered by {model}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
