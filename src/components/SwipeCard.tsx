import { useEffect, useRef, useState } from "react";
import { Profile } from "@/data/profiles";
import { MapPin, Briefcase, Info } from "lucide-react";
import { haptic } from "@/lib/haptics";

type Props = {
  profile: Profile;
  /** stack depth: 0 = top card, 1 = behind, etc. */
  depth: number;
  isTop: boolean;
  onSwipe: (dir: "like" | "nope") => void;
  /** External trigger (button click) */
  triggerSwipe?: "like" | "nope" | null;
  onTriggerHandled?: () => void;
  onOpenDetail?: (p: Profile) => void;
};

// Tuned for mobile feel — closer to native Tinder behavior.
const SWIPE_THRESHOLD_X = 90;          // px — easier to commit on small screens
const VELOCITY_THRESHOLD = 0.45;       // px/ms — flick-to-swipe
const VELOCITY_MIN_DISTANCE = 28;      // px — minimum drag for a flick to count
const FLY_DISTANCE = 900;
const MIN_FLY_DURATION = 220;          // ms
const MAX_FLY_DURATION = 380;          // ms

/**
 * SwipeCard — handles drag (mouse + touch), rotation, and fly-out.
 * Mobile-first feel: lower thresholds, velocity-aware fly-out, haptic feedback.
 */
export const SwipeCard = ({ profile, depth, isTop, onSwipe, triggerSwipe, onTriggerHandled, onOpenDetail }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [flyOut, setFlyOut] = useState<null | "like" | "nope">(null);
  const [flyDuration, setFlyDuration] = useState(320);
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, t: 0 });
  const lastMove = useRef({ x: 0, y: 0, t: 0 });
  const thresholdHaptic = useRef<null | "like" | "nope">(null);

  // Programmatic swipe (from buttons)
  useEffect(() => {
    if (!isTop || !triggerSwipe) return;
    setFlyDuration(300);
    setFlyOut(triggerSwipe);
    haptic(triggerSwipe === "like" ? "success" : "warn");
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
    const now = performance.now();
    start.current = { x: e.clientX, y: e.clientY, t: now };
    lastMove.current = { x: e.clientX, y: e.clientY, t: now };
    thresholdHaptic.current = null;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    lastMove.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    setDrag({ x: dx, y: dy });

    // Haptic tick when threshold is crossed (only once per side per gesture)
    const crossed: "like" | "nope" | null =
      dx > SWIPE_THRESHOLD_X ? "like" : dx < -SWIPE_THRESHOLD_X ? "nope" : null;
    if (crossed && thresholdHaptic.current !== crossed) {
      thresholdHaptic.current = crossed;
      haptic("tick");
    } else if (!crossed && thresholdHaptic.current) {
      thresholdHaptic.current = null;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    const dx = e.clientX - start.current.x;
    // Use last-move velocity (more accurate for flicks than total delta)
    const recentDt = Math.max(performance.now() - lastMove.current.t, 1);
    const totalDt = Math.max(performance.now() - start.current.t, 1);
    const vx = recentDt < 80 ? (e.clientX - lastMove.current.x) / recentDt : dx / totalDt;

    const passDistance = Math.abs(dx) > SWIPE_THRESHOLD_X;
    const passVelocity = Math.abs(vx) > VELOCITY_THRESHOLD && Math.abs(dx) > VELOCITY_MIN_DISTANCE;

    if (passDistance || passVelocity) {
      const dir: "like" | "nope" = dx > 0 ? "like" : "nope";
      // Faster fly-out for stronger flicks
      const speed = Math.min(Math.max(Math.abs(vx), 0.4), 2.5);
      const duration = Math.round(
        MAX_FLY_DURATION - ((speed - 0.4) / (2.5 - 0.4)) * (MAX_FLY_DURATION - MIN_FLY_DURATION)
      );
      setFlyDuration(duration);
      setFlyOut(dir);
      haptic(dir === "like" ? "success" : "warn");
      window.setTimeout(() => onSwipe(dir), duration);
    } else {
      // snap back
      if (Math.abs(dx) > 30) haptic("soft");
      setDrag({ x: 0, y: 0 });
    }
  };

  // Compute transform
  const rotation = (drag.x / 18).toFixed(2);
  const likeOpacity = Math.min(Math.max(drag.x / SWIPE_THRESHOLD_X, 0), 1);
  const nopeOpacity = Math.min(Math.max(-drag.x / SWIPE_THRESHOLD_X, 0), 1);

  let transform = `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${rotation}deg)`;
  // Snap-back uses spring-like easing; rest stays linear during drag
  let transition = dragging.current
    ? "none"
    : "transform 0.4s cubic-bezier(0.22, 1.4, 0.36, 1), opacity 0.3s";
  let opacity = 1;

  if (flyOut) {
    const fx = flyOut === "like" ? FLY_DISTANCE : -FLY_DISTANCE;
    // Carry over current vertical drag; tilt scales with fly direction
    transform = `translate3d(${fx}px, ${drag.y + (flyOut === "like" ? -40 : -40)}px, 0) rotate(${flyOut === "like" ? 28 : -28}deg)`;
    transition = `transform ${flyDuration}ms cubic-bezier(0.32, 0.72, 0.35, 1), opacity ${flyDuration}ms ease-out`;
    opacity = 0;
  }

  // Stack depth: scale + offset for cards behind
  if (!isTop && !flyOut) {
    const scale = 1 - depth * 0.04;
    const ty = depth * 10;
    transform = `translate3d(0, ${ty}px, 0) scale(${scale})`;
    transition = "transform 0.3s ease-out";
  }

  return (
    <div
      ref={cardRef}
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
        willChange: isTop ? "transform, opacity" : undefined,
        cursor: isTop ? (dragging.current ? "grabbing" : "grab") : "default",
      }}
    >
      <img
        src={profile.image}
        alt={`${profile.name}, ${profile.profession}`}
        draggable={false}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Bottom gradient overlay with info */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-card-fade)" }}
      />

      {/* Info button */}
      {isTop && onOpenDetail && (
        <button
          onClick={(e) => { e.stopPropagation(); haptic("soft"); onOpenDetail(profile); }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Profil-Details anzeigen"
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-foreground shadow-soft active:scale-90 transition"
        >
          <Info className="w-5 h-5" />
        </button>
      )}

      {/* LIKE / NOPE stamps */}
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

      {/* Profile info */}
      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
        <div className="flex items-end gap-2">
          <h2 className="text-3xl font-extrabold leading-tight drop-shadow">{profile.name}</h2>
          <span className="text-2xl font-light pb-0.5">{profile.age}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-sm font-medium opacity-95">
          <span className="inline-flex items-center gap-1"><Briefcase className="w-4 h-4" />{profile.profession}</span>
          <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{profile.city}</span>
        </div>
        <p className="mt-3 text-[15px] leading-snug opacity-95 line-clamp-3">{profile.bio}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {profile.interests.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30"
            >
              {tag}
            </span>
          ))}
        </div>
        {isTop && onOpenDetail && (
          <button
            onClick={(e) => { e.stopPropagation(); haptic("soft"); onOpenDetail(profile); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="mt-3 text-xs font-bold uppercase tracking-wider text-white/90 underline underline-offset-2"
          >
            Profil ansehen
          </button>
        )}
      </div>
    </div>
  );
};
