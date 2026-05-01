import { useApp } from "@/store/useApp";
import { ArrowLeft, MapPin, Euro, Maximize2, Calendar, Home, Briefcase, GraduationCap } from "lucide-react";

export const WGDetailSheet = () => {
  const wg = useApp((s) => s.detailWg);
  const close = useApp((s) => s.openWgDetail);

  if (!wg) return null;

  return (
    <div className="absolute inset-0 z-[200] bg-background animate-fade-in flex flex-col">
      {/* Hero */}
      <div className="relative h-72 shrink-0">
        <img src={wg.images[0]} alt={wg.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        <button
          onClick={() => close(null)}
          aria-label="Zurück"
          className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-foreground shadow-soft active:scale-90 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <h1 className="text-2xl font-extrabold leading-tight drop-shadow">{wg.title}</h1>
          <p className="text-sm opacity-95 inline-flex items-center gap-1 mt-1">
            <MapPin className="w-4 h-4" /> {wg.district}, {wg.city}
          </p>
        </div>
      </div>

      {/* Scroll content */}
      <div className="flex-1 overflow-y-auto scroll-clean px-5 py-5 pb-8">
        {/* Facts */}
        <div className="grid grid-cols-2 gap-2.5">
          <Fact icon={<Euro className="w-4 h-4" />} label="Miete warm" value={`${wg.rent} €`} />
          <Fact icon={<Maximize2 className="w-4 h-4" />} label="Zimmer" value={`${wg.size} m²`} />
          <Fact icon={<Home className="w-4 h-4" />} label="WG-Größe" value={`${wg.rooms} Zimmer`} />
          <Fact icon={<Calendar className="w-4 h-4" />} label="Frei ab" value={wg.availableFrom} />
        </div>

        {/* Vibe */}
        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">WG-Vibe</h2>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {wg.vibe.map((t) => (
            <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
              {t}
            </span>
          ))}
        </div>

        {/* Description */}
        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Über die WG</h2>
        <p className="mt-2 text-[15px] leading-snug text-foreground">{wg.description}</p>

        {/* Residents */}
        <h2 className="mt-7 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Deine zukünftigen Mitbewohner:innen
        </h2>
        <div className="mt-3 space-y-3">
          {wg.residents.map((r) => (
            <div key={r.id} className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
              <div className="flex gap-3 p-3">
                <img src={r.image} alt={r.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <h3 className="font-extrabold text-lg leading-tight">{r.name}</h3>
                    <span className="text-sm text-muted-foreground">{r.age}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground inline-flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> {r.profession}
                    <span className="mx-1">·</span>
                    <GraduationCap className="w-3 h-3" /> {r.year}
                  </div>
                  <p className="mt-1.5 text-sm text-foreground leading-snug line-clamp-3">{r.bio}</p>
                </div>
              </div>
              <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                {r.interests.map((i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Fact = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="rounded-2xl bg-card border border-border p-3">
    <div className="text-[11px] font-semibold text-muted-foreground inline-flex items-center gap-1 uppercase tracking-wider">
      {icon} {label}
    </div>
    <div className="mt-0.5 font-extrabold text-base">{value}</div>
  </div>
);
