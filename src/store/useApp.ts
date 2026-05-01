import { create } from "zustand";
import { Profile, profiles as seedProfiles } from "@/data/profiles";
import { WG, wgs as seedWgs } from "@/data/wgs";



export type Role = "seeker" | "landlord";

export type Message = {
  id: string;
  fromMe: boolean;
  text: string;
  ts: number;
};

/** Ein Match kann entweder eine WG (für seeker) oder ein Profil (für landlord) sein. */
export type Match = {
  id: string;
  kind: "wg" | "profile";
  wg?: WG;
  profile?: Profile;
  matchedAt: number;
  messages: Message[];
};

type Screen = "swipe" | "matches" | "profile";

type State = {
  role: Role | null;
  wgDeck: WG[];
  profileDeck: Profile[];
  matches: Match[];
  activeMatchId: string | null;
  screen: Screen;
  pendingMatch: { name: string; image: string } | null;
  detailWg: WG | null;
  detailProfile: Profile | null;

  setRole: (r: Role) => void;
  resetRole: () => void;
  swipe: (dir: "like" | "nope") => void;
  resetDeck: () => void;
  setScreen: (s: Screen) => void;
  openChat: (id: string | null) => void;
  sendMessage: (matchId: string, text: string) => void;
  dismissMatch: () => void;
  startChatFromMatch: () => void;
  openWgDetail: (wg: WG | null) => void;
  openProfileDetail: (p: Profile | null) => void;
};

const ROLE_KEY = "azubiconnect.role";
const initialRole = (): Role | null => {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(ROLE_KEY);
  return v === "seeker" || v === "landlord" ? v : null;
};

const seedMessages = (name: string): Message[] => {
  const now = Date.now();
  return [
    { id: "m1", fromMe: false, text: `Hey! Cool dass es gematcht hat 😄`, ts: now - 1000 * 60 * 12 },
    { id: "m2", fromMe: false, text: `Wann hättest du Zeit für eine Besichtigung?`, ts: now - 1000 * 60 * 10 },
  ];
};

export const useApp = create<State>((set, get) => ({
  role: initialRole(),
  wgDeck: [...seedWgs],
  profileDeck: [...seedProfiles],
  matches: [],
  activeMatchId: null,
  screen: "swipe",
  pendingMatch: null,
  detailWg: null,
  detailProfile: null,

  setRole: (r) => {
    if (typeof window !== "undefined") window.localStorage.setItem(ROLE_KEY, r);
    set({ role: r });
  },
  resetRole: () => {
    if (typeof window !== "undefined") window.localStorage.removeItem(ROLE_KEY);
    set({ role: null });
  },

  swipe: (dir) => {
    const role = get().role;
    if (role === "seeker") {
      const [top, ...rest] = get().wgDeck;
      if (!top) return;
      let pendingMatch = null as State["pendingMatch"];
      let matches = get().matches;
      if (dir === "like" && top.likesMeBack) {
        pendingMatch = { name: top.title, image: top.images[0] };
        matches = [
          { id: top.id, kind: "wg", wg: top, matchedAt: Date.now(), messages: seedMessages(top.title) },
          ...matches,
        ];
      }
      set({ wgDeck: rest, matches, pendingMatch });
    } else {
      const [top, ...rest] = get().profileDeck;
      if (!top) return;
      let pendingMatch = null as State["pendingMatch"];
      let matches = get().matches;
      if (dir === "like" && top.likesMeBack) {
        pendingMatch = { name: top.name, image: top.image };
        matches = [
          { id: top.id, kind: "profile", profile: top, matchedAt: Date.now(), messages: seedMessages(top.name) },
          ...matches,
        ];
      }
      set({ profileDeck: rest, matches, pendingMatch });
    }
  },

  resetDeck: () => set({ wgDeck: [...seedWgs], profileDeck: [...seedProfiles] }),
  setScreen: (s) => set({ screen: s, activeMatchId: null }),
  openChat: (id) => set({ activeMatchId: id, screen: "matches" }),

  sendMessage: (matchId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    set({
      matches: get().matches.map((m) =>
        m.id === matchId
          ? { ...m, messages: [...m.messages, { id: crypto.randomUUID(), fromMe: true, text: trimmed, ts: Date.now() }] }
          : m
      ),
    });
    setTimeout(() => {
      const replies = [
        "Klingt gut! 😊",
        "Super, passt mir.",
        "Cool, erzähl mir mehr!",
        "Ja, das wäre mega.",
        "Wann könntest du vorbeikommen?",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      set({
        matches: get().matches.map((m) =>
          m.id === matchId
            ? { ...m, messages: [...m.messages, { id: crypto.randomUUID(), fromMe: false, text: reply, ts: Date.now() }] }
            : m
        ),
      });
    }, 1200 + Math.random() * 800);
  },

  dismissMatch: () => set({ pendingMatch: null }),
  startChatFromMatch: () => {
    const p = get().pendingMatch;
    if (!p) return;
    // pendingMatch wird gleich nach hinzufügen des matches gesetzt, also matches[0] = neues match
    const newest = get().matches[0];
    set({ pendingMatch: null, screen: "matches", activeMatchId: newest?.id ?? null });
  },
  openWgDetail: (wg) => set({ detailWg: wg }),
  openProfileDetail: (p) => set({ detailProfile: p }),
}));
