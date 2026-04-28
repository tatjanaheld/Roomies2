import { useApp } from "@/store/useApp";
import { SwipeScreen } from "@/components/SwipeScreen";
import { MatchesScreen } from "@/components/MatchesScreen";
import { ProfileScreen } from "@/components/ProfileScreen";
import { BottomNav } from "@/components/BottomNav";
import { MatchOverlay } from "@/components/MatchOverlay";

const Index = () => {
  const screen = useApp((s) => s.screen);

  return (
    <div className="min-h-screen w-full bg-secondary/60 flex items-center justify-center md:p-6">
      {/* Phone frame for desktop, fullscreen on mobile */}
      <div className="relative w-full h-[100dvh] md:h-[860px] md:max-h-[92vh] md:w-[420px] md:rounded-[2.5rem] md:shadow-card-soft md:border md:border-border bg-background overflow-hidden flex flex-col">
        <main className="flex-1 min-h-0 overflow-hidden">
          {screen === "swipe" && <SwipeScreen />}
          {screen === "matches" && <MatchesScreen />}
          {screen === "profile" && <ProfileScreen />}
        </main>
        <BottomNav />
        <MatchOverlay />
      </div>
    </div>
  );
};

export default Index;
