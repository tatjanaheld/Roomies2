import { useState } from "react";
import { useApp } from "@/store/useApp";
import { SwipeCard } from "./SwipeCard";
import { Heart, X, RotateCcw, Star } from "lucide-react";

export const SwipeScreen = () => {
  const deck = useApp((s) => s.deck);
  const swipe = useApp((s) => s.swipe);
  const reset = useApp((s) => s.resetDeck);
  const [trigger, setTrigger] = useState<"like" | "nope" | null>(null);

  // Show top 3 cards in stack
  const visible = deck.slice(0, 3);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="px-5 pt-4 pb-2 flex items-center justify-between">
        <div className="w-9 h-9 rounded-full bg-brand-gradient flex items-center justify-center text-white font-extrabold shadow-btn-brand">
          A
        </div>
        <h1 className="text-xl font-extrabold tracking-tight">
          Azubi<span className="text-primary">Connect</span>
        </h1>
        <div className="w-9" />
      </header>

      {/* Card stack */}
      <div className="flex-1 px-5 pt-2 pb-3 min-h-0">
        <div className="relative w-full h-full max-w-md mx-auto">
          {visible.length === 0 ? (
            <div className="absolute inset-0 rounded-[2rem] bg-card shadow-card-soft flex flex-col items-center justify-center text-center px-8 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-brand-gradient flex items-center justify-center mb-5 shadow-btn-brand">
                <Heart className="w-10 h-10 text-white" fill="currentColor" />
              </div>
              <h3 className="text-2xl font-extrabold">Das war's für heute!</h3>
              <p className="mt-2 text-muted-foreground">
                Schau später wieder vorbei – neue Azubis kommen ständig dazu.
              </p>
              <button
                onClick={reset}
                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-gradient text-primary-foreground font-semibold shadow-btn-brand active:scale-95 transition"
              >
                <RotateCcw className="w-4 h-4" /> Deck neu starten
              </button>
            </div>
          ) : (
            // Render bottom-up so the top profile is rendered last (on top in DOM order isn't required because we use zIndex)
            visible
              .map((p, idx) => (
                <SwipeCard
                  key={p.id}
                  profile={p}
                  depth={idx}
                  isTop={idx === 0}
                  onSwipe={(dir) => swipe(dir)}
                  triggerSwipe={idx === 0 ? trigger : null}
                  onTriggerHandled={() => setTrigger(null)}
                />
              ))
              .reverse()
          )}
        </div>
      </div>

      {/* Action buttons */}
      {visible.length > 0 && (
        <div className="px-5 pb-4 pt-1 flex items-center justify-center gap-5">
          <ActionButton
            label="Nope"
            onClick={() => setTrigger("nope")}
            className="w-14 h-14 bg-card border border-border text-nope hover:scale-105"
          >
            <X className="w-7 h-7" strokeWidth={3} />
          </ActionButton>

          <ActionButton
            label="Super-Like"
            onClick={() => setTrigger("like")}
            className="w-12 h-12 bg-card border border-border text-accent hover:scale-105"
          >
            <Star className="w-5 h-5" fill="currentColor" />
          </ActionButton>

          <ActionButton
            label="Like"
            onClick={() => setTrigger("like")}
            className="w-16 h-16 bg-brand-gradient text-white shadow-btn-brand hover:scale-105"
          >
            <Heart className="w-8 h-8" fill="currentColor" />
          </ActionButton>
        </div>
      )}
    </div>
  );
};

const ActionButton = ({
  children,
  onClick,
  label,
  className = "",
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  className?: string;
}) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`rounded-full flex items-center justify-center shadow-soft transition active:scale-90 ${className}`}
  >
    {children}
  </button>
);
