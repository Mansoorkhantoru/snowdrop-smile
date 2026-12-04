"use client";

import { useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { doctorProfile } from "@/data/snowdrop";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

const quickPrompts = [
  "Portable Water Flosser details?",
  "Appointment kaise book karein?",
  "Thread vs Water Floss?",
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes("flosser") || q.includes("water")) {
    return "Snowdrop Smile Portable Water Flosser Pakistan mein available hai. Yeh daily gumline aur interdental cleaning ke liye aasaan aur effective home-care device hai. Order ke liye aap WhatsApp (03019768289) par message kar sakte hain.";
  }
  if (q.includes("appointment") || q.includes("book") || q.includes("doctor") || q.includes("dr")) {
    return `Dr. Fatima Imran (BDS, FCPS OMFS) se appointment ya consultation ke liye WhatsApp (${doctorProfile.phone}) ya email (${doctorProfile.email}) par rabta karein.`;
  }
  if (q.includes("thread") || q.includes("difference")) {
    return "Water flosser pressurized water stream se gums aur braces/bridges ke darmiyan safai karta hai, jabke thread floss tight tooth contacts ke liye helpful hai — dono mil kar best oral hygiene dete hain.";
  }

  return "Assalam-o-Alaikum! Main Snowdrop Smile AI Assistant hoon. Aap Dr. Fatima Imran, appointment booking, ya Portable Water Flosser ke baare mein pooch sakte hain.";
}

export default function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Assalam-o-Alaikum! Main Snowdrop Smile AI Assistant hoon. Aapko dental care ya Portable Water Flosser ke baare mein kya maloomat chahiye?",
    },
  ]);

  const whatsappUrl = `https://wa.me/92${doctorProfile.phone.slice(1)}?text=${encodeURIComponent(
    "Assalam-o-Alaikum! I visited Snowdrop Smile website and want more details."
  )}`;

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      text: trimmed,
    };

    const botMsg: ChatMessage = {
      id: `${Date.now()}-bot`,
      role: "assistant",
      text: getBotReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* AI Chat Box */}
      {chatOpen && (
        <div className="w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-[370px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-sky-700 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">Snowdrop AI Chat</p>
                <p className="mt-1 text-[11px] text-sky-100">Instant Dental & Product Help</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close AI Chat"
              className="rounded-lg p-1 text-sky-100 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-sky-700 text-white"
                      : "border border-slate-200 bg-white text-slate-700 shadow-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 pt-2.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-700 transition hover:bg-sky-100"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Apna sawal likhein..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-sky-600"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-700 text-white transition hover:bg-sky-800"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Buttons Stack (Bottom Right) */}
      <div className="flex items-center gap-3 py-6">
        {/* AI Chat Button */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Chat with AI"
          className="flex items-center gap-2 rounded-full bg-sky-700 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-sky-800"
        >
          <Sparkles className="h-4 w-4" />
          <span>AI Chat</span>
        </button>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}