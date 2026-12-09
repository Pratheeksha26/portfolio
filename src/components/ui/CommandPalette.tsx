import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type RefObject,
  type ReactNode,
} from "react";
import { Command } from "cmdk";
import { useLocation } from "wouter";
import { useLenis } from "lenis/react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Hash,
  Linkedin,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROJECTS } from "@/data/projects";
import { PROJECT_INFO } from "@/data/projectinfo";
import { toggle3DEffects, useGraphicsTier } from "@/lib/3d";
import { triggerRobotBarrelRoll } from "@/lib/stageState";
import { usePlainViewPreference } from "@/lib/plain-view";

interface CommandPaletteContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null,
);

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) {
    throw new Error(
      "useCommandPalette must be used within CommandPaletteProvider",
    );
  }
  return ctx;
}

const SECTIONS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState(false);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const captureFocus = useCallback(() => {
    const activeElement = document.activeElement;
    restoreFocusRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;
  }, []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (next) captureFocus();
      setOpenState(next);
    },
    [captureFocus],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenState((previous) => {
          if (!previous) captureFocus();
          return !previous;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [captureFocus]);

  return (
    <CommandPaletteContext.Provider value={{ open, setOpen }}>
      {children}
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        restoreFocusRef={restoreFocusRef}
      />
    </CommandPaletteContext.Provider>
  );
}

function CommandPalette({
  open,
  onOpenChange,
  restoreFocusRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restoreFocusRef: RefObject<HTMLElement | null>;
}) {
  const [location, setLocation] = useLocation();
  const lenis = useLenis();
  const tier = useGraphicsTier();
  const [plainView, setPlainView] = usePlainViewPreference();

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [open, lenis]);

  const jumpToSection = useCallback(
    (href: string) => {
      onOpenChange(false);
      const jump = () => {
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        if (lenis) {
          lenis.scrollTo(target, { offset: -84 });
        } else {
          target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          });
        }
      };

      if (location !== "/") {
        setLocation("/");
        window.setTimeout(jump, 80);
      } else {
        window.setTimeout(jump, 40);
      }
    },
    [lenis, location, onOpenChange, setLocation],
  );

  const openProject = useCallback(
    (slug: string) => {
      onOpenChange(false);
      setLocation(`/projects/${slug}`);
    },
    [onOpenChange, setLocation],
  );

  const copyEmail = useCallback(async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText("pratheeksha2606@gmail.com");
      toast.success("Email copied");
    } catch {
      toast.error("Could not copy email");
    }
  }, [onOpenChange]);

  const openExternal = useCallback(
    (url: string) => {
      onOpenChange(false);
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [onOpenChange],
  );

  const flyRobotHome = useCallback(() => {
    jumpToSection("#home");
    window.setTimeout(() => {
      triggerRobotBarrelRoll();
    }, 120);
  }, [jumpToSection]);

  const handleToggle3D = useCallback(() => {
    onOpenChange(false);
    const next = toggle3DEffects();
    toast.success(next ? "3D effects enabled" : "3D effects paused");
  }, [onOpenChange]);

  const handleTogglePlainView = useCallback(() => {
    onOpenChange(false);
    setPlainView(!plainView);
  }, [onOpenChange, plainView, setPlainView]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="p-0 overflow-hidden bg-card border-border max-w-xl shadow-2xl"
        onCloseAutoFocus={(event) => {
          const target = restoreFocusRef.current;
          restoreFocusRef.current = null;
          if (target?.isConnected) {
            event.preventDefault();
            target.focus();
          }
        }}
      >
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Jump to sections, open project case studies, or copy contact links.
        </DialogDescription>
        <Command className="bg-transparent text-foreground">
          <div className="flex items-center border-b border-border px-4">
            <Search size={16} className="text-muted-foreground mr-3 shrink-0" />
            <Command.Input
              placeholder="Jump to section, project, or action..."
              className="flex h-12 w-full bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <Command.List
            data-lenis-prevent
            className="max-h-[360px] overflow-y-auto p-2 space-y-2"
          >
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              No matching commands found.
            </Command.Empty>

            <Command.Group
              heading="Sections"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              {SECTIONS.map((sec) => (
                <Command.Item
                  key={sec.href}
                  value={`section ${sec.label}`}
                  onSelect={() => jumpToSection(sec.href)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
                >
                  <Hash size={14} className="text-muted-foreground" />
                  <span>{sec.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Separator className="h-px bg-border my-1" />

            <Command.Group
              heading="Projects"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              {PROJECTS.map((project) => {
                const info = PROJECT_INFO[project.slug];
                const searchText = [
                  "project",
                  project.title,
                  project.tags.join(" "),
                  info?.tagline ?? "",
                  info?.overview ?? "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <Command.Item
                    key={project.slug}
                    value={searchText}
                    onSelect={() => openProject(project.slug)}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
                  >
                    <span className="flex items-center gap-3">
                      <FolderGit2 size={14} className="text-muted-foreground" />
                      <span>{project.title}</span>
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {project.year}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Separator className="h-px bg-border my-1" />

            <Command.Group
              heading="Actions"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              <Command.Item
                value="fly robot home barrel roll top"
                onSelect={flyRobotHome}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <Rocket size={14} className="text-muted-foreground" />
                <span>Fly robot home</span>
              </Command.Item>

              <Command.Item
                value="toggle 3d effects graphics performance"
                onSelect={handleToggle3D}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <span className="flex items-center gap-3">
                  <Sparkles size={14} className="text-muted-foreground" />
                  <span>Toggle 3D effects</span>
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {tier === "off" ? "Off" : tier === "lite" ? "Lite" : "On"}
                </span>
              </Command.Item>

              <Command.Item
                value="toggle plain view reduce motion"
                onSelect={handleTogglePlainView}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <span>Plain view / Reduce motion</span>
                <span className="text-xs font-mono text-muted-foreground">
                  {plainView ? "On" : "Off"}
                </span>
              </Command.Item>

              <Command.Item
                value="copy email pratheeksha2606@gmail.com"
                onSelect={copyEmail}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <Copy size={14} className="text-muted-foreground" />
                <span>Copy email address</span>
              </Command.Item>

              <Command.Item
                value="download resume pdf"
                onSelect={() => openExternal("/resume.pdf")}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <span className="flex items-center gap-3">
                  <FileText size={14} className="text-muted-foreground" />
                  <span>Open resume</span>
                </span>
                <ArrowUpRight size={14} className="text-muted-foreground" />
              </Command.Item>

              <Command.Item
                value="open github profile"
                onSelect={() =>
                  openExternal("https://github.com/Pratheeksha26")
                }
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <span className="flex items-center gap-3">
                  <Github size={14} className="text-muted-foreground" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight size={14} className="text-muted-foreground" />
              </Command.Item>

              <Command.Item
                value="open linkedin profile"
                onSelect={() =>
                  openExternal(
                    "https://www.linkedin.com/in/pratheeksha-89b02b259",
                  )
                }
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer aria-selected:bg-secondary aria-selected:text-primary"
              >
                <span className="flex items-center gap-3">
                  <Linkedin size={14} className="text-muted-foreground" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight size={14} className="text-muted-foreground" />
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
