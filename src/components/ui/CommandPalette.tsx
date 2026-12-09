import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface CommandPaletteContextValue {
  setOpen: (open: boolean) => void;
  preload: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null,
);

let commandPaletteLoad:
  | Promise<typeof import("./CommandPaletteDialog")>
  | undefined;

function loadCommandPalette() {
  commandPaletteLoad ??= import("./CommandPaletteDialog");
  return commandPaletteLoad;
}

const LazyCommandPalette = lazy(loadCommandPalette);

export function useCommandPalette() {
  const context = useContext(CommandPaletteContext);
  if (!context) {
    throw new Error(
      "useCommandPalette must be used within CommandPaletteProvider",
    );
  }
  return context;
}

export function CommandPaletteProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpenState] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const captureFocus = useCallback(() => {
    const activeElement = document.activeElement;
    restoreFocusRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;
  }, []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (next) {
        captureFocus();
        setHasOpened(true);
      }
      setOpenState(next);
    },
    [captureFocus],
  );

  const preload = useCallback(() => {
    void loadCommandPalette().catch((error: unknown) => {
      console.error("Could not preload the command palette:", error);
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpenState((previous) => {
          if (!previous) {
            captureFocus();
            setHasOpened(true);
          }
          return !previous;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (Reflect.get(window, "requestIdleCallback")) {
      idleId = window.requestIdleCallback(preload, { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(preload, 1200);
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [captureFocus, preload]);

  return (
    <CommandPaletteContext.Provider value={{ setOpen, preload }}>
      {children}
      <Suspense fallback={null}>
        {hasOpened && (
          <LazyCommandPalette
            open={open}
            onOpenChange={setOpen}
            restoreFocusRef={restoreFocusRef}
          />
        )}
      </Suspense>
    </CommandPaletteContext.Provider>
  );
}
