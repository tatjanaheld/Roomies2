import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";

type Pattern = "tick" | "soft" | "success" | "warn";

export const haptic = async (pattern: Pattern): Promise<void> => {
  try {
    switch (pattern) {
      case "tick":
        await Haptics.impact({ style: ImpactStyle.Light });
        break;
      case "soft":
        await Haptics.impact({ style: ImpactStyle.Medium });
        break;
      case "success":
        await Haptics.notification({ type: NotificationType.Success });
        break;
      case "warn":
        await Haptics.notification({ type: NotificationType.Warning });
        break;
    }
  } catch {
    // Fallback für Web: Web Vibration API
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      const patterns: Record<Pattern, number | number[]> = {
        tick: 8,
        soft: 12,
        success: [14, 40, 22],
        warn: [10, 30, 10],
      };
      try {
        navigator.vibrate(patterns[pattern]);
      } catch {
        /* ignoriere */
      }
    }
  }
};
