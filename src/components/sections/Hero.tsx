import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { resetRobotDrag, setRobotDrag, stageState } from "@/lib/stageState";

const ROTATING_PHRASES = ["LLM apps", "RAG pipelines", "ML models"];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Pratheeksha26",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pratheeksha-89b02b259",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:pratheeksha2606@gmail.com",
    icon: Mail,
    external: false,
  },
] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const dragOriginRef = useRef<{
    x: number;
    y: number;
    yaw: number;
    pitch: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const handleRobotPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      yaw: stageState.robotDrag.yaw,
      pitch: stageState.robotDrag.pitch,
      offsetX: stageState.robotDrag.offsetX,
      offsetY: stageState.robotDrag.offsetY,
    };
    setRobotDrag(
      stageState.robotDrag.yaw,
      stageState.robotDrag.pitch,
      stageState.robotDrag.offsetX,
      stageState.robotDrag.offsetY,
      true
    );
  };

  const handleRobotPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.x;
    const dy = e.clientY - dragOriginRef.current.y;
    const nextYaw = dragOriginRef.current.yaw + dx * 0.012;
    const nextPitch = Math.max(
      -0.65,
      Math.min(0.65, dragOriginRef.current.pitch + dy * 0.008)
    );
    const nextOffsetX = Math.max(
      -0.6,
      Math.min(0.6, dragOriginRef.current.offsetX + dx * 0.003)
    );
    const nextOffsetY = Math.max(
      -0.5,
      Math.min(0.5, dragOriginRef.current.offsetY - dy * 0.003)
    );
    setRobotDrag(nextYaw, nextPitch, nextOffsetX, nextOffsetY, true);
  };

  const handleRobotPointerUp = () => {
    if (!dragOriginRef.current) return;
    dragOriginRef.current = null;
    setRobotDrag(
      stageState.robotDrag.yaw,
      stageState.robotDrag.pitch,
      stageState.robotDrag.offsetX,
      stageState.robotDrag.offsetY,
      false
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-7"
            variants={prefersReducedMotion ? undefined : containerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.p
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="type-eyebrow mb-5"
            >
              AI / ML engineer · Mangalore, India
            </motion.p>

            <motion.h1
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="type-display text-foreground mb-6"
            >
              Pratheeksha
            </motion.h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="type-body text-foreground/85 max-w-xl mb-6"
            >
              I build{" "}
              {prefersReducedMotion ? (
                <span className="font-serif italic text-primary text-[1.2em] font-normal">
                  LLM apps &amp; ML systems
                </span>
              ) : (
                <span className="inline-flex min-w-[7.5ch] align-baseline font-serif italic text-primary text-[1.22em] font-normal">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_PHRASES[phraseIndex]}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      {ROTATING_PHRASES[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              )}{" "}
              — recently a multi-modal RAG pipeline with Pinecone and Ollama.
            </motion.p>

            {/* TODO(pratheeksha): Confirm availability month/year for internships or full-time roles */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="inline-flex items-center gap-2.5 text-sm text-muted-foreground mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Open to internships and full-time roles</span>
            </motion.div>

            {/* CTAs + Socials */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => scrollTo("#projects")}
                className="gap-2"
              >
                View projects
                <ArrowRight size={16} />
              </Button>

              {/* TODO(pratheeksha): Place resume PDF at public/resume.pdf */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-border bg-card/60 text-foreground text-base font-medium hover:border-primary/50 hover:text-primary transition-colors"
              >
                <FileText size={16} />
                Resume
              </a>

              <div className="flex items-center gap-1 sm:ml-2">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-label={link.label}
                      {...(link.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-card/80 transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive anchor for Hero 3D Robot */}
          <div
            className="lg:col-span-5 relative hidden lg:block h-[500px] pointer-events-auto cursor-grab active:cursor-grabbing select-none touch-none"
            data-robot-anchor="hero"
            data-robot-side="right"
            title="Drag to move or rotate the robot · Double-click to reset"
            onPointerDown={handleRobotPointerDown}
            onPointerMove={handleRobotPointerMove}
            onPointerUp={handleRobotPointerUp}
            onPointerCancel={handleRobotPointerUp}
            onDoubleClick={resetRobotDrag}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Subtle scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo("#about")}
        aria-label="Scroll to About section"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors py-2 px-3 rounded-full"
      >
        <span>Scroll</span>
        <ArrowDown size={14} />
      </button>
    </section>
  );
}
