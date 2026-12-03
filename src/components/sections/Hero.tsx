import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";

const Robot3D = lazy(() => import("@/components/ui/Robot3D"));

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [showRobot, setShowRobot] = useState(false);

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

  const { scrollY } = useScroll();
  const robotOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const robotScale = useTransform(scrollY, [0, 500], [1, 0.88]);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const techStack = ["Advanced Python", "TypeScript / React", "PyTorch / TensorFlow", "LLM Applications", "System Architecture"];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-transparent">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 dot-grid opacity-[0.15] pointer-events-none" />

      {/* Laser line effect */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Content */}
          <div className="lg:col-span-7">
            {/* Expert Status Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <span className="inline-flex items-center gap-2 py-1.5 px-3 rounded-md bg-primary/10 border border-primary/20 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Neural Engine Active | AI / Machine Learning Engineer
              </span>
            </motion.div>

            {/* Technical Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-2 flex items-center gap-3"
            >
              <div className="h-[1px] w-12 bg-primary/40" />
              <span className="font-mono text-primary text-sm tracking-widest uppercase">Software & ML Systems</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-8xl font-display font-black mb-6 leading-none tracking-tight sm:tracking-tighter break-words"
            >
              <span className="text-white">PRATHEEKSHA</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <div className="px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-lg backdrop-blur-sm">
                <div className="text-[10px] uppercase tracking-widest text-white/50 font-mono mb-1">Architecture</div>
                <div className="font-mono text-sm text-white">Deep Learning & LLMs</div>
              </div>
              <div className="px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-lg backdrop-blur-sm">
                <div className="text-[10px] uppercase tracking-widest text-white/50 font-mono mb-1">Expertise</div>
                <div className="font-mono text-sm text-white">Full-Stack AI Apps</div>
              </div>
            </motion.div>

            {/* Engineering-focused Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl font-sans"
            >
              Developing data-driven intelligence through advanced neural architectures and robust software engineering. Specialized in building end-to-end LLM applications, predictive models, and scalable AI infrastructure.
            </motion.p>

            {/* Tech Stack Command Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col gap-4 mb-14 p-4 sm:p-6 rounded-xl border border-border bg-black/40 backdrop-blur-md max-w-xl"
            >
              <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                </div>
                <div className="font-mono text-[10px] text-white/40 ml-2">stack.py</div>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div className="flex gap-3">
                  <span className="text-primary opacity-50">$</span>
                  <span className="text-white">list_stack --filter=active</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-white/80">
                  {techStack.map((tech, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-6"
            >
              <Button
                size="lg"
                onClick={() => scrollTo("#projects")}
                className="h-14 px-6 sm:px-10 text-sm sm:text-base font-bold gap-3 group rounded-none border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                INVESTIGATE PROJECTS <Terminal size={18} />
              </Button>

              <div className="hidden sm:flex items-center gap-4">
                {[
                  { href: "https://www.linkedin.com/in/pratheeksha-89b02b259", icon: <Linkedin size={18} /> },
                  { href: "mailto:pratheeksha2606@gmail.com", icon: <Mail size={18} /> },
                  { href: "https://github.com/Pratheeksha26", icon: <Github size={18} /> },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    className="p-2 text-white/40 hover:text-primary hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20 rounded"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Asset (desktop & no reduced-motion only) */}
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
    </section>
  );
}
