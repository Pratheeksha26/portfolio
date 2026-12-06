import { useEffect, useState } from "react";

export const ROBOT_MODEL_URL = "/ai_robot.glb";
export const GRAPHICS_STORAGE_KEY = "portfolio-3d-enabled";

export type GraphicsTier = "full" | "lite" | "off";

type Listener = () => void;
const listeners = new Set<Listener>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function is3DEffectsUserEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = window.localStorage.getItem(GRAPHICS_STORAGE_KEY);
    return stored !== "false";
  } catch {
    return true;
  }
}

export function set3DEffectsEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GRAPHICS_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage errors in private browsing
  }
  notifyListeners();
}

export function toggle3DEffects(): boolean {
  const next = !is3DEffectsUserEnabled();
  set3DEffectsEnabled(next);
  return next;
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function computeGraphicsTier(): GraphicsTier {
  if (typeof window === "undefined") return "off";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return "off";

  if (!is3DEffectsUserEnabled()) return "off";

  if (!hasWebGLSupport()) return "off";

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const desktopWidth = window.matchMedia("(min-width: 1024px)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;

  if (finePointer && desktopWidth && cores >= 6) {
    return "full";
  }

  return "lite";
}

export function useGraphicsTier(): GraphicsTier {
  const [tier, setTier] = useState<GraphicsTier>(() => computeGraphicsTier());

  useEffect(() => {
    const update = () => setTier(computeGraphicsTier());
    update();

    const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMql = window.matchMedia("(min-width: 1024px)");
    const pointerMql = window.matchMedia("(pointer: fine)");

    motionMql.addEventListener("change", update);
    desktopMql.addEventListener("change", update);
    pointerMql.addEventListener("change", update);
    listeners.add(update);

    const onStorage = (e: StorageEvent) => {
      if (e.key === GRAPHICS_STORAGE_KEY) update();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      motionMql.removeEventListener("change", update);
      desktopMql.removeEventListener("change", update);
      pointerMql.removeEventListener("change", update);
      listeners.delete(update);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return tier;
}

/**
 * Reads a CSS custom property (expected in HSL space like "188 86% 53%")
 * and returns a CSS color string safe for THREE.Color.
 */
export function readCssHslColor(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  if (!raw) return fallback;
  return `hsl(${raw.replace(/\s+/g, ", ")})`;
}

/**
 * Schedules a low-priority preload of the robot GLB after first paint.
 */
export function scheduleRobotPreload(): () => void {
  if (typeof window === "undefined") return () => {};
  let cancelled = false;

  const run = () => {
    if (cancelled) return;
    fetch(ROBOT_MODEL_URL, { priority: "low" } as RequestInit).catch(() => {});
  };

  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(run, { timeout: 2000 });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(id);
    };
  }

  const timer = globalThis.setTimeout(run, 300);
  return () => {
    cancelled = true;
    globalThis.clearTimeout(timer);
  };
}
