import { useApp } from "@/store/useApp";
import { Home, Search, ArrowRight } from "lucide-react";

export const OnboardingScreen = () => {
  const setRole = useApp((s) => s.setRole);

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Hero */}
      <div className="relative h-[42%] bg-brand-gradient flex flex-col items-center justify-center text-white px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-extrabold mb-4 shadow-2xl">
          A
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Willkommen bei AzubiConnect
        </h1>
        <p className="mt-2 text-sm opacity-95 max-w-xs">
          Finde deine WG oder den passenden Mitbewohner — gemacht für Azubis in Deutschland.
        </p>
      </div>

      {/* Role choice */}
      <div className="flex-1 px-5 pt-7 pb-6 overflow-y-auto scroll-clean">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Was beschreibt dich am besten?
        </h2>

        <RoleCard
          icon={<Search className="w-6 h-6" />}
          title="Ich suche eine WG"
          desc="Swipe durch echte WGs in deiner Stadt, lerne die Bewohner:innen kennen und matche, wenn es passt."
          onClick={() => setRole("seeker")}
          accent="primary"
        />

        <div className="h-3" />

        <RoleCard
          icon={<Home className="w-6 h-6" />}
          title="Ich biete eine WG an"
          desc="Lerne potenzielle Mitbewohner:innen kennen, bevor du sie zur Besichtigung einlädst."
          onClick={() => setRole("landlord")}
          accent="accent"
        />

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Du kannst die Rolle später im Profil ändern.
        </p>
      </div>
    </div>
  );
};

const RoleCard = ({
  icon,
  title,
  desc,
  onClick,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick: () => void;
  accent: "primary" | "accent";
}) => (
  <button
    onClick={onClick}
    className="w-full text-left p-5 rounded-3xl bg-card border border-border shadow-soft active:scale-[0.98] transition flex items-start gap-4 hover:shadow-card-soft"
  >
    <div
      className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-btn-brand ${
        accent === "primary" ? "bg-brand-gradient" : "bg-accent"
      }`}
    >
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-lg leading-tight">{title}</h3>
        <ArrowRight className="w-5 h-5 text-muted-foreground" />
      </div>
      <p className="mt-1 text-sm text-muted-foreground leading-snug">{desc}</p>
    </div>
  </button>
);
