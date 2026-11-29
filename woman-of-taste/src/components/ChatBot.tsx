import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useLocation } from "wouter";
import { X, Send, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

import { bizbrainApiUrl } from "@/lib/api";

const WELCOME: Message = {
  role: "assistant",
  content: "Hello  -  I'm Aura, your Woman of Taste concierge. I can guide you around the site, tell you about PashieB's top-rated places, help with events, or connect you with the team. How may I assist you today?",
};

const NAV_CHIPS = [
  { label: "Explore reviewed places", msg: "Show me PashieB's top-rated places to eat and visit" },
  { label: "Upcoming events", msg: "What events does Woman of Taste have coming up?" },
  { label: "Partner with us", msg: "I'm a restaurant or venue  -  how can we partner with Woman of Taste?" },
  { label: "About PashieB", msg: "Tell me about Patience Bwanya and the Woman of Taste story" },
];

/* Aura's tips: short, page-aware invitations. They never claim anything about the business. */
const COPPER = "#C08050";
const COPPER_LIGHT = "#D8A070";
const NAVY = "hsl(225,52%,20%)";
const QUIET_PAGES = ["/ticket", "/refund", "/bookings", "/profile"];

function tipFor(path: string): string {
  if (path === "/") return "Looking for something to book? Ask me and I'll point you to it.";
  if (path.startsWith("/services")) return "Thinking about partnering with us? I can walk you through the services.";
  if (path.startsWith("/partnerships")) return "Want to know how a partnership works? Ask me.";
  if (path.startsWith("/whats-on") || path.startsWith("/events")) return "Not sure which event suits you? Ask me.";
  if (path.startsWith("/explore") || path.startsWith("/restaurants")) return "Planning a special occasion? I can suggest a place.";
  if (path.startsWith("/experiences")) return "Want help choosing an experience? Ask me.";
  if (path.startsWith("/contact")) return "Prefer to ask first? I can answer questions or connect you with the team.";
  if (path.startsWith("/about")) return "Curious about the story behind Woman of Taste? Ask me.";
  if (path.startsWith("/journal") || path.startsWith("/blog")) return "Looking for a particular story? Ask me.";
  return "Need a hand finding something? I'm here.";
}

const store = {
  get(k: string): string | null { try { return window.sessionStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { window.sessionStorage.setItem(k, v); } catch { /* ignore */ } },
};

function renderMessageContent(content: string) {
  const parts: React.ReactNode[] = [];
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\)]+)\)|(https?:\/\/[^\s]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(content)) !== null) {
    if (match.index > last) {
      parts.push(content.slice(last, match.index));
    }
    if (match[1] && match[2]) {
      parts.push(
        <a
          key={match.index}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "hsl(225,50%,40%)", textDecoration: "underline", fontWeight: 500 }}
        >
          {match[1]}
        </a>
      );
    } else if (match[3]) {
      parts.push(
        <a
          key={match.index}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "hsl(225,50%,40%)", textDecoration: "underline", fontWeight: 500 }}
        >
          {match[3]}
        </a>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < content.length) parts.push(content.slice(last));
  return parts.length === 1 && typeof parts[0] === "string" ? content : parts;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [location] = useLocation();
  const reduce = useReducedMotion();
  const [tip, setTip] = useState<{ text: string; typing: boolean } | null>(null);
  const [hover, setHover] = useState(false);
  const [wiggle, setWiggle] = useState(0);
  const openRef = useRef(false);
  const hoverRef = useRef(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const charRef = useRef<HTMLDivElement>(null);
  const lookRot = useMotionValue(0);
  const lookY = useMotionValue(0);
  const rotSpring = useSpring(lookRot, { stiffness: 120, damping: 14 });
  const ySpring = useSpring(lookY, { stiffness: 120, damping: 14 });
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const notifiedRef = useRef(false);

  useEffect(() => { openRef.current = open; if (open) setTip(null); }, [open]);

  function showTip(key: string, text: string) {
    if (openRef.current) return;
    if (QUIET_PAGES.some((q) => location.startsWith(q))) return;
    if (store.get("wot-aura-tips") === "off") return;
    const count = Number(store.get("wot-aura-count") || "0");
    if (count >= 4) return;
    const seen = (store.get("wot-aura-seen") || "").split("|");
    if (seen.includes(key)) return;
    store.set("wot-aura-seen", [...seen, key].join("|"));
    store.set("wot-aura-count", String(count + 1));
    setTip({ text, typing: true });
    setWiggle((w) => w + 1);
    window.setTimeout(() => setTip((t) => (t ? { ...t, typing: false } : t)), reduce ? 0 : 900);
    const hide = () => { if (hoverRef.current) { hideTimer.current = window.setTimeout(hide, 4000); } else { setTip(null); } };
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(hide, 14000);
  }

  // A tip that fits the page, a few seconds after arriving.
  useEffect(() => {
    const t = window.setTimeout(() => showTip("route:" + location, tipFor(location)), 3200);
    return () => { window.clearTimeout(t); window.clearTimeout(hideTimer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  // Offer help when the visitor reaches the plans on the Services page.
  useEffect(() => {
    if (!location.startsWith("/services")) return;
    let done = false;
    const check = () => {
      if (done) return;
      const el = document.getElementById("monthly-plan");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.55 && r.bottom > window.innerHeight * 0.3) {
        done = true;
        showTip("plan", "Comparing plans? I can explain what's included.");
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  // Now and then, a little wiggle to say hello.
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => { if (!openRef.current) setWiggle((w) => w + 1); }, 18000);
    return () => window.clearInterval(id);
  }, [reduce]);

  // Aura glances towards the cursor.
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = charRef.current;
        if (!el) return;
        const b = el.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / 420));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / 420));
        lookRot.set(dx * 9);
        lookY.set(dy * 4);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, [reduce, lookRot, lookY]);

  function fireNotify(msgs: Message[]) {
    const userCount = msgs.filter((m) => m.role === "user").length;
    if (userCount === 0 || notifiedRef.current) return;
    notifiedRef.current = true;
    const payload = msgs
      .filter((m) => !m.streaming)
      .map((m) => ({ role: m.role, content: m.content }));
    fetch(bizbrainApiUrl("/api/chat/notify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: payload }),
    }).catch(() => {});
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);

    const userMsg: Message = { role: "user", content: text };
    const history = [...messages, userMsg];
    setMessages(history);

    const assistantMsg: Message = { role: "assistant", content: "", streaming: true };
    setMessages([...history, assistantMsg]);

    try {
      const res = await fetch(bizbrainApiUrl("/api/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((m) => !m.streaming)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split("\n");
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const data = JSON.parse(line.slice(5).trim());
            if (data.content) {
              full += data.content;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: "assistant", content: full, streaming: true };
                return updated;
              });
            }
            if (data.done || data.error) {
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  role: "assistant",
                  content: data.error ?? full,
                  streaming: false,
                };
                return updated;
              });
            }
          } catch {}
        }
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "I apologise  -  something went wrong. Please try again or reach us at info@womanoftaste.co.za.",
          streaming: false,
        };
        return updated;
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Speech bubble: a tip, or a quick "Need a hand?" on hover */}
      <AnimatePresence>
        {!open && (tip || hover) && (
          <motion.div
            key={tip ? "tip" : "hint"}
            role="status"
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            style={{ transformOrigin: "90% 100%" }}
            className="fixed z-50 right-4 sm:right-6 bottom-[calc(var(--wot-bottom-ui)+92px)] sm:bottom-[calc(var(--wot-bottom-ui)+128px)] lg:bottom-[128px] max-w-[min(280px,calc(100vw-32px))]"
          >
            <div
              className="relative rounded-2xl rounded-br-md px-4 py-3"
              style={{
                border: "1.5px solid transparent",
                background: `linear-gradient(hsl(40,40%,99%), hsl(40,40%,99%)) padding-box, linear-gradient(135deg, ${COPPER_LIGHT}, #B87A45) border-box`,
                boxShadow: "0 10px 30px rgba(26,37,71,0.20), 0 2px 6px rgba(26,37,71,0.08)",
              }}
            >
              {tip ? (
                <>
                  <button
                    onClick={() => { window.clearTimeout(hideTimer.current); setTip(null); }}
                    className="absolute top-2 right-2 text-[hsl(225,20%,55%)] hover:text-[hsl(225,52%,20%)] transition-colors"
                    aria-label="Dismiss"
                  >
                    <X size={13} />
                  </button>
                  {tip.typing ? (
                    <div className="flex items-center gap-1.5 h-5 px-1" aria-label="Aura is typing">
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="block w-1.5 h-1.5 rounded-full"
                          style={{ background: COPPER }}
                          animate={reduce ? {} : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }}
                        />
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="font-sans text-[13px] leading-snug pr-5" style={{ color: NAVY }}>{tip.text}</p>
                      <div className="flex items-center justify-between gap-4 mt-2.5">
                        <button
                          onClick={() => { window.clearTimeout(hideTimer.current); setTip(null); setOpen(true); }}
                          className="font-sans text-[11px] font-semibold tracking-wide"
                          style={{ color: "#A8672F" }}
                        >
                          Ask Aura →
                        </button>
                        <button
                          onClick={() => { store.set("wot-aura-tips", "off"); window.clearTimeout(hideTimer.current); setTip(null); }}
                          className="font-sans text-[10px] text-[hsl(225,15%,52%)] hover:text-[hsl(225,52%,20%)] underline underline-offset-2 transition-colors"
                        >
                          Hide tips
                        </button>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <p className="font-sans text-[13px] whitespace-nowrap" style={{ color: NAVY }}>Need a hand?</p>
              )}
              {/* tail */}
              <span
                aria-hidden="true"
                className="absolute -bottom-[7px] right-7 w-3.5 h-3.5 rotate-45"
                style={{ background: "hsl(40,40%,99%)", borderRight: `1.5px solid #B87A45`, borderBottom: `1.5px solid #B87A45` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Aura: the logo emblem itself, floating with no button or background behind it */}
      <div ref={charRef} className="fixed bottom-[calc(var(--wot-bottom-ui)+16px)] right-4 sm:bottom-[calc(var(--wot-bottom-ui)+24px)] sm:right-6 lg:bottom-6 z-50 w-[72px] h-[72px] sm:w-24 sm:h-24">
        <motion.button
          onClick={() => {
            setTip(null);
            window.clearTimeout(hideTimer.current);
            if (open) fireNotify(messages);
            setOpen((v) => !v);
          }}
          onMouseEnter={() => { hoverRef.current = true; setHover(true); }}
          onMouseLeave={() => { hoverRef.current = false; setHover(false); }}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="absolute inset-0 rounded-full bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08050] focus-visible:ring-offset-2"
          style={{ rotate: reduce ? 0 : rotSpring, y: reduce ? 0 : ySpring }}
          whileTap={{ scale: 0.92 }}
          aria-label={open ? "Close chat" : "Open chat with Aura"}
        >
          <motion.div
            key={wiggle}
            className="w-full h-full"
            animate={wiggle > 0 && !reduce ? { rotate: [0, -10, 9, -5, 3, 0], scale: [1, 1.1, 1.06, 1.03, 1.01, 1], y: [0, -9, 0, -3, 0] } : {}}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          >
            <motion.img
              src="/wot-logo.webp"
              alt=""
              draggable={false}
              className="w-full h-full object-contain select-none pointer-events-none"
              style={{ filter: "drop-shadow(0 5px 6px rgba(26,37,71,0.55)) drop-shadow(0 0 3px rgba(26,37,71,0.35)) drop-shadow(0 0 14px rgba(255,236,205,0.7))" }}
              animate={reduce ? {} : { y: [0, -5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          {/* sparkles when she says hello */}
          {wiggle > 0 && !reduce && (
            <>
              <motion.span key={`s1-${wiggle}`} aria-hidden="true" className="absolute -top-1 right-1 text-[13px]" style={{ color: COPPER_LIGHT }}
                initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.6], y: [0, -8, -14] }} transition={{ duration: 1.3 }}>✦</motion.span>
              <motion.span key={`s2-${wiggle}`} aria-hidden="true" className="absolute top-3 -left-1 text-[10px]" style={{ color: COPPER }}
                initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: [0, 1, 0], scale: [0.4, 1.1, 0.5], y: [0, -6, -12] }} transition={{ duration: 1.3, delay: 0.2 }}>✦</motion.span>
            </>
          )}
        </motion.button>
        {open && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -left-1 w-6 h-6 rounded-full flex items-center justify-center bg-white shadow-md pointer-events-none"
            style={{ border: `1.5px solid ${COPPER_LIGHT}` }}
          >
            <X size={13} style={{ color: NAVY }} />
          </span>
        )}
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-[calc(var(--wot-bottom-ui)+100px)] sm:bottom-[calc(var(--wot-bottom-ui)+136px)] lg:bottom-[136px] right-4 sm:right-6 z-50 w-[360px] max-w-[calc(100vw-32px)] sm:max-w-[calc(100vw-24px)] flex flex-col rounded-3xl overflow-hidden"
            style={{
              height: "520px",
              boxShadow: "0 24px 64px rgba(28,20,12,0.28), 0 0 0 1px rgba(180,145,80,0.25)",
              background: "hsl(40,25%,97%)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-5 py-4 flex-shrink-0"
              style={{ background: "linear-gradient(135deg, hsl(225,50%,22%), hsl(225,42%,30%))" }}
            >
              <img src="/wot-logo.webp" alt="" className="w-11 h-11 object-contain flex-shrink-0" style={{ filter: "drop-shadow(0 0 8px rgba(255,236,205,0.35))" }} />
              <div>
                <p className="font-serif text-sm font-medium text-white leading-none mb-0.5">Aura</p>
                <p className="font-sans text-[10px] tracking-widest uppercase text-[hsl(38,45%,70%)]">Woman of Taste Concierge</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[hsl(38,45%,65%)] animate-pulse" />
                <span className="font-sans text-[10px] text-[hsl(38,45%,70%)]">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ scrollbarWidth: "thin" }}>
              {messages.map((msg, i) => (
                <React.Fragment key={i}>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {msg.role === "assistant" && (
                      <div
                        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                        style={{ background: "linear-gradient(135deg, hsl(225,50%,22%), hsl(38,45%,52%))" }}
                      >
                        <img src="/aura-wheat.webp" alt="" className="w-4 h-4 object-contain" />
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] px-4 py-2.5 rounded-2xl font-sans text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "text-white rounded-tr-sm"
                          : "text-[hsl(28,18%,15%)] rounded-tl-sm border border-[hsl(35,15%,88%)]"
                      }`}
                      style={
                        msg.role === "user"
                          ? { background: "linear-gradient(135deg, hsl(225,50%,28%), hsl(225,45%,36%))" }
                          : { background: "white" }
                      }
                    >
                      {renderMessageContent(msg.content)}
                      {msg.streaming && (
                        <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle rounded-sm bg-[hsl(38,45%,55%)] animate-pulse" />
                      )}
                    </div>
                  </motion.div>
                  {/* Nav chips  -  shown only after welcome message */}
                  {i === 0 && msg.role === "assistant" && messages.length === 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 }}
                      className="flex flex-wrap gap-2 pl-9"
                    >
                      {NAV_CHIPS.map((chip) => (
                        <button
                          key={chip.label}
                          onClick={() => {
                            setInput(chip.msg);
                            setTimeout(() => {
                              setInput("");
                              const userMsg: Message = { role: "user", content: chip.msg };
                              const history = [WELCOME, userMsg];
                              setMessages(history);
                              setBusy(true);
                              const assistantMsg: Message = { role: "assistant", content: "", streaming: true };
                              setMessages([...history, assistantMsg]);
                              fetch(bizbrainApiUrl("/api/chat"), {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  messages: [{ role: "user", content: chip.msg }],
                                }),
                              }).then(async (res) => {
                                if (!res.ok || !res.body) throw new Error();
                                const reader = res.body.getReader();
                                const decoder = new TextDecoder();
                                let full = "";
                                while (true) {
                                  const { done, value } = await reader.read();
                                  if (done) break;
                                  for (const line of decoder.decode(value).split("\n")) {
                                    if (!line.startsWith("data:")) continue;
                                    try {
                                      const data = JSON.parse(line.slice(5).trim());
                                      if (data.content) {
                                        full += data.content;
                                        setMessages((prev) => {
                                          const u = [...prev];
                                          u[u.length - 1] = { role: "assistant", content: full, streaming: true };
                                          return u;
                                        });
                                      }
                                      if (data.done || data.error) {
                                        setMessages((prev) => {
                                          const u = [...prev];
                                          u[u.length - 1] = { role: "assistant", content: data.error ?? full, streaming: false };
                                          return u;
                                        });
                                      }
                                    } catch {}
                                  }
                                }
                              }).catch(() => {
                                setMessages((prev) => {
                                  const u = [...prev];
                                  u[u.length - 1] = { role: "assistant", content: "I apologise  -  something went wrong. Please try again.", streaming: false };
                                  return u;
                                });
                              }).finally(() => setBusy(false));
                            }, 0);
                          }}
                          className="font-sans text-[11px] font-medium px-3 py-1.5 rounded-full border transition-all hover:border-[hsl(225,50%,35%)] hover:text-[hsl(225,50%,25%)] hover:bg-[hsl(225,50%,97%)]"
                          style={{
                            borderColor: "hsl(35,15%,82%)",
                            color: "hsl(28,18%,30%)",
                            background: "white",
                          }}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
              {busy && messages[messages.length - 1]?.content === "" && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, hsl(225,50%,22%), hsl(38,45%,52%))" }}>
                    <img src="/aura-wheat.webp" alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white border border-[hsl(35,15%,88%)] flex items-center gap-1.5">
                    <Loader2 size={14} className="animate-spin text-[hsl(225,50%,30%)]" />
                    <span className="font-sans text-xs text-[hsl(28,18%,35%)]">Aura is composing…</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Divider */}
            <div className="h-px bg-[hsl(35,15%,88%)] flex-shrink-0" />

            {/* Powered by */}
            <a
              href="https://www.okiru.co.za/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2 flex-shrink-0 group"
              style={{ background: "hsl(40,22%,96%)" }}
            >
              <span className="font-sans text-[9px] font-bold tracking-[0.22em] uppercase text-[hsl(28,18%,38%)] group-hover:text-[hsl(28,18%,22%)] transition-colors">
                Powered by
              </span>
              <motion.div
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/okiru-logo.webp"
                  alt="Okiru"
                  className="h-4 object-contain"
                  style={{ filter: "brightness(0.22) saturate(0)" }}
                />
              </motion.div>
            </a>
            <div className="h-px bg-[hsl(35,15%,90%)] flex-shrink-0" />

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 flex-shrink-0 bg-white">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                placeholder="Ask me anything…"
                disabled={busy}
                className="flex-1 font-sans text-sm bg-[hsl(40,25%,97%)] border border-[hsl(35,15%,88%)] rounded-full px-4 py-2 text-[hsl(28,18%,15%)] placeholder:text-[hsl(28,18%,50%)] focus:outline-none focus:border-[hsl(225,50%,40%)] focus:ring-1 focus:ring-[hsl(225,50%,40%)] transition-all disabled:opacity-60"
              />
              <button
                onClick={send}
                disabled={busy || !input.trim()}
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, hsl(225,50%,22%), hsl(38,45%,52%))" }}
              >
                <Send size={15} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
