import { Linkedin, Mail, Phone, Heart, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#020617] border-t border-border text-foreground py-24 relative overflow-hidden">
      {/* Technical Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-display font-black mb-8 flex items-center gap-4 text-white tracking-tight sm:tracking-tighter break-words">
              <span className="w-14 h-14 bg-[#0a0f1e] border border-primary/20 text-primary flex items-center justify-center text-3xl font-mono shadow-[0_0_20px_rgba(6,182,212,0.15)] leading-none italic">
                P
              </span>
              PRATHEEKSHA
            </h2>
            <p className="text-white/70 max-w-md mb-10 leading-relaxed text-lg italic">
              Specialized in <span className="text-primary font-bold">Neural Architectures</span> and <span className="text-primary font-bold">Scalable Intelligence</span>. Bridging the gap between raw data and actionable knowledge.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/pratheeksha-89b02b259"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-white/[0.03] border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 text-white/50"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Pratheeksha26"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-white/[0.03] border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 text-white/50"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pl-12">
            <h3 className="font-mono text-[10px] font-bold mb-10 text-primary uppercase tracking-[0.3em]">Communication_Gateways</h3>
            <ul className="space-y-8">
              <li>
                <a href="mailto:pratheeksha2606@gmail.com" className="group flex flex-col gap-1 transition-colors">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">E-mail // Encrypted</span>
                  <span className="text-xl font-display font-medium text-white group-hover:text-primary transition-colors">pratheeksha2606@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+919686039761" className="group flex flex-col gap-1 transition-colors">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">Secure_Line // Voice</span>
                  <span className="text-xl font-display font-medium text-white group-hover:text-primary transition-colors">+91 9686039761</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-bold mb-10 text-primary uppercase tracking-[0.3em]">Current_Status</h3>
            <div className="p-6 border border-primary/20 bg-primary/10 backdrop-blur-md relative">
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#020617] border border-primary/20" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Available_for_Collab</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-6">
                A dedicated MCA student ready to bring innovative AI and ML solutions to real-world challenges. Let's build something amazing together
              </p>
              <Button onClick={() => window.location.href = "mailto:pratheeksha2606@gmail.com"} className="w-full bg-primary text-secondary-foreground hover:bg-primary/90 font-mono text-[10px] uppercase tracking-widest gap-3 py-6 rounded-none">
                Initialize_Contact <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
            © {new Date().getFullYear()} PRATHEEKSHA // DISTRIBUTED_RECORDS
          </div>
          <p className="flex items-center gap-3 font-mono text-[10px] text-white/30 uppercase tracking-widest">
            ENGINEERED_WITH <Heart size={14} className="text-primary fill-primary animate-pulse" /> IN_CODE_WE_TRUST
          </p>
        </div>
      </div>
    </footer>
  );
}
