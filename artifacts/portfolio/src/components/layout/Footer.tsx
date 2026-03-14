import { Linkedin, Mail, Phone, Heart, Github } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-3xl font-display font-bold mb-4 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center text-2xl">
                P
              </span>
              Pratheeksha
            </h2>
            <p className="text-secondary-foreground/70 max-w-sm mb-6 leading-relaxed">
              A dedicated Data Analyst and MCA student ready to bring innovative AI and ML solutions to real-world challenges.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:pratheeksha632@gmail.com" className="flex items-center gap-3 text-secondary-foreground/80 hover:text-white transition-colors group">
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Mail size={18} />
                  </span>
                  pratheeksha632@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919686039761" className="flex items-center gap-3 text-secondary-foreground/80 hover:text-white transition-colors group">
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone size={18} />
                  </span>
                  +91 9686039761
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <div className="flex gap-3">
              <a 
                href="https://www.linkedin.com/in/pratheeksha-89b02b259" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://github.com/Pratheeksha26" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:-translate-y-1 transition-all"
              >
                <Github size={20} />
              </a>
            </div>
            <div className="mt-6">
              <Button onClick={() => window.location.href="mailto:pratheeksha632@gmail.com"} variant="default" className="w-full bg-primary hover:bg-primary/90 text-white border-none">
                Say Hello
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Pratheeksha. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Built with <Heart size={14} className="text-primary fill-primary" />
          </p>
        </div>
      </div>
    </footer>
  );
}
