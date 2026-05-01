import { useApp } from "@/store/useApp";
import { OnboardingScreen } from "@/components/OnboardingScreen";
import { SwipeScreen } from "@/components/SwipeScreen";
import { MatchesScreen } from "@/components/MatchesScreen";
import { ProfileScreen } from "@/components/ProfileScreen";
import { BottomNav } from "@/components/BottomNav";
import { MatchOverlay } from "@/components/MatchOverlay";
import { WGDetailSheet } from "@/components/WGDetailSheet";
import { ProfileDetailSheet } from "@/components/ProfileDetailSheet";

const Index = () => {
  const screen = useApp((s) => s.screen);
  const role = useApp((s) => s.role);

  return (
    <div className="min-h-screen w-full bg-secondary/60 flex items-center justify-center md:p-6">
      <div className="relative w-full h-[100dvh] md:h-[860px] md:max-h-[92vh] md:w-[420px] md:rounded-[2.5rem] md:shadow-card-soft md:border md:border-border bg-background overflow-hidden flex flex-col">
        {!role ? (
          <OnboardingScreen />
        ) : (
          <>
            <main className="flex-1 min-h-0 overflow-hidden relative">
              {screen === "swipe" && <SwipeScreen />}
              {screen === "matches" && <MatchesScreen />}
              {screen === "profile" && <ProfileScreen />}
              <WGDetailSheet />
              <ProfileDetailSheet />
            </main>
            <BottomNav />
            <MatchOverlay />
          </>
        )}
      </div>
    </div>
  );
};

export default Index;
