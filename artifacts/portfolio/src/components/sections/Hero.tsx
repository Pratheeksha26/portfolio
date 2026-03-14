import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-background">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px] animate-blob mix-blend-multiply opacity-70" />
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] rounded-full bg-purple-500/20 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply opacity-70" />
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]" />
      </div>

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-md text-primary font-semibold text-sm mb-8 border border-white/40 dark:border-white/10 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              Available for Internships & Full-time Roles
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-[7rem] font-display font-black text-foreground mb-6 leading-[1.1] tracking-tight"
          >
            Hi, I'm <br className="md:hidden" /><span className="text-gradient drop-shadow-sm">Pratheeksha</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-2xl md:text-4xl font-semibold text-secondary/80 dark:text-secondary-foreground/80 mb-8"
          >
            Data Analyst <span className="text-primary font-bold px-1">&</span> MCA Student
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Passionate about technology and eager to apply AI and Data Science knowledge 
            in real-world settings to build innovative, impactful solutions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
          >
            <Button size="lg" onClick={() => scrollTo("#projects")} className="h-14 px-8 text-lg w-full sm:w-auto gap-3 group rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(102,51,238,0.3)] transition-all duration-300">
              View My Work
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center gap-8"
          >
            <a href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Linkedin size={24} />
            </a>
            <a href="mailto:pratheeksha632@gmail.com" className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Mail size={24} />
            </a>
            <a href="https://github.com/Pratheeksha26" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <Github size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
