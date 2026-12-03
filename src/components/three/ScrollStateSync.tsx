import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import {
  updatePointerMetrics,
  updateScrollMetrics,
} from "@/lib/scrollState";
import type { GraphicsTier } from "@/lib/3d";

interface ScrollStateSyncProps {
  tier: GraphicsTier;
}

export function ScrollStateSync({ tier }: ScrollStateSyncProps) {
  const lastScrollY = useRef(0);
  const hasLenis = useRef(false);

  useLenis((lenis) => {
    hasLenis.current = true;
    const scrollY = lenis.scroll;
    const maxScroll = lenis.limit || Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const velocity = lenis.velocity;
    const direction: -1 | 0 | 1 =
      velocity > 0.05 ? 1 : velocity < -0.05 ? -1 : 0;

    lastScrollY.current = scrollY;
    updateScrollMetrics(scrollY, maxScroll, velocity, direction);
  });

  useEffect(() => {
    const onNativeScroll = () => {
      if (hasLenis.current) return;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const delta = scrollY - lastScrollY.current;
      lastScrollY.current = scrollY;
      const direction: -1 | 0 | 1 = delta > 0 ? 1 : delta < 0 ? -1 : 0;
      updateScrollMetrics(scrollY, maxScroll, delta, direction);
    };

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    onNativeScroll();
    return () => window.removeEventListener("scroll", onNativeScroll);
  }, []);

  useEffect(() => {
    if (tier !== "full") return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      updatePointerMetrics(x, y);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [tier]);

  return null;
}
