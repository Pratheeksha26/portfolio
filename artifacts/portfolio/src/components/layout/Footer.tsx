import { Linkedin, Mail, Phone, Heart, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-display font-black mb-6 flex items-center gap-3 text-white tracking-tight">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-purple-600 text-white flex items-center justify-center text-2xl shadow-lg">
                P
              </span>
              Pratheeksha
            </h2>
            <p className="text-secondary-foreground/70 max-w-md mb-8 leading-relaxed text-lg font-light">
              A dedicated Data Analyst and MCA student ready to bring innovative AI and ML solutions to real-world challenges. Let's build something amazing together.
            </p>
          </div>
          
          <div className="lg:col-span-4 lg:pl-10">
            <h3 className="text-xl font-bold mb-6 text-white tracking-wide">Contact Info</h3>
            <ul className="space-y-6">
              <li>
                <a href="mailto:pratheeksha632@gmail.com" className="flex items-center gap-4 text-secondary-foreground/80 hover:text-white transition-colors group">
                  <span className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                    <Mail size={20} />
                  </span>
                  <span className="text-lg">pratheeksha632@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+919686039761" className="flex items-center gap-4 text-secondary-foreground/80 hover:text-white transition-colors group">
                  <span className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                    <Phone size={20} />
                  </span>
                  <span className="text-lg">+91 9686039761</span>
                </a>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold mb-6 text-white tracking-wide">Connect</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/pratheeksha-89b02b259" 
                target="_blank" 
                rel="noreferrer"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 text-white"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/Pratheeksha26" 
                target="_blank" 
                rel="noreferrer"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 text-white"
              >
                <Github size={24} />
              </a>
            </div>
            <div className="mt-8">
              <Button onClick={() => window.location.href="mailto:pratheeksha632@gmail.com"} className="w-full h-14 text-lg font-semibold bg-white text-secondary hover:bg-white/90 gap-2 group">
                Say Hello <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-base text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Pratheeksha. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Designed & Built with <Heart size={16} className="text-primary fill-primary animate-pulse" />
          </p>
        </div>
      </div>
    </footer>
  );
}
