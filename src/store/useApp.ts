import { create } from "zustand";
import { Profile, profiles as seed } from "@/data/profiles";

export type Message = {
  id: string;
  fromMe: boolean;
  text: string;
  ts: number;
};

export type Match = {
  profile: Profile;
  matchedAt: number;
  messages: Message[];
};

type Screen = "swipe" | "matches" | "profile";

type State = {
  deck: Profile[]; // remaining profiles to swipe
  matches: Match[];
  activeMatchId: string | null;
  screen: Screen;
  pendingMatch: Profile | null; // for "It's a Match!" overlay

  swipe: (dir: "like" | "nope") => void;
  resetDeck: () => void;
  setScreen: (s: Screen) => void;
  openChat: (id: string | null) => void;
  sendMessage: (matchId: string, text: string) => void;
  dismissMatch: () => void;
  startChatFromMatch: () => void;
};

/** Seed a couple of demo messages so chats feel alive. */
const seedMessages = (p: Profile): Message[] => {
  const now = Date.now();
  return [
    { id: "m1", fromMe: false, text: `Hey! Cool dass es gematcht hat 😄`, ts: now - 1000 * 60 * 12 },
    { id: "m2", fromMe: false, text: `Was machst du gerade in der Ausbildung so?`, ts: now - 1000 * 60 * 10 },
  ];
};

export const useApp = create<State>((set, get) => ({
  deck: [...seed],
  matches: [],
  activeMatchId: null,
  screen: "swipe",
  pendingMatch: null,

  swipe: (dir) => {
    const [top, ...rest] = get().deck;
    if (!top) return;
    let pendingMatch: Profile | null = null;
    let matches = get().matches;

    // Double opt-in: like + likesMeBack => match
    if (dir === "like" && top.likesMeBack) {
      pendingMatch = top;
      matches = [
        { profile: top, matchedAt: Date.now(), messages: seedMessages(top) },
        ...matches,
      ];
    }
    set({ deck: rest, matches, pendingMatch });
  },

  resetDeck: () => set({ deck: [...seed] }),
  setScreen: (s) => set({ screen: s, activeMatchId: null }),
  openChat: (id) => set({ activeMatchId: id, screen: "matches" }),

  sendMessage: (matchId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    set({
      matches: get().matches.map((m) =>
        m.profile.id === matchId
          ? {
              ...m,
              messages: [
                ...m.messages,
                { id: crypto.randomUUID(), fromMe: true, text: trimmed, ts: Date.now() },
              ],
            }
          : m
      ),
    });
    // Simulated reply for realism
    setTimeout(() => {
      const replies = [
        "Klingt gut! 😊",
        "Haha, voll mein Humor.",
        "Cool, erzähl mir mehr!",
        "Ja, sehe ich genauso.",
        "Wann hast du nochmal Berufsschule?",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      set({
        matches: get().matches.map((m) =>
          m.profile.id === matchId
            ? {
                ...m,
                messages: [
                  ...m.messages,
                  { id: crypto.randomUUID(), fromMe: false, text: reply, ts: Date.now() },
                ],
              }
            : m
        ),
      });
    }, 1200 + Math.random() * 800);
  },

  dismissMatch: () => set({ pendingMatch: null }),
  startChatFromMatch: () => {
    const p = get().pendingMatch;
    if (!p) return;
    set({ pendingMatch: null, screen: "matches", activeMatchId: p.id });
  },
}));
