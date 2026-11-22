"use client";

import { useEffect, useRef, useState } from "react";
import { useV2 } from "./V2Provider";

/*
 * Upsell chat bot (#upsellBot) of web_digital_v2.html: BOT_FLOWS, toggleBot, showBotFlow, addBotMsg,
 * addBotChips, sendBotMessage, the 25 s auto-open and the scroll prompts, with the same texts and timings.
 * Messages are React state instead of DOM appends. Bot texts contain markup (<span class='bot-highlight'>)
 * and are rendered as HTML like before; what the visitor types is rendered as plain text.
 */

type Flow = { text: string; chips?: string[] }[];
const BOT_FLOWS: Record<string, Flow> = {
  default: [
    {
      text: "👋 Hi! I'm ORIGENNT's digital assistant. Looking to build something? Here's what's popular right now:",
      chips: ["I need a website", "Tell me about AI automation", "What's your pricing?", "I have a large project"],
    },
  ],
  pricing: [
    {
      text: "Great choice! Our tiers start at <span class='bot-highlight'>₹15,000</span> and go up to enterprise custom. Here's a quick overview:",
      chips: ["Super Saver ₹15,000", "Growth ₹1,20,000", "Plus ₹2,50,000", "Enterprise Custom"],
    },
  ],
  website: [
    {
      text: "Excellent! We build everything from landing pages to SaaS platforms. What stage is your business at?",
      chips: ["Just starting out", "Growing — need more features", "Corporate / multi-city", "E-Commerce store"],
    },
  ],
  ai: [
    {
      text: "Our AI automation suite is a game-changer 🤖 We can automate your WhatsApp leads, invoices, social media, and KPI reporting. Which interests you most?",
      chips: [
        "WhatsApp CRM automation",
        "Invoice & payment tracking",
        "Social media auto-posting",
        "AI Voice Calling Agent",
      ],
    },
  ],
  large: [
    {
      text: "Perfect. Enterprise projects get a dedicated PM, SLA-backed support, and weekly strategy calls. What kind of platform are you building?",
      chips: ["SaaS Platform", "Multi-vendor Marketplace", "ERP Integration", "AI Ecosystem"],
    },
  ],
  cta: [
    {
      text: "Ready to move forward? 🚀 Our team responds within 4 hours. Click below to send your brief:",
      chips: ["📋 Start My Project →", "📄 Download Brochure", "📞 Book a Call"],
    },
  ],
};

type Item =
  | { id: number; kind: "msg"; type: "bot" | "user"; text: string; html: boolean }
  | { id: number; kind: "chips"; chips: string[] | null };

export default function UpsellBot() {
  const { openEnquiry, openBrochure } = useV2();
  const [botOpen, setBotOpen] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [input, setInput] = useState("");
  const state = useRef({ botOpen: false, botInit: false, nextId: 0 });
  const msgs = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const addBotMsg = (text: string, type: "bot" | "user", html = true) =>
    setItems((m) => [...m, { id: state.current.nextId++, kind: "msg", type, text, html }]);
  const addBotChips = (chips: string[]) =>
    setItems((m) => [...m, { id: state.current.nextId++, kind: "chips", chips }]);

  const showBotFlow = (key: string) => {
    const flow = BOT_FLOWS[key] || BOT_FLOWS.default!;
    flow.forEach((msg, i) => {
      later(() => {
        addBotMsg(msg.text, "bot");
        if (msg.chips) addBotChips(msg.chips);
      }, i * 600);
    });
  };

  const toggleBot = () => {
    const s = state.current;
    s.botOpen = !s.botOpen;
    setBotOpen(s.botOpen);
    setToggled(true);
    if (s.botOpen && !s.botInit) {
      s.botInit = true;
      later(() => showBotFlow("default"), 300);
    }
  };
  const toggleRef = useRef(toggleBot);
  useEffect(() => {
    toggleRef.current = toggleBot;
  });

  const onChip = (itemId: number, c: string) => {
    setItems((m) => m.map((it) => (it.id === itemId && it.kind === "chips" ? { ...it, chips: null } : it)));
    addBotMsg(c, "user");
    if (c.includes("pricing") || c.includes("₹")) showBotFlow("pricing");
    else if (c.includes("website") || c.includes("starting") || c.includes("E-Commerce")) showBotFlow("website");
    else if (
      c.includes("AI") ||
      c.includes("automation") ||
      c.includes("WhatsApp") ||
      c.includes("Invoice") ||
      c.includes("Social") ||
      c.includes("Voice")
    )
      showBotFlow("ai");
    else if (c.includes("large") || c.includes("SaaS") || c.includes("Marketplace") || c.includes("ERP"))
      showBotFlow("large");
    else if (c.includes("Start My Project") || c.includes("Book")) openEnquiry();
    else if (c.includes("Brochure")) openBrochure();
    else {
      later(() => {
        addBotMsg("Great! Our team would love to learn more about that. Ready to connect?", "bot");
        addBotChips(["📋 Start My Project →", "📄 Download Brochure"]);
      }, 400);
    }
  };

  const sendBotMessage = () => {
    const val = input.trim();
    if (!val) return;
    addBotMsg(val, "user", false);
    setInput("");
    const lower = val.toLowerCase();
    later(() => {
      if (lower.includes("price") || lower.includes("cost") || lower.includes("₹")) showBotFlow("pricing");
      else if (lower.includes("website") || lower.includes("web")) showBotFlow("website");
      else if (lower.includes("ai") || lower.includes("automat") || lower.includes("whatsapp")) showBotFlow("ai");
      else if (lower.includes("enterprise") || lower.includes("saas") || lower.includes("big")) showBotFlow("large");
      else
        addBotMsg(
          "I can help with that! Let me connect you with our team for a detailed answer. Click below to start a project brief 👇",
          "bot",
        );
      addBotChips(["📋 Start My Project →", "📄 Download Brochure"]);
    }, 500);
  };

  // msgs.scrollTop = msgs.scrollHeight after every message
  useEffect(() => {
    if (msgs.current) msgs.current.scrollTop = msgs.current.scrollHeight;
  }, [items]);

  // Auto-open bot after 25 seconds + scroll-based upsell prompts
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (!state.current.botOpen) toggleRef.current();
    }, 25000);
    const shown = { pricing: false, ai: false, cta: false };
    const onScroll = () => {
      const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const add = (text: string, chips: string[]) =>
        setItems((m) => [
          ...m,
          { id: state.current.nextId++, kind: "msg", type: "bot", text, html: true },
          { id: state.current.nextId++, kind: "chips", chips },
        ]);
      if (scrollPct > 0.3 && !shown.ai && state.current.botInit) {
        shown.ai = true;
        add(
          "🤖 Psst — did you know our AI automation starts at just <span class='bot-highlight'>₹15,000</span>? WhatsApp CRM, invoice tracking, and more.",
          ["Tell me more about AI automation", "Not right now"],
        );
      }
      if (scrollPct > 0.65 && !shown.cta && state.current.botInit) {
        shown.cta = true;
        add("You've explored a lot! Ready to get a custom quote? We respond in under 4 hours 🚀", [
          "📋 Start My Project Now →",
        ]);
      }
    };
    window.addEventListener("scroll", onScroll);
    const pending = timers.current;
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      pending.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="upsell-bot" id="upsellBot">
      <div className={`bot-panel${botOpen ? " open" : ""}`} id="botPanel">
        <div className="bot-header">
          <div className="bot-avatar">
            <i className="fas fa-robot"></i>
          </div>
          <div>
            <div className="bot-name">ORIGENNT Assistant</div>
            <div className="bot-status">Online — replies instantly</div>
          </div>
          <button className="bot-close-btn" onClick={toggleBot}>
            ✕
          </button>
        </div>
        <div className="bot-messages" id="botMessages" ref={msgs}>
          {items.map((it) =>
            it.kind === "msg" ? (
              <div className={"bot-msg " + it.type} key={it.id}>
                {it.html ? (
                  <div className="bot-bubble" dangerouslySetInnerHTML={{ __html: it.text }} />
                ) : (
                  <div className="bot-bubble">{it.text}</div>
                )}
              </div>
            ) : (
              <div className="bot-msg bot" key={it.id}>
                {it.chips && (
                  <div className="bot-chips">
                    {it.chips.map((c, i) => (
                      <button className="bot-chip" key={i} onClick={() => onChip(it.id, c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
        </div>
        <div className="bot-footer">
          <input
            className="bot-input"
            id="botInput"
            placeholder="Ask about pricing, services…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendBotMessage();
            }}
          />{" "}
          <button className="bot-send" onClick={sendBotMessage}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
      <button className="bot-toggle" onClick={toggleBot} id="botToggle">
        <div className="bot-pulse"></div>
        <i className={botOpen ? "fas fa-times" : "fas fa-robot"} id="botIcon"></i>
        <div className="bot-badge" id="botBadge" style={toggled ? { display: botOpen ? "none" : "flex" } : undefined}>
          1
        </div>
      </button>
    </div>
  );
}
