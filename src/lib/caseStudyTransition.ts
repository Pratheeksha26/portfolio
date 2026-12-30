export interface CaseStudyOrigin {
  x: number;
  y: number;
  width: number;
  height: number;
  timestamp: number;
}

const STORAGE_KEY = "case-study-origin";
const MAX_AGE_MS = 5000;

let memoryOrigin: CaseStudyOrigin | null = null;

export function setCaseStudyOrigin(el: Element | null): CaseStudyOrigin | null {
  if (!el || typeof window === "undefined") return null;
  const rect = el.getBoundingClientRect();
  const origin: CaseStudyOrigin = {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    width: rect.width,
    height: rect.height,
    timestamp: Date.now(),
  };
  memoryOrigin = origin;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(origin));
  } catch {
    // Ignore storage errors (private mode / quota).
  }
  return origin;
}

export function consumeCaseStudyOrigin(): CaseStudyOrigin | null {
  if (typeof window === "undefined") return null;

  let origin = memoryOrigin;
  memoryOrigin = null;

  if (!origin) {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        origin = JSON.parse(raw) as CaseStudyOrigin;
      }
    } catch {
      origin = null;
    }
  }

  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }

  if (!origin) return null;
  if (Date.now() - origin.timestamp > MAX_AGE_MS) return null;
  if (!Number.isFinite(origin.x) || !Number.isFinite(origin.y)) return null;

  return origin;
}
