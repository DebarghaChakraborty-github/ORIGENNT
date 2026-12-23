"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { BRIDGE_HTML } from "./bridge";
import { RzpButton } from "./Rzp";

/*
 * "Free Consulting · Powered by AI" chat (old useStarter → pickStarter/sendAiMessage/appendMsg/formatAiText/ensureBridge/
 * callAI), ported as deployed: the old page injects a hidden blob: iframe that calls api.anthropic.com
 * directly from the browser with no API key, so on the live site every question ends in an error reply
 * (reported to the lead — not fixed here).
 */

const STARTERS = [
  "My revenue has been stuck at ₹8Cr for 2 years. What's likely causing this?",
  "How do I know if I need Management Consulting or just HR support?",
  "My second line of leadership isn't developing. What's the framework to fix this?",
  "We're preparing for PE funding in 18 months. What should we fix first?",
  "How do I restructure my org without losing key people during transition?",
  "What metrics should a ₹15Cr MSME track to know if strategy is working?",
];

function formatAiText(txt: string) {
  return txt
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/^• (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)+/g, "<ul>$&</ul>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br>")
    .replace(/^(?!<)/, "<p>")
    .replace(/(?<!>)$/, "</p>");
}

type Msg = { id: number; role: "user" | "bot"; html: string; typing?: boolean };
type ChatMessage = { role: "user" | "assistant"; content: string };

export default function AiChat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [starterHidden, setStarterHidden] = useState(false);
  const [qsLeft, setQsLeft] = useState(3);
  const [loading, setLoading] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const msgsEl = useRef<HTMLDivElement>(null);
  const history = useRef<ChatMessage[]>([]);
  const busy = useRef(false);
  const left = useRef(3);
  const nextId = useRef(0);
  const bridge = useRef<{ iframe: HTMLIFrameElement; url: string } | null>(null);
  const bridgeReady = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (msgsEl.current) msgsEl.current.scrollTop = msgsEl.current.scrollHeight;
  }, [messages]);

  // remove the hidden bridge iframe when leaving the page
  useEffect(
    () => () => {
      if (bridge.current) {
        bridge.current.iframe.remove();
        URL.revokeObjectURL(bridge.current.url);
        bridge.current = null;
      }
    },
    [],
  );

  function ensureBridge() {
    if (bridgeReady.current) return bridgeReady.current;
    bridgeReady.current = new Promise<void>((resolve) => {
      const blob = new Blob([BRIDGE_HTML], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;";
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
      document.body.appendChild(iframe);
      window.addEventListener("message", function onReady(e: MessageEvent) {
        if (e.data?.type === "READY") {
          window.removeEventListener("message", onReady);
          bridge.current = { iframe, url };
          resolve();
        }
      });
    });
    return bridgeReady.current;
  }

  function callAI(messages: ChatMessage[]) {
    return new Promise<string>((resolve, reject) => {
      function handler(e: MessageEvent) {
        if (e.data?.type === "REPLY") {
          window.removeEventListener("message", handler);
          resolve(e.data.text);
        } else if (e.data?.type === "ERROR") {
          window.removeEventListener("message", handler);
          reject(new Error(e.data.text));
        }
      }
      window.addEventListener("message", handler);
      bridge.current?.iframe.contentWindow?.postMessage({ type: "ASK", messages }, "*");
    });
  }

  const push = (m: Omit<Msg, "id">) => {
    const id = nextId.current++;
    setMessages((prev) => [...prev, { ...m, id }]);
    return id;
  };

  async function sendAiMessage() {
    if (busy.current || left.current <= 0) return;
    const el = input.current!;
    const msg = el.value.trim();
    if (!msg) return;

    setStarterHidden(true);
    busy.current = true;
    setLoading(true);
    el.value = "";
    el.style.height = "auto";

    push({ role: "user", html: msg.replace(/</g, "&lt;") });
    history.current.push({ role: "user", content: msg });
    const typingId = push({ role: "bot", html: "", typing: true });
    const removeTyping = () => setMessages((prev) => prev.filter((m) => m.id !== typingId));

    try {
      await ensureBridge();
      const reply = await callAI(history.current);
      removeTyping();
      history.current.push({ role: "assistant", content: reply });
      push({ role: "bot", html: formatAiText(reply) });
    } catch {
      removeTyping();
      push({ role: "bot", html: formatAiText("I had trouble connecting. Please try again in a moment.") });
    }

    left.current--;
    setQsLeft(left.current);
    busy.current = false;
    setLoading(false);
  }

  function pickStarter(text: string) {
    setStarterHidden(true);
    input.current!.value = text.trim();
    void sendAiMessage();
  }

  function autoResize(el: HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }

  function aiKeydown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendAiMessage();
    }
  }

  const exhausted = qsLeft <= 0;
  return (
    <div className="ai-chat-wrap">
      <div className="ai-starter-qs" id="starterQs" style={starterHidden ? { display: "none" } : undefined}>
        <div className="sq-lbl">Common questions to try:</div>
        <div className="sq-grid">
          {STARTERS.map((q, i) => (
            <Fragment key={q}>
              {i > 0 && " "}
              <button className="sq-btn" onClick={() => pickStarter(q)}>
                {q}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div className="ai-messages" id="aiMessages" ref={msgsEl}>
        {messages.map((m) => (
          <div className={"ai-msg " + m.role} key={m.id}>
            <div className={`ai-avatar ${m.role}`}>{m.role === "bot" ? "O" : "You"}</div>
            {m.typing ? (
              <div className="ai-bubble bot">
                <div className="ai-typing">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            ) : (
              <div className={`ai-bubble ${m.role}`} dangerouslySetInnerHTML={{ __html: m.html }} />
            )}
          </div>
        ))}
      </div>
      <div className="ai-input-bar">
        <div className="ai-qs-remaining" id="aiQsRemaining">
          {exhausted
            ? "Free questions used — book a call to continue"
            : qsLeft + " free question" + (qsLeft > 1 ? "s" : "") + " remaining"}
        </div>
        <div className="ai-input-row">
          <textarea
            className="ai-textarea"
            id="aiInput"
            placeholder="Ask your business question — strategy, growth, organisation, leadership…"
            rows={1}
            ref={input}
            disabled={exhausted}
            onKeyDown={aiKeydown}
            onInput={(e) => autoResize(e.currentTarget)}
          />{" "}
          <button
            className="ai-send-btn"
            id="aiSendBtn"
            onClick={() => void sendAiMessage()}
            disabled={loading || exhausted}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M2 9h14M9 2l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
      </div>
      <div className="ai-upgrade-bar" id="aiUpgradeBar" style={{ display: exhausted ? "flex" : "none" }}>
        <div className="aub-text">
          You&apos;ve used your 3 free questions. For deeper, engagement-specific advice — speak to a real ORIGENNT
          consultant.
        </div>
        <RzpButton
          className="aub-btn"
          name="Management Consulting — Discovery Call"
          amount={0}
          desc="Discovery call following AI freemium session."
        >
          Book Free Discovery Call →
        </RzpButton>
      </div>
    </div>
  );
}
