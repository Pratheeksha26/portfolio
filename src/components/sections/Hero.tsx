import { lazy, Suspense, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

const Robot3D = lazy(() => import("@/components/ui/Robot3D"));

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
  const [showRobot, setShowRobot] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const desktopMql = window.matchMedia("(min-width: 1024px)");
    const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setShowRobot(desktopMql.matches && !motionMql.matches);
    };

    update();
    desktopMql.addEventListener("change", update);
    motionMql.addEventListener("change", update);
    return () => {
      desktopMql.removeEventListener("change", update);
      motionMql.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const { scrollY } = useScroll();
  const robotOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const robotScale = useTransform(scrollY, [0, 500], [1, 0.88]);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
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

          {/* Right Column: 3D Robot (desktop & reduced-motion aware) */}
          <div className="lg:col-span-5 relative hidden lg:block h-[480px]">
            {showRobot && !prefersReducedMotion && (
              <motion.div
                style={{ opacity: robotOpacity, scale: robotScale }}
                className="w-full h-full relative"
              >
                <Suspense
                  fallback={
                    <div
                      aria-hidden="true"
                      className="w-full h-full flex items-center justify-center"
                    >
                      <div className="w-56 h-56 rounded-full bg-primary/10 blur-3xl" />
                    </div>
                  }
                >
                  <Robot3D />
                </Suspense>
              </motion.div>
            )}
          </div>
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
