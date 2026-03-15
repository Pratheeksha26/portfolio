import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const techStack = ["Python", "Machine Learning", "NLP", "LLMs", "Data Analysis", "Deep Learning"];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-[-15%] left-[-5%] w-[45%] h-[45%] rounded-full bg-cyan-500/10 blur-[120px] animate-blob pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-500/10 blur-[120px] animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[25%] w-[50%] h-[40%] rounded-full bg-indigo-500/8 blur-[140px] animate-blob animation-delay-4000 pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10 pt-20 pb-12">
        <div className="max-w-4xl mx-auto">

          {/* Terminal-style status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2.5 py-2 px-4 rounded-lg bg-card border border-border font-mono text-xs text-primary">
              <Terminal size={13} />
              <span className="text-muted-foreground">status</span>
              <span className="text-border">|</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Available for Internships &amp; Full-time Roles
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-black mb-3 leading-[1.05] tracking-tight"
          >
            <span className="text-foreground/50 text-3xl md:text-4xl font-mono font-normal block mb-2 tracking-wider">&gt; hello, I'm</span>
            <span className="text-gradient">Pratheeksha</span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="font-mono text-primary text-lg font-semibold tracking-wide">MCA Student</span>
            <span className="h-5 w-px bg-border" />
            <span className="font-mono text-muted-foreground text-sm">AI &amp; Data Science</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl"
          >
            Building intelligent systems with LLMs, NLP, and ML — from document analysis pipelines to AI recommendation engines. 2 internships, 4 projects, 3 hackathons.
          </motion.p>

          {/* Tech stack tags */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {techStack.map((tech, i) => (
              <span key={i} className="font-mono text-xs px-3 py-1.5 rounded-md bg-accent border border-primary/20 text-primary/80 tracking-wide">
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#projects")}
              className="h-12 px-7 text-base font-semibold gap-2 group rounded-lg shadow-[0_0_24px_hsl(189_94%_52%_/_0.2)] hover:shadow-[0_0_36px_hsl(189_94%_52%_/_0.35)] transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              View My Work <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Button>
            <button
              onClick={() => scrollTo("#about")}
              className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              cd ./about_me →
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center gap-4"
          >
            {[
              { href: "https://www.linkedin.com/in/pratheeksha-89b02b259", icon: <Linkedin size={20} />, label: "LinkedIn" },
              { href: "mailto:pratheeksha632@gmail.com", icon: <Mail size={20} />, label: "Email" },
              { href: "https://github.com/Pratheeksha26", icon: <Github size={20} />, label: "GitHub" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center gap-2 glass-card px-4 py-2.5 rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300 text-sm font-mono"
              >
                {link.icon}
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
