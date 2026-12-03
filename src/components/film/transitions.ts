import type { CSSProperties } from "react";

export type TransitionName =
  | "zoom-through"
  | "pixel-shatter"
  | "directional"
  | "circle-wipe"
  | "diagonal-wipe"
  | "zoom-out"
  | "pixel-assemble"
  | "vertical-slide"
  | "parallax-slide"
  | "curtain-rise"
  | "pull-back"
  | "split-doors"
  | "iris"
  | "uncover";

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(Math.max(value, min), max);
}

export function easeInOut(value: number): number {
  const t = clamp(value);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function outgoingStyle(name: TransitionName, progress: number): CSSProperties {
  const p = easeInOut(progress);
  switch (name) {
    case "zoom-through":
      return { opacity: 1 - p, transform: `scale(${1 + p * 0.6}) perspective(1200px) translateZ(${p * 80}px)`, filter: `blur(${p * 8}px)` };
    case "pixel-shatter":
      return { opacity: 1 - p * 0.92, transform: `scale(${1 - p * 0.04}) rotate(${p * 1.5}deg)`, clipPath: `inset(0 ${p * 38}% 0 0)` };
    case "directional":
      return { opacity: 1 - p * 0.8, transform: `translate3d(${-p * 14}%, 0, 0) scale(${1 - p * 0.03})` };
    case "circle-wipe":
      return { opacity: 1 - p * 0.65, clipPath: `circle(${100 - p * 100}% at 12% 88%)` };
    case "diagonal-wipe":
      return { opacity: 1 - p, clipPath: `polygon(0 0, ${100 - p * 140}% 0, ${100 - p * 140}% 100%, 0 100%)` };
    case "zoom-out":
      return { opacity: 1 - p, transform: `scale(${1 - p * 0.18}) translateY(${-p * 2}%)`, filter: `blur(${p * 3}px)` };
    case "pixel-assemble":
      return { opacity: 1 - p, transform: `translateY(${-p * 4}%) scale(${1 - p * 0.06})`, clipPath: `inset(${p * 100}% 0 0 0)` };
    case "vertical-slide":
      return { opacity: 1 - p, transform: `translate3d(0, ${-p * 16}%, 0) scale(${1 - p * 0.02})` };
    case "parallax-slide":
      return { opacity: 1 - p * 0.7, transform: `translate3d(${-p * 18}%, 0, 0) scale(${1 - p * 0.04})` };
    case "curtain-rise":
      return { opacity: 1 - p * 0.35, transform: `scale(${1 - p * 0.08})`, clipPath: `inset(0 0 ${p * 100}% 0)` };
    case "pull-back":
      return { opacity: 1 - p, transform: `scale(${1 - p * 0.16}) perspective(1200px) translateZ(${-p * 100}px)`, filter: `blur(${p * 2}px)` };
    case "split-doors":
      return { opacity: 1 - p * 0.8, clipPath: `polygon(0 0, ${50 - p * 50}% 0, ${50 - p * 50}% 100%, 0 100%, 0 0, ${50 + p * 50}% 0, 100% 0, 100% 100%, ${50 + p * 50}% 100%)` };
    case "iris":
      return { opacity: 1 - p, clipPath: `circle(${100 - p * 100}% at 62% 50%)` };
    case "uncover":
      return { opacity: 1 - p, transform: `translate3d(0, ${p * 100}%, 0)` };
  }
}

export function incomingStyle(name: TransitionName, progress: number): CSSProperties {
  const p = easeInOut(progress);
  switch (name) {
    case "zoom-through":
      return { opacity: p, transform: `scale(${0.82 + p * 0.18}) perspective(1200px) translateZ(${-120 + p * 120}px)` };
    case "pixel-shatter":
      return { opacity: p, transform: `scale(${0.96 + p * 0.04})`, clipPath: `inset(0 ${100 - p * 100}% 0 0)` };
    case "directional":
      return { opacity: p, transform: `translate3d(${18 - p * 18}%, 0, 0) scale(${0.97 + p * 0.03})` };
    case "circle-wipe":
      return { opacity: 1, clipPath: `circle(${p * 120}% at 12% 88%)` };
    case "diagonal-wipe":
      return { opacity: 1, clipPath: `polygon(${100 - p * 140}% 0, 100% 0, 100% 100%, ${100 - p * 140}% 100%)` };
    case "zoom-out":
      return { opacity: p, transform: `scale(${1.12 - p * 0.12}) translateY(${8 - p * 8}%)` };
    case "pixel-assemble":
      return { opacity: p, transform: `translateY(${8 - p * 8}%)`, clipPath: `inset(0 0 ${100 - p * 100}% 0)` };
    case "vertical-slide":
      return { opacity: p, transform: `translate3d(0, ${18 - p * 18}%, 0) scale(${0.98 + p * 0.02})` };
    case "parallax-slide":
      return { opacity: p, transform: `translate3d(${22 - p * 22}%, 0, 0) scale(${0.96 + p * 0.04})` };
    case "curtain-rise":
      return { opacity: 1, clipPath: `inset(${100 - p * 100}% 0 0 0)` };
    case "pull-back":
      return { opacity: p, transform: `scale(${1.16 - p * 0.16}) perspective(1200px) translateZ(${-100 + p * 100}px)` };
    case "split-doors":
      return { opacity: 1, clipPath: `inset(0 ${50 - p * 50}% 0 ${50 - p * 50}%)` };
    case "iris":
      return { opacity: 1, clipPath: `circle(${p * 120}% at 62% 50%)` };
    case "uncover":
      return { opacity: p, transform: `translate3d(0, ${-30 + p * 30}%, 0)` };
  }
}
