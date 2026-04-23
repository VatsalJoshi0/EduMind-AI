import { useState, useRef, useEffect } from "react";
import { Send, BookOpen, Lightbulb, FlaskConical, HelpCircle, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AppNav from "../components/AppNav";

const QUICK_ACTIONS = [
  { icon: <Lightbulb size={13} />, label: "Give me a hint" },
  { icon: <BookOpen size={13} />,  label: "Explain step by step" },
  { icon: <FlaskConical size={13} />, label: "Give a practice problem" },
  { icon: <HelpCircle size={13} />,   label: "Why is this important?" },
];

function Bubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 flex-shrink-0 text-xs font-bold text-white self-end mb-1"
          style={{ background: "linear-gradient(135deg,#2A3FF0,#7C3AED)" }}>E</div>
      )}
      <div className="max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap"
        style={{
          background: isUser ? "linear-gradient(135deg,#2A3FF0,#4F63F0)" : "rgba(255,255,255,0.06)",
          color: isUser ? "#fff" : "rgba(255,255,255,0.88)",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.1)",
          borderBottomRightRadius: isUser ? 4 : 16,
          borderBottomLeftRadius: isUser ? 16 : 4,
        }}>
        {msg.content}
      </div>
    </div>
  );
}

export default function ChatPage() {
  const { user, token } = useAuth();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics"];

  const [subject,  setSubject]  = useState(subjects[0]);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi ${user?.name?.split(" ")[0] || "there"}! 👋 I'm your EduMind AI tutor. I'm here to help you with **${subjects[0]}** today.\n\nAsk me anything — or pick a quick action below to get started! 🚀`,
    },
  ]);
  const [input,   setInput]   = useState("");
  const [typing,  setTyping]  = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  // Reset chat when subject changes
  useEffect(() => {
    setMessages([{
      role: "assistant",
      content: `Switched to **${subject}**! 📚 What topic are you working on? Let's dive in together.`,
    }]);
  }, [subject]);

  async function sendMessage(text) {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: msg }];
    setMessages(newMessages);
    setTyping(true);

    try {
      const history = newMessages.slice(-10).map(m => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ message: msg, subject, difficulty: user?.difficulty || "intermediate", history }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I couldn't reach the server. Please make sure the backend is running! 🔌" }]);
    } finally { setTyping(false); }
  }

  return (
    <div className="flex flex-col h-screen" style={{ background: "#07112B" }}>
      <AppNav />

      <div className="flex flex-1 overflow-hidden pt-16">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0 p-4 overflow-y-auto hidden md:block"
          style={{ background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>Subjects</div>
          {subjects.map(s => (
            <button key={s} onClick={() => setSubject(s)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm mb-1 transition-all"
              style={{
                background: subject === s ? "rgba(42,63,240,0.25)" : "transparent",
                border: subject === s ? "1px solid rgba(42,63,240,0.4)" : "1px solid transparent",
                color: subject === s ? "#fff" : "rgba(255,255,255,0.45)",
                cursor: "pointer",
              }}>
              {s}
            </button>
          ))}

          <div className="mt-6 text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Quick Actions</div>
          {QUICK_ACTIONS.map(a => (
            <button key={a.label} onClick={() => sendMessage(a.label)}
              className="w-full text-left px-3 py-2 rounded-xl text-xs mb-1 flex items-center gap-2 transition-all"
              style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.4)", cursor: "pointer" }}>
              {a.icon}{a.label}
            </button>
          ))}
        </div>

        {/* Chat window */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Header */}
          <div className="px-6 py-3 flex items-center gap-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white text-sm font-semibold">EduMind AI Tutor</span>
            <span className="text-xs ml-1 px-2 py-0.5 rounded-full" style={{ background: "rgba(42,63,240,0.2)", color: "#7C9AFF" }}>
              {subject} · {user?.difficulty || "intermediate"}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {messages.map((m, i) => <Bubble key={i} msg={m} />)}
            {typing && (
              <div className="flex justify-start mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 text-xs font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg,#2A3FF0,#7C3AED)" }}>E</div>
                <div className="px-4 py-3 rounded-2xl flex items-center gap-1.5"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <Loader2 size={14} className="animate-spin" style={{ color: "#7C9AFF" }} />
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>EduMind is thinking…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Mobile quick actions */}
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto md:hidden">
            {QUICK_ACTIONS.map(a => (
              <button key={a.label} onClick={() => sendMessage(a.label)}
                className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.5)", cursor: "pointer" }}>
                {a.icon}{a.label}
              </button>
            ))}
          </div>

          {/* Input bar */}
          <div className="px-4 pb-4">
            <form onSubmit={e => { e.preventDefault(); sendMessage(); }}
              className="flex items-end gap-3 rounded-2xl px-4 py-3"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder={`Ask about ${subject}…`}
                rows={1}
                className="flex-1 bg-transparent text-white text-sm outline-none resize-none leading-relaxed"
                style={{ maxHeight: 120, overflowY: "auto", fontFamily: "'Sora',sans-serif" }}
              />
              <button type="submit" disabled={!input.trim() || typing}
                className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                style={{
                  background: input.trim() && !typing ? "linear-gradient(135deg,#2A3FF0,#1B2DD4)" : "rgba(255,255,255,0.08)",
                  border: "none", cursor: input.trim() && !typing ? "pointer" : "not-allowed",
                }}>
                <Send size={15} color={input.trim() && !typing ? "#fff" : "rgba(255,255,255,0.3)"} />
              </button>
            </form>
            <p className="text-center text-[11px] mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
              Shift+Enter for new line · EduMind uses Socratic teaching — expect guiding questions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
