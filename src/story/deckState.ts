export interface DeckState {
  index: number;
  progress: number;
  direction: -1 | 0 | 1;
  isTransitioning: boolean;
  reducedMotion: boolean;
  plainView: boolean;
}

const listeners = new Set<(state: DeckState) => void>();

export const deckState: DeckState = {
  index: 0,
  progress: 0,
  direction: 0,
  isTransitioning: false,
  reducedMotion: false,
  plainView: false,
};

export function subscribeDeckState(listener: (state: DeckState) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateDeckState(patch: Partial<DeckState>): void {
  Object.assign(deckState, patch);
  listeners.forEach((listener) => listener(deckState));
}
