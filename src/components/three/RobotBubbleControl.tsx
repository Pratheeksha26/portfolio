import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { triggerRobotWave } from "@/lib/stageState";

export function RobotBubbleControl() {
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleSayHi = () => {
    triggerRobotWave();
    setBubbleVisible(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setBubbleVisible(false);
    }, 4500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {bubbleVisible && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-[240px] rounded-2xl border border-primary/40 bg-card/95 backdrop-blur-md px-3.5 py-2.5 text-xs text-foreground shadow-lg"
        >
          Hi, I&apos;m just here for the ride. Try{" "}
          <kbd className="font-mono text-primary">Ctrl+K</kbd>.
        </div>
      )}

      <button
        type="button"
        onClick={handleSayHi}
        aria-label="Say hi to the 3D robot"
        title="Say hi"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/85 backdrop-blur-md text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors shadow-md"
      >
        <MessageCircle size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
