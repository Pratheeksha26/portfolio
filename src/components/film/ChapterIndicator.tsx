import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { toggle3DEffects, useGraphicsTier } from "@/lib/3d";

const CHAPTERS = [
  ["00", "Prologue"],
  ["01", "Origin"],
  ["02", "Toolkit"],
  ["03", "Proof"],
  ["04", "The Work"],
  ["05", "Under Pressure"],
  ["06", "Foundations"],
  ["07", "Recognition"],
  ["08", "Next chapter"],
] as const;

export function ChapterIndicator({ chapterIndex }: { chapterIndex: number }) {
  const tier = useGraphicsTier();
  const [skipAnimations, setSkipAnimations] = useState(() => {
    try {
      return window.sessionStorage.getItem("film-reduce-motion") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("film-reduced-motion", skipAnimations);
  }, [skipAnimations]);

  const toggleMotion = () => {
    const next = !skipAnimations;
    setSkipAnimations(next);
    try {
      window.sessionStorage.setItem("film-reduce-motion", String(next));
    } catch {}
    document.documentElement.classList.toggle("film-reduced-motion", next);
  };

  return (
    <>
      <aside className="fixed right-4 md:right-6 top-1/2 z-40 -translate-y-1/2 hidden sm:flex flex-col items-end gap-2" aria-label="Chapter progress">
        {CHAPTERS.map(([number, name], index) => (
          <div key={name} className="flex items-center gap-2" aria-current={index === chapterIndex ? "step" : undefined}>
            <span className={`text-[10px] font-mono transition-opacity ${index === chapterIndex ? "text-primary opacity-100" : "text-muted-foreground opacity-0"}`}>{number}</span>
            <span className={`h-px transition-all ${index === chapterIndex ? "w-8 bg-primary" : "w-3 bg-border"}`} />
          </div>
        ))}
      </aside>
      <div className="fixed bottom-5 left-5 z-50 hidden items-center gap-2 sm:flex">
        <button type="button" onClick={toggleMotion} className="film-icon-button" aria-label={skipAnimations ? "Enable film animations" : "Reduce motion"}>
          {skipAnimations ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button type="button" onClick={() => toggle3DEffects()} className="h-11 rounded-full border border-border bg-card/70 px-3 text-xs font-mono text-muted-foreground">
          3D: {tier}
        </button>
      </div>
    </>
  );
}
