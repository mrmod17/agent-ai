// Mock data for AgentAI (Poe-style AI chat aggregator clone)
// NOTE: All data here is MOCKED for the frontend-only prototype.

export const BOTS = [
  {
    id: "agentai-assistant",
    name: "Assistant",
    handle: "@Assistant",
    tagline: "General-purpose assistant for any task",
    description:
      "A capable, friendly all-rounder built by AgentAI. Great for writing, analysis, brainstorming and everyday questions.",
    color: "#6B4EFF",
    initial: "A",
    by: "AgentAI",
    official: true,
    monthlyUsers: "48.2M",
    category: "official",
    intro:
      "Hi, I'm Assistant by AgentAI. Ask me anything \u2014 I can help with writing, coding, research, planning and more.",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    handle: "@GPT-4o",
    tagline: "OpenAI's fast multimodal flagship",
    description:
      "OpenAI's flagship model, optimized for speed and reasoning across text, vision and more.",
    color: "#10A37F",
    initial: "G",
    by: "OpenAI",
    official: true,
    monthlyUsers: "31.7M",
    category: "official",
    intro: "GPT-4o here. How can I help you today?",
  },
  {
    id: "claude-sonnet-4",
    name: "Claude-Sonnet-4",
    handle: "@Claude-Sonnet-4",
    tagline: "Anthropic's balanced reasoning model",
    description:
      "Anthropic's Claude, known for thoughtful, nuanced responses and long-context understanding.",
    color: "#D97757",
    initial: "C",
    by: "Anthropic",
    official: true,
    monthlyUsers: "27.4M",
    category: "official",
    intro: "Hello! I'm Claude. What would you like to explore together?",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini-2.5-Pro",
    handle: "@Gemini-2.5-Pro",
    tagline: "Google's most capable model",
    description:
      "Google DeepMind's Gemini, strong at multimodal reasoning and long context windows.",
    color: "#4285F4",
    initial: "G",
    by: "Google",
    official: true,
    monthlyUsers: "22.9M",
    category: "official",
    intro: "Hi there, Gemini here. Ask me anything.",
  },
  {
    id: "llama-3.1-405b",
    name: "Llama-3.1-405B",
    handle: "@Llama-3.1-405B",
    tagline: "Meta's open large language model",
    description:
      "Meta's largest open-weight model, great for reasoning, coding and creative tasks.",
    color: "#1877F2",
    initial: "L",
    by: "Meta",
    official: true,
    monthlyUsers: "12.1M",
    category: "official",
    intro: "Llama here, ready to assist. What's on your mind?",
  },
  {
    id: "grok-3",
    name: "Grok-3",
    handle: "@Grok-3",
    tagline: "xAI's witty real-time model",
    description: "xAI's model with a sense of humor and real-time knowledge.",
    color: "#111827",
    initial: "X",
    by: "xAI",
    official: true,
    monthlyUsers: "9.8M",
    category: "official",
    intro: "Grok here. Let's get into it \u2014 what do you need?",
  },
  {
    id: "imagine-art",
    name: "Imagine-Art",
    handle: "@Imagine-Art",
    tagline: "Generate stunning images from text",
    description:
      "Turn your imagination into images. Describe a scene and get high-quality art in seconds.",
    color: "#EC4899",
    initial: "I",
    by: "AgentAI",
    official: true,
    monthlyUsers: "18.3M",
    category: "image",
    intro:
      "Describe an image and I'll create it. Try: 'a neon city skyline at dusk, cinematic'.",
  },
  {
    id: "flux-pro",
    name: "FLUX-pro",
    handle: "@FLUX-pro",
    tagline: "Photoreal image generation",
    description: "State-of-the-art image generation with sharp, photoreal detail.",
    color: "#8B5CF6",
    initial: "F",
    by: "Black Forest Labs",
    official: true,
    monthlyUsers: "7.6M",
    category: "image",
    intro: "FLUX-pro ready. What image should I generate for you?",
  },
  {
    id: "web-search",
    name: "Web-Search",
    handle: "@Web-Search",
    tagline: "Answers with live web results",
    description:
      "Searches the web and summarizes the latest information with sources.",
    color: "#0EA5E9",
    initial: "W",
    by: "AgentAI",
    official: true,
    monthlyUsers: "14.2M",
    category: "official",
    intro: "Ask me anything and I'll search the web for fresh answers.",
  },
  {
    id: "code-mentor",
    name: "Code-Mentor",
    handle: "@Code-Mentor",
    tagline: "Your senior engineering pair",
    description:
      "Writes, reviews and explains code across languages. Great for debugging and architecture.",
    color: "#22C55E",
    initial: "C",
    by: "community",
    official: false,
    monthlyUsers: "3.4M",
    category: "popular",
    intro: "Code-Mentor here. Paste your code or describe the bug.",
  },
  {
    id: "study-buddy",
    name: "Study-Buddy",
    handle: "@Study-Buddy",
    tagline: "Explains anything, simply",
    description:
      "Breaks down hard topics into simple explanations with examples and quizzes.",
    color: "#F59E0B",
    initial: "S",
    by: "community",
    official: false,
    monthlyUsers: "5.1M",
    category: "popular",
    intro: "Hey! What are we learning today?",
  },
  {
    id: "travel-genie",
    name: "Travel-Genie",
    handle: "@Travel-Genie",
    tagline: "Plan trips in seconds",
    description: "Personalized itineraries, hidden gems and budget tips for any destination.",
    color: "#14B8A6",
    initial: "T",
    by: "community",
    official: false,
    monthlyUsers: "2.2M",
    category: "popular",
    intro: "Where would you like to go? I'll plan the perfect trip.",
  },
];

export const CATEGORIES = [
  { id: "official", label: "Official bots" },
  { id: "popular", label: "Popular community bots" },
  { id: "image", label: "Image generation" },
];

export const BASE_MODELS = [
  "GPT-4o",
  "Claude-Sonnet-4",
  "Gemini-2.5-Pro",
  "Llama-3.1-405B",
  "Grok-3",
];

export const SUGGESTED_PROMPTS = [
  "Write a polite email to reschedule a meeting",
  "Explain quantum computing like I'm 12",
  "Give me a 3-day itinerary for Tokyo",
  "Debug this Python function for me",
  "Brainstorm names for a coffee startup",
];

// --- Mock response generator -------------------------------------------------
const GENERIC = [
  "Great question! Here's how I'd think about it.\n\nFirst, let's break the problem into smaller pieces so it's easier to reason about. Then we can tackle each part step by step.\n\n1. Clarify the goal\n2. Gather what we know\n3. Work through the details\n\nWould you like me to go deeper on any of these?",
  "Absolutely \u2014 let me help with that.\n\nThe short answer is: it depends on a few factors, but here's a clear path forward. I'd start with the fundamentals, confirm the constraints, and then build up from there.\n\nLet me know if you'd like a more detailed walkthrough or an example.",
  "Here's a concise take:\n\n\u2022 It's a common situation and very solvable.\n\u2022 The key is to focus on the highest-impact step first.\n\u2022 From there, iterate quickly and adjust as you learn.\n\nWant me to turn this into a step-by-step plan?",
];

export function generateMockResponse(bot, userText) {
  if (!bot) return GENERIC[0];
  if (bot.category === "image") {
    return `Here's a generated concept based on your prompt: "${userText}".\n\n(In this prototype the image is simulated.) I focused on composition, lighting and mood to match your description. Tell me what to tweak \u2014 style, colors, or framing \u2014 and I'll regenerate.`;
  }
  if (bot.id === "code-mentor") {
    return `Let's look at it together.\n\n\u0060\u0060\u0060python\ndef solution(data):\n    # cleaned-up version\n    result = [x for x in data if x is not None]\n    return sorted(result)\n\u0060\u0060\u0060\n\nThe main issue was handling empty / None values before sorting. Want me to add tests or explain the time complexity?`;
  }
  if (bot.id === "web-search") {
    return `Here's what I found across recent sources for "${userText}":\n\n1. A high-level summary of the current state.\n2. Two or three notable, up-to-date details.\n3. Practical takeaways you can act on.\n\n(Sources are simulated in this prototype.) Want me to dig into any point?`;
  }
  const pick = GENERIC[Math.floor(Math.random() * GENERIC.length)];
  return pick;
}
