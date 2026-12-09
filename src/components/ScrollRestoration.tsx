import { useEffect } from "react";
import { PORTFOLIO_SCROLL_POSITION_KEY } from "@/lib/scroll-restoration";

type ScrollHistoryState = Record<string, unknown> & {
  [PORTFOLIO_SCROLL_POSITION_KEY]?: number;
};

export function ScrollRestoration() {
  useEffect(() => {
    const { history } = window;
    const previousRestoration = history.scrollRestoration;
    let saveFrame = 0;
    let restoreFrame = 0;

    history.scrollRestoration = "manual";

    const savePosition = () => {
      const currentState: ScrollHistoryState =
        history.state && typeof history.state === "object"
          ? history.state
          : {};
      if (
        currentState[PORTFOLIO_SCROLL_POSITION_KEY] === window.scrollY
      )
        return;
      history.replaceState(
        {
          ...currentState,
          [PORTFOLIO_SCROLL_POSITION_KEY]: window.scrollY,
        },
        "",
      );
    };

    const scheduleSave = () => {
      if (saveFrame) return;
      saveFrame = window.requestAnimationFrame(() => {
        saveFrame = 0;
        savePosition();
      });
    };

    const restorePosition = () => {
      const state = history.state as ScrollHistoryState | null;
      const savedPosition = state?.[PORTFOLIO_SCROLL_POSITION_KEY];
      if (typeof savedPosition !== "number" || !Number.isFinite(savedPosition))
        return;

      window.cancelAnimationFrame(restoreFrame);
      restoreFrame = window.requestAnimationFrame(() => {
        restoreFrame = window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedPosition, behavior: "instant" });
        });
      });
    };

    window.addEventListener("scroll", scheduleSave, { passive: true });
    window.addEventListener("pagehide", savePosition);
    window.addEventListener("popstate", restorePosition);
    window.addEventListener("pageshow", restorePosition);
    restorePosition();

    return () => {
      window.removeEventListener("scroll", scheduleSave);
      window.removeEventListener("pagehide", savePosition);
      window.removeEventListener("popstate", restorePosition);
      window.removeEventListener("pageshow", restorePosition);
      window.cancelAnimationFrame(saveFrame);
      window.cancelAnimationFrame(restoreFrame);
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}
