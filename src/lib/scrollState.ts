export interface ScrollState {
  progress: number;
  velocity: number;
  direction: -1 | 0 | 1;
  scrollY: number;
  lastActivityTime: number;
  pointerX: number;
  pointerY: number;
}

export const scrollState: ScrollState = {
  progress: 0,
  velocity: 0,
  direction: 0,
  scrollY: 0,
  lastActivityTime: typeof performance !== "undefined" ? performance.now() : 0,
  pointerX: 0,
  pointerY: 0,
};

type ActivityListener = () => void;
const activityListeners = new Set<ActivityListener>();

export function subscribeScrollActivity(fn: ActivityListener): () => void {
  activityListeners.add(fn);
  return () => activityListeners.delete(fn);
}

export function notifyScrollActivity(): void {
  scrollState.lastActivityTime = performance.now();
  activityListeners.forEach((fn) => fn());
}

export function updateScrollMetrics(
  scrollY: number,
  maxScroll: number,
  velocity: number,
  direction: -1 | 0 | 1
): void {
  scrollState.scrollY = scrollY;
  scrollState.progress =
    maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
  scrollState.velocity = scrollState.velocity * 0.6 + velocity * 0.4;
  scrollState.direction = direction;
  notifyScrollActivity();
}

export function updatePointerMetrics(x: number, y: number): void {
  scrollState.pointerX = x;
  scrollState.pointerY = y;
  notifyScrollActivity();
}
