import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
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
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Abstract background" 
          className="w-full h-full object-cover opacity-15 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl mix-blend-multiply animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-accent text-accent-foreground font-semibold text-sm mb-6 border border-accent-foreground/20">
              Available for Internships & Full-time Roles
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-foreground mb-6 leading-tight"
          >
            Hi, I'm <span className="text-gradient">Pratheeksha</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-medium text-secondary mb-8"
          >
            Data Analyst <span className="text-primary">&</span> MCA Student
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Passionate about technology and eager to apply AI and Data Science knowledge 
            in real-world settings to build innovative solutions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button size="lg" onClick={() => scrollTo("#projects")} className="w-full sm:w-auto gap-2 group">
              View My Work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 group bg-white/50 backdrop-blur-sm">
              <Download size={18} className="transition-transform group-hover:-translate-y-1" />
              Download Resume
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center justify-center gap-6"
          >
            <a href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-card shadow-sm flex items-center justify-center text-foreground hover:text-primary hover:scale-110 hover:shadow-md transition-all border border-border">
              <Linkedin size={20} />
            </a>
            <a href="mailto:pratheeksha632@gmail.com" className="w-12 h-12 rounded-full bg-card shadow-sm flex items-center justify-center text-foreground hover:text-primary hover:scale-110 hover:shadow-md transition-all border border-border">
              <Mail size={20} />
            </a>
            {/* Added github as placeholder since most devs have one, leads nowhere for now */}
            <a href="#" className="w-12 h-12 rounded-full bg-card shadow-sm flex items-center justify-center text-foreground hover:text-primary hover:scale-110 hover:shadow-md transition-all border border-border">
              <Github size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
