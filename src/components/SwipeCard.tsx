import { useEffect, useRef, useState } from "react";
import { Profile } from "@/data/profiles";
import { Heart, X, MapPin, Briefcase } from "lucide-react";

type Props = {
  profile: Profile;
  /** stack depth: 0 = top card, 1 = behind, etc. */
  depth: number;
  isTop: boolean;
  onSwipe: (dir: "like" | "nope") => void;
  /** External trigger (button click) */
  triggerSwipe?: "like" | "nope" | null;
  onTriggerHandled?: () => void;
};

const SWIPE_THRESHOLD_X = 110;   // px
const VELOCITY_THRESHOLD = 0.5;  // px/ms
const FLY_DISTANCE = 800;

/**
 * SwipeCard — handles drag (mouse + touch), rotation, and fly-out.
 * Translates pointer movement into a tilt; releases either snap back or fly off.
 */
export const SwipeCard = ({ profile, depth, isTop, onSwipe, triggerSwipe, onTriggerHandled }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [flyOut, setFlyOut] = useState<null | "like" | "nope">(null);
  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, t: 0 });

  // Programmatic swipe (from buttons)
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
    start.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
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
      // snap back
      setDrag({ x: 0, y: 0 });
    }
  };

  // Compute transform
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

  // Stack depth: scale + offset for cards behind
  if (!isTop && !flyOut) {
    const scale = 1 - depth * 0.04;
    const ty = depth * 10;
    transform = `translateY(${ty}px) scale(${scale})`;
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
      </div>
    </div>
  );
};
