import { useApp } from "@/store/useApp";
import { Flame, MessageCircle, User } from "lucide-react";

export const BottomNav = () => {
  const screen = useApp((s) => s.screen);
  const setScreen = useApp((s) => s.setScreen);
  const matchCount = useApp((s) => s.matches.length);

  const items = [
    { id: "swipe" as const, icon: Flame, label: "Entdecken" },
    { id: "matches" as const, icon: MessageCircle, label: "Matches", badge: matchCount },
    { id: "profile" as const, icon: User, label: "Profil" },
  ];

  return (
    <nav className="border-t border-border bg-card/95 backdrop-blur px-2 pt-2 pb-3 flex items-center justify-around">
      {items.map(({ id, icon: Icon, label, badge }) => {
        const active = screen === id;
        return (
          <button
            key={id}
            onClick={() => setScreen(id)}
            className="relative flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-xl active:scale-95 transition"
          >
            <div className="relative">
              <Icon
                className={`w-6 h-6 transition ${active ? "text-primary" : "text-muted-foreground"}`}
                fill={active ? "currentColor" : "none"}
                strokeWidth={active ? 2 : 2}
              />
              {badge ? (
                <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {badge}
                </span>
              ) : null}
            </div>
            <span className={`text-[11px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
