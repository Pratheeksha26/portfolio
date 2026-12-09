import { useEffect, useState } from "react";

const PLAIN_VIEW_STORAGE_KEY = "portfolio-plain-view";
const PLAIN_VIEW_EVENT = "portfolio:plain-view-change";

function readPlainViewPreference(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.has("view")) return params.get("view") === "plain";

  try {
    return window.localStorage.getItem(PLAIN_VIEW_STORAGE_KEY) === "true";
  } catch (error) {
    console.warn("Could not read the plain-view preference:", error);
    return false;
  }
}

export function usePlainViewPreference() {
  const [enabled, setEnabled] = useState(readPlainViewPreference);

  useEffect(() => {
    const syncPreference = () => setEnabled(readPlainViewPreference());
    window.addEventListener("popstate", syncPreference);
    window.addEventListener("storage", syncPreference);
    window.addEventListener(PLAIN_VIEW_EVENT, syncPreference);
    return () => {
      window.removeEventListener("popstate", syncPreference);
      window.removeEventListener("storage", syncPreference);
      window.removeEventListener(PLAIN_VIEW_EVENT, syncPreference);
    };
  }, []);

  const setPreference = (next: boolean) => {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(PLAIN_VIEW_STORAGE_KEY, String(next));
    } catch (error) {
      console.warn("Could not save the plain-view preference:", error);
    }

    const url = new URL(window.location.href);
    if (next) url.searchParams.set("view", "plain");
    else url.searchParams.delete("view");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    setEnabled(next);
    window.dispatchEvent(new Event(PLAIN_VIEW_EVENT));
  };

  return [enabled, setPreference] as const;
}
