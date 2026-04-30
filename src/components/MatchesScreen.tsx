import { useEffect, useRef, useState } from "react";
import { useApp, Match } from "@/store/useApp";
import { ArrowLeft, Send, Heart } from "lucide-react";

const formatTime = (ts: number) => {
  const d = new Date(ts);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  return sameDay
    ? d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
};

const matchTitle = (m: Match) => (m.kind === "wg" ? m.wg!.title : m.profile!.name);
const matchSubtitle = (m: Match) =>
  m.kind === "wg"
    ? `${m.wg!.district}, ${m.wg!.city}`
    : `${m.profile!.profession} · ${m.profile!.city}`;
const matchImage = (m: Match) => (m.kind === "wg" ? m.wg!.images[0] : m.profile!.image);

export const MatchesScreen = () => {
  const matches = useApp((s) => s.matches);
  const activeId = useApp((s) => s.activeMatchId);
  const openChat = useApp((s) => s.openChat);

  const active = matches.find((m) => m.id === activeId);
  if (active) return <ChatView />;

  return (
    <div className="flex flex-col h-full">
      <header className="px-5 pt-4 pb-3">
        <h1 className="text-2xl font-extrabold tracking-tight">Matches</h1>
        <p className="text-sm text-muted-foreground">
          {matches.length === 0 ? "Noch keine Matches – swipe weiter!" : `${matches.length} neue Verbindung${matches.length === 1 ? "" : "en"}`}
        </p>
      </header>

      {matches.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground max-w-xs">
            Sobald ihr euch gegenseitig liked, erscheint dein Match hier und du kannst chatten.
          </p>
        </div>
      ) : (
        <>
          <section className="px-5 pb-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Neue Matches</h2>
            <div className="flex gap-3 overflow-x-auto scroll-clean pb-2">
              {matches.map((m) => (
                <button key={m.id} onClick={() => openChat(m.id)} className="flex-shrink-0 w-20 text-center">
                  <div className="w-20 h-28 rounded-2xl overflow-hidden ring-2 ring-primary shadow-soft">
                    <img src={matchImage(m)} alt={matchTitle(m)} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold truncate">{matchTitle(m)}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="flex-1 overflow-y-auto px-2 pt-3 pb-4 scroll-clean">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-3 mb-1">Nachrichten</h2>
            <ul>
              {matches.map((m) => {
                const last = m.messages[m.messages.length - 1];
                return (
                  <li key={m.id}>
                    <button
                      onClick={() => openChat(m.id)}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl active:bg-secondary transition"
                    >
                      <img src={matchImage(m)} alt={matchTitle(m)} className="w-14 h-14 rounded-full object-cover" />
                      <div className="flex-1 text-left min-w-0">
                        <div className="flex items-baseline justify-between">
                          <span className="font-bold truncate">{matchTitle(m)}</span>
                          <span className="text-xs text-muted-foreground ml-2 shrink-0">{formatTime(last?.ts ?? m.matchedAt)}</span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {last ? (last.fromMe ? "Du: " : "") + last.text : "Sag Hallo 👋"}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </div>
  );
};

const ChatView = () => {
  const activeId = useApp((s) => s.activeMatchId);
  const matches = useApp((s) => s.matches);
  const openChat = useApp((s) => s.openChat);
  const sendMessage = useApp((s) => s.sendMessage);
  const match = matches.find((m) => m.id === activeId)!;
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [match.messages.length]);

  const send = () => {
    if (!text.trim()) return;
    sendMessage(match.id, text);
    setText("");
  };

  return (
    <div className="flex flex-col h-full">
      <header className="px-3 py-3 flex items-center gap-3 border-b border-border bg-card">
        <button onClick={() => openChat(null)} aria-label="Zurück" className="p-2 -ml-2 rounded-full active:bg-secondary">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <img src={matchImage(match)} alt={matchTitle(match)} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0">
          <div className="font-bold leading-tight truncate">{matchTitle(match)}</div>
          <div className="text-xs text-muted-foreground truncate">{matchSubtitle(match)}</div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-2 scroll-clean bg-background">
        <div className="text-center text-xs text-muted-foreground py-2">Ihr habt euch gematcht — sag Hallo!</div>
        {match.messages.map((m) => (
          <div key={m.id} className={`flex ${m.fromMe ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-[15px] leading-snug shadow-soft animate-fade-in ${
                m.fromMe
                  ? "bg-brand-gradient text-primary-foreground rounded-br-md"
                  : "bg-card border border-border text-foreground rounded-bl-md"
              }`}
            >
              {m.text}
              <div className={`text-[10px] mt-1 ${m.fromMe ? "text-white/75" : "text-muted-foreground"}`}>
                {formatTime(m.ts)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-3 py-3 border-t border-border bg-card flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Nachricht schreiben…"
          className="flex-1 px-4 py-3 rounded-full bg-secondary border-0 outline-none text-[15px] focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={send}
          disabled={!text.trim()}
          className="w-11 h-11 rounded-full bg-brand-gradient text-white flex items-center justify-center shadow-btn-brand disabled:opacity-40 disabled:shadow-none active:scale-90 transition"
          aria-label="Senden"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
