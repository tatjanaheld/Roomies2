import { useApp } from "@/store/useApp";
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Heart } from "lucide-react";

export const ProfileDetailSheet = () => {
  const profile = useApp((s) => s.detailProfile);
  const close = useApp((s) => s.openProfileDetail);

  if (!profile) return null;

  return (
    <div className="absolute inset-0 z-[200] bg-background animate-fade-in flex flex-col">
      {/* Hero */}
      <div className="relative h-80 shrink-0">
        <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <button
          onClick={() => close(null)}
          aria-label="Zurück"
          className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-foreground shadow-soft active:scale-90 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <div className="flex items-end gap-2">
            <h1 className="text-3xl font-extrabold leading-tight drop-shadow">{profile.name}</h1>
            <span className="text-2xl font-light pb-0.5">{profile.age}</span>
          </div>
          <p className="text-sm opacity-95 inline-flex items-center gap-1 mt-1">
            <MapPin className="w-4 h-4" /> {profile.city}
          </p>
        </div>
      </div>

      {/* Scroll content */}
      <div className="flex-1 overflow-y-auto scroll-clean px-5 py-5 pb-8">
        {/* Facts */}
        <div className="space-y-2 text-sm">
          <Row icon={<Briefcase className="w-4 h-4" />} label={profile.profession} />
          <Row icon={<GraduationCap className="w-4 h-4" />} label={profile.year} />
          <Row icon={<MapPin className="w-4 h-4" />} label={profile.city} />
        </div>

        {/* Bio */}
        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Über {profile.name}
        </h2>
        <p className="mt-2 text-[15px] leading-snug text-foreground">{profile.bio}</p>

        {/* Interests */}
        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Interessen
        </h2>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.interests.map((t) => (
            <span
              key={t}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Wunsch-Sektion */}
        <div className="mt-7 rounded-2xl bg-card border border-border p-4 shadow-soft">
          <div className="flex items-center gap-2 text-foreground">
            <Heart className="w-4 h-4 text-primary" />
            <span className="font-bold">Was {profile.name} sucht</span>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground leading-snug">
            Eine WG mit netten Mitbewohner:innen in {profile.city}, in der gemeinsam gekocht und
            gelacht wird – passend zum {profile.year} als {profile.profession}.
          </p>
        </div>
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
