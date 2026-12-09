import { Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { toggle3DEffects, useGraphicsTier } from "@/lib/3d";
import { usePlainViewPreference } from "@/lib/plain-view";

export function Footer() {
  const tier = useGraphicsTier();
  const [plainView, setPlainView] = usePlainViewPreference();

  const handleToggle3D = () => {
    const next = toggle3DEffects();
    toast.success(next ? "3D effects enabled" : "3D effects paused");
  };
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-center sm:text-left">
          <span className="font-medium text-foreground">Pratheeksha</span>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()}</span>
          <span aria-hidden="true">·</span>
          <span>Built with React, Tailwind, and three.js</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPlainView(!plainView)}
            aria-label="Plain view / Reduce motion"
            aria-pressed={plainView}
            className="inline-flex items-center gap-1.5 h-11 px-3.5 rounded-full border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
          >
            <span>Plain view / Reduce motion</span>
            <span aria-hidden="true">{plainView ? "On" : "Off"}</span>
          </button>
          <button
            type="button"
            onClick={handleToggle3D}
            aria-pressed={tier !== "off"}
            className="inline-flex items-center gap-1.5 h-11 px-3.5 rounded-full border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>
              3D: {tier === "off" ? "Off" : tier === "lite" ? "Lite" : "On"}
            </span>
          </button>
          <a
            href="https://github.com/Pratheeksha26"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/pratheeksha-89b02b259"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin size={17} />
          </a>
          <a
            href="mailto:pratheeksha2606@gmail.com"
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
