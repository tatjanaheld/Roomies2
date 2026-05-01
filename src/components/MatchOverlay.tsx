import { useApp } from "@/store/useApp";
import { Heart, MessageCircle } from "lucide-react";

/**
 * Full-screen "It's a Match!" overlay.
 * Pauses swipe flow; user must dismiss or start chat.
 */
export const MatchOverlay = () => {
  const pending = useApp((s) => s.pendingMatch);
  const dismiss = useApp((s) => s.dismissMatch);
  const startChat = useApp((s) => s.startChatFromMatch);

  if (!pending) return null;

  return (
    <div className="absolute inset-0 z-[300] bg-match-gradient animate-fade-in flex flex-col items-center justify-center px-6 text-white overflow-y-auto">
      <div className="my-auto w-full flex flex-col items-center">
        {/* Title */}
        <div className="animate-match-pop text-center">
          <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-lg">
            It's a Match!
          </h1>
          <p className="mt-2 text-base opacity-95">
            Du und {pending.name} habt euch gegenseitig geliked.
          </p>
        </div>

        {/* Avatars */}
        <div className="mt-8 flex items-center gap-4 animate-scale-in">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-white/30 animate-pulse-ring" />
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <div className="w-full h-full bg-white/20 flex items-center justify-center text-2xl font-extrabold">
                Du
              </div>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-white/30 animate-pulse-ring" />
            <img
              src={pending.image}
              alt={pending.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 w-full max-w-sm flex flex-col gap-3 animate-fade-in">
          <button
            onClick={startChat}
            className="w-full py-4 rounded-full bg-white text-primary font-bold text-base shadow-2xl active:scale-95 transition inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" /> {pending.name} anschreiben
          </button>
          <button
            onClick={dismiss}
            className="w-full py-4 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white font-semibold active:scale-95 transition"
          >
            Weiter swipen
          </button>
        </div>
      </div>
    </div>
  );
};
