import type { CSSProperties } from "react";
import type { StoryTransition } from "@/story/slides";

export type TransitionName = StoryTransition;

const ease = (progress: number) => {
  const value = Math.min(Math.max(progress, 0), 1);
  const smoothStep = value * value * (3 - 2 * value);
  return (value + smoothStep) * 0.5;
};

export function incomingStyle(
  name: TransitionName,
  progress: number
): CSSProperties {
  const t = ease(progress);
  const opacity = t;

  switch (name) {
    case "zoom-through":
      return {
        opacity,
        transform: `scale(${0.82 + 0.18 * t}) perspective(1200px) translateZ(${(-120 + 120 * t).toFixed(1)}px)`,
      };
    case "parallax-slide":
      return {
        opacity,
        transform: `translate3d(${(22 - 22 * t).toFixed(1)}%, 0, 0) scale(${0.96 + 0.04 * t})`,
      };
    case "pull-back":
      return {
        opacity,
        transform: `scale(${1.16 - 0.16 * t}) perspective(1200px) translateZ(${(-100 + 100 * t).toFixed(1)}px)`,
      };
    case "curtain-rise":
      return { clipPath: `inset(${(100 - 100 * t).toFixed(1)}% 0 0 0)` };
    case "split-doors":
      return { clipPath: `inset(0 ${(50 - 50 * t).toFixed(1)}% 0 ${(50 - 50 * t).toFixed(1)}%)` };
    case "iris":
      return { clipPath: `circle(${(t * 150).toFixed(1)}% at 62% 50%)` };
    case "vertical-slide":
      return {
        opacity,
        transform: `translate3d(0, ${(18 - 18 * t).toFixed(1)}%, 0) scale(${0.98 + 0.02 * t})`,
      };
    case "diagonal-wipe":
      return {
        clipPath: `polygon(${(100 - 150 * t).toFixed(1)}% 0, 100% 0, 100% 100%, ${(100 - 150 * t).toFixed(1)}% 100%)`,
      };
    case "uncover":
      return {
        opacity,
        transform: `translate3d(0, ${(-30 + 30 * t).toFixed(1)}%, 0)`,
      };
    case "directional":
      return {
        opacity,
        transform: `translate3d(${(18 - 18 * t).toFixed(1)}%, 0, 0) scale(${0.97 + 0.03 * t})`,
      };
    case "circle-wipe":
      return { clipPath: `circle(${(t * 150).toFixed(1)}% at 12% 88%)` };
    case "zoom-out":
      return {
        opacity,
        transform: `scale(${1.12 - 0.12 * t}) translateY(${(8 - 8 * t).toFixed(1)}%)`,
      };
    case "card-flip":
      return {
        opacity,
        transform: `perspective(1000px) rotateY(${(-16 + 16 * t).toFixed(1)}deg) translateX(${(28 - 28 * t).toFixed(1)}px) scale(${0.96 + 0.04 * t})`,
      };
    case "corner-reveal":
      return {
        clipPath: `polygon(0 0, ${(150 * t).toFixed(1)}% 0, 100% 100%, 0 100%)`,
      };
    case "rise-and-settle":
      return {
        opacity,
        filter: `blur(${(4 - 4 * t).toFixed(1)}px)`,
        transform: `translate3d(0, ${(36 - 36 * t).toFixed(1)}px, 0) scale(${0.97 + 0.03 * t})`,
      };
    case "rotate-in":
      return {
        opacity,
        transform: `rotate(${(-5 + 5 * t).toFixed(1)}deg) translate3d(0, ${(20 - 20 * t).toFixed(1)}px, 0) scale(${0.94 + 0.06 * t})`,
      };
  }
}
