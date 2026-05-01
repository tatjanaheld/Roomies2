/**
 * Lightweight haptic feedback helper.
 * Uses the Vibration API where available (Android Chrome, most Android browsers).
 * Silently no-ops on iOS Safari (no Web API support) and desktop.
 */
type Pattern = "tick" | "soft" | "success" | "warn";

const PATTERNS: Record<Pattern, number | number[]> = {
  tick: 8,           // subtle: when threshold is crossed
  soft: 12,          // soft tap: snap-back
  success: [14, 40, 22], // like / match
  warn: [10, 30, 10],    // nope
};

export const haptic = (pattern: Pattern) => {
  if (typeof navigator === "undefined") return;
  const vibrate = (navigator as Navigator & { vibrate?: (p: number | number[]) => boolean }).vibrate;
  if (typeof vibrate !== "function") return;
  try {
    vibrate.call(navigator, PATTERNS[pattern]);
  } catch {
    /* ignore */
  }
};
