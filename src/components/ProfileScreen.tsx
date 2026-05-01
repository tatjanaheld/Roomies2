import { currentUser } from "@/data/profiles";
import { useApp } from "@/store/useApp";
import { useAuth } from "@/hooks/useAuth";
import { Briefcase, MapPin, GraduationCap, Settings, RotateCcw, Home, Search, Repeat, LogOut } from "lucide-react";

export const ProfileScreen = () => {
  const matches = useApp((s) => s.matches);
  const reset = useApp((s) => s.resetDeck);
  const role = useApp((s) => s.role);
  const resetRole = useApp((s) => s.resetRole);
  const { user, signOut } = useAuth();

  const isSeeker = role === "seeker";

  return (
    <div className="flex flex-col h-full overflow-y-auto scroll-clean">
      <div className="relative h-44 bg-brand-gradient">
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white" aria-label="Einstellungen">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 -mt-14 pb-6">
        <div className="w-28 h-28 rounded-full bg-card border-4 border-card shadow-card-soft overflow-hidden flex items-center justify-center bg-secondary">
          <span className="text-4xl font-extrabold bg-brand-gradient bg-clip-text text-transparent">Du</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold">
          {user?.user_metadata?.name || user?.email?.split("@")[0] || currentUser.name}
        </h1>
        <p className="text-sm text-muted-foreground">{user?.email ?? "Dein AzubiConnect-Profil"}</p>

        {/* Role badge */}
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-foreground text-xs font-bold">
          {isSeeker ? <Search className="w-3.5 h-3.5" /> : <Home className="w-3.5 h-3.5" />}
          {isSeeker ? "Ich suche eine WG" : "Ich biete eine WG an"}
        </div>

        <div className="mt-5 space-y-2 text-sm">
          <Row icon={<Briefcase className="w-4 h-4" />} label={currentUser.profession} />
          <Row icon={<GraduationCap className="w-4 h-4" />} label={currentUser.year} />
          <Row icon={<MapPin className="w-4 h-4" />} label={currentUser.city} />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Stat value={matches.length} label="Matches" />
          <Stat value="∞" label="Möglichkeiten" />
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-card shadow-soft border border-border">
          <h3 className="font-bold">Über mich</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Anwendungsentwickler:in im 2. Lehrjahr. {isSeeker ? "Suche WG in Berlin" : "Vermiete ein Zimmer in meiner WG"} & Lernpartner für die Zwischenprüfung.
            Liebe Specialty Coffee, Indie-Games und lange Spaziergänge.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(isSeeker ? ["WG-Suche", "Lernpartner", "Coffee", "Indie-Games"] : ["WG-Anbieter", "Ruhig", "Sauber", "Kaffeeliebhaber"]).map((t) => (
              <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={reset}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-secondary text-foreground font-semibold active:scale-95 transition"
        >
          <RotateCcw className="w-4 h-4" /> Deck zurücksetzen
        </button>

        <button
          onClick={resetRole}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-card border border-border text-foreground font-semibold active:scale-95 transition"
        >
          <Repeat className="w-4 h-4" /> Rolle wechseln
        </button>

        <button
          onClick={signOut}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-card border border-border text-nope font-semibold active:scale-95 transition"
        >
          <LogOut className="w-4 h-4" /> Abmelden
        </button>
      </div>
    </div>
  );
};

const Row = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex items-center gap-2 text-foreground">
    <span className="text-muted-foreground">{icon}</span>
    <span className="font-medium">{label}</span>
  </div>
);

const Stat = ({ value, label }: { value: React.ReactNode; label: string }) => (
  <div className="rounded-2xl bg-card shadow-soft border border-border p-4 text-center">
    <div className="text-2xl font-extrabold bg-brand-gradient bg-clip-text text-transparent">{value}</div>
    <div className="text-xs text-muted-foreground font-medium mt-0.5">{label}</div>
  </div>
);
