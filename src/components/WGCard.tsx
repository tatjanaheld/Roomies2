import { useEffect, useRef, useState } from "react";
import { WG } from "@/data/wgs";
import { MapPin, Euro, Maximize2, Users, Info } from "lucide-react";

type Props = {
  wg: WG;
  depth: number;
  isTop: boolean;
  onSwipe: (dir: "like" | "nope") => void;
  triggerSwipe?: "like" | "nope" | null;
  onTriggerHandled?: () => void;
  onOpenDetail: (wg: WG) => void;
};

const SWIPE_THRESHOLD_X = 110;
const VELOCITY_THRESHOLD = 0.5;
const FLY_DISTANCE = 800;

export const WGCard = ({ wg, depth, isTop, onSwipe, triggerSwipe, onTriggerHandled, onOpenDetail }: Props) => {
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [flyOut, setFlyOut] = useState<null | "like" | "nope">(null);
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, t: 0 });
  const moved = useRef(false);

  useEffect(() => {
    if (!isTop || !triggerSwipe) return;
    setFlyOut(triggerSwipe);
    const dir = triggerSwipe;
    const id = window.setTimeout(() => {
      onSwipe(dir);
      onTriggerHandled?.();
    }, 280);
    return () => window.clearTimeout(id);
  }, [triggerSwipe, isTop, onSwipe, onTriggerHandled]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!isTop || flyOut) return;
    dragging.current = true;
    moved.current = false;
    start.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved.current = true;
    setDrag({ x: dx, y: dy });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    const dx = e.clientX - start.current.x;
    const dt = performance.now() - start.current.t || 1;
    const vx = dx / dt;

    const passDistance = Math.abs(dx) > SWIPE_THRESHOLD_X;
    const passVelocity = Math.abs(vx) > VELOCITY_THRESHOLD && Math.abs(dx) > 40;

    if (passDistance || passVelocity) {
      const dir = dx > 0 ? "like" : "nope";
      setFlyOut(dir);
      window.setTimeout(() => onSwipe(dir), 280);
    } else {
      setDrag({ x: 0, y: 0 });
    }
  };

  const handleInfoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenDetail(wg);
  };

  const rotation = (drag.x / 20).toFixed(2);
  const likeOpacity = Math.min(Math.max(drag.x / SWIPE_THRESHOLD_X, 0), 1);
  const nopeOpacity = Math.min(Math.max(-drag.x / SWIPE_THRESHOLD_X, 0), 1);

  let transform = `translate(${drag.x}px, ${drag.y}px) rotate(${rotation}deg)`;
  let transition = dragging.current ? "none" : "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s";
  let opacity = 1;

  if (flyOut) {
    const fx = flyOut === "like" ? FLY_DISTANCE : -FLY_DISTANCE;
    transform = `translate(${fx}px, ${drag.y}px) rotate(${flyOut === "like" ? 25 : -25}deg)`;
    transition = "transform 0.4s ease-out, opacity 0.4s";
    opacity = 0;
  }

  if (!isTop && !flyOut) {
    const scale = 1 - depth * 0.04;
    const ty = depth * 10;
    transform = `translateY(${ty}px) scale(${scale})`;
    transition = "transform 0.3s ease-out";
  }

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="absolute inset-0 rounded-[2rem] overflow-hidden bg-card shadow-card-soft no-select tap-highlight-none touch-none"
      style={{
        transform,
        transition,
        opacity,
        zIndex: 100 - depth,
        cursor: isTop ? (dragging.current ? "grabbing" : "grab") : "default",
      }}
    >
      <img
        src={wg.images[0]}
        alt={wg.title}
        draggable={false}
        loading={depth === 0 ? "eager" : "lazy"}
        className="w-full h-full object-cover pointer-events-none"
      />

      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-card-fade)" }} />

      <div
        className="absolute top-8 left-6 px-4 py-2 border-4 border-like text-like font-extrabold text-3xl rounded-xl rotate-[-18deg] tracking-wider"
        style={{ opacity: likeOpacity }}
      >
        LIKE
      </div>
      <div
        className="absolute top-8 right-6 px-4 py-2 border-4 border-nope text-nope font-extrabold text-3xl rounded-xl rotate-[18deg] tracking-wider"
        style={{ opacity: nopeOpacity }}
      >
        NOPE
      </div>

      {/* Top-right: info button */}
      {isTop && (
        <button
          onClick={handleInfoClick}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Details anzeigen"
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-foreground shadow-soft active:scale-90 transition"
        >
          <Info className="w-5 h-5" />
        </button>
      )}

      {/* Resident avatars top-left */}
      <div className="absolute top-4 left-4 flex -space-x-3 pointer-events-none">
        {wg.residents.slice(0, 3).map((r) => (
          <img
            key={r.id}
            src={r.image}
            alt={r.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-soft"
          />
        ))}
        {wg.residents.length > 3 && (
          <div className="w-10 h-10 rounded-full bg-white text-foreground text-xs font-bold flex items-center justify-center border-2 border-white shadow-soft">
            +{wg.residents.length - 3}
          </div>
        )}
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
        <div className="flex items-end gap-2">
          <h2 className="text-2xl font-extrabold leading-tight drop-shadow line-clamp-2">{wg.title}</h2>
        </div>
        <div className="mt-2 flex items-center gap-3 text-sm font-medium opacity-95 flex-wrap">
          <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{wg.district}, {wg.city}</span>
          <span className="inline-flex items-center gap-1"><Euro className="w-4 h-4" />{wg.rent}</span>
          <span className="inline-flex items-center gap-1"><Maximize2 className="w-4 h-4" />{wg.size}m²</span>
          <span className="inline-flex items-center gap-1"><Users className="w-4 h-4" />{wg.residents.length + 1} Bewohner</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {wg.vibe.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30"
            >
              {tag}
            </span>
          ))}
        </div>
        {isTop && (
          <button
            onClick={handleInfoClick}
            onPointerDown={(e) => e.stopPropagation()}
            className="mt-3 text-xs font-bold uppercase tracking-wider text-white/90 underline underline-offset-2"
          >
            WG & Bewohner ansehen
          </button>
        )}
      </div>
    </div>
  );
};
