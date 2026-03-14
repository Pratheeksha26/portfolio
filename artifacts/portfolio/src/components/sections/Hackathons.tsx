import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Trophy, Star, Medal, MapPin, Github, ChevronRight } from "lucide-react";

export function Hackathons() {
  return (
    <Section id="hackathons" className="bg-primary text-primary-foreground relative overflow-hidden" title="Hackathon Achievements">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] opacity-50" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-[100px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10 max-w-6xl mx-auto">
        
        {/* CodeSprint Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden group hover:bg-white/15 transition-all shadow-2xl"
        >
          <div className="absolute -right-10 -top-10 text-white/5 transform rotate-12 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
            <Trophy size={200} />
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-950 px-5 py-2 rounded-full text-sm font-bold mb-8 shadow-lg shadow-yellow-400/20">
              <Medal size={18} />
              Consolation Prize (Top 5)
            </div>
            
            <h3 className="text-4xl font-display font-black mb-3 text-white tracking-tight">CodeSprint Hackathon</h3>
            <p className="text-white/70 font-medium mb-10 flex items-center gap-2 text-lg">
              <MapPin size={18} /> St. Aloysius Deemed to be University
            </p>
            
            <div className="space-y-6">
              <div className="bg-black/20 rounded-3xl p-8 border border-white/5 backdrop-blur-sm">
                <h4 className="font-bold text-xl mb-4 flex items-center gap-3 text-white">
                  <Star size={24} className="text-yellow-400" fill="currentColor" /> 
                  2025 Edition
                </h4>
                <p className="text-base text-white/80 leading-relaxed mb-6 font-light">
                  Secured a Top 5 finish with a Consolation Prize. Developed <strong className="text-white font-semibold">Salus</strong> — a healthcare accessibility web app and Chrome extension designed to bring healthcare closer to remote and rural communities.
                </p>
                <ul className="text-sm text-white/70 space-y-3 mb-8">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" /> AI Chatbot for health guidance</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" /> Live navigation to nearest hospital</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" /> Body pain guide (web + Chrome extension)</li>
                </ul>
                <a
                  href="https://github.com/Pratheeksha26/Salus"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 text-sm font-bold bg-white text-primary hover:bg-white/90 px-6 py-4 rounded-xl transition-colors shadow-lg"
                >
                  <Github size={18} /> View Salus on GitHub
                </a>
              </div>
              
              <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-xl text-white">2026 Edition</h4>
                  <span className="text-xs bg-white/10 px-3 py-1 rounded-full text-white/80 font-medium tracking-wider uppercase">Team: CIPHERA</span>
                </div>
                <p className="text-base text-white/80 leading-relaxed mb-6 font-light">
                  Built <strong className="text-white font-semibold">Food Connect</strong> — a digital platform connecting surplus food donors with NGOs for real-time redistribution and food waste reduction.
                </p>
                <ul className="text-sm text-white/70 space-y-3 mb-8">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-white/50 shrink-0" /> Role-based dashboards</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-white/50 shrink-0" /> Real-time NGO matching</li>
                </ul>
                <a
                  href="https://github.com/Parvathi2008/ciphera-CS01SW-"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-4 rounded-xl transition-colors"
                >
                  <Github size={18} /> View Food Connect
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* MSME Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-secondary/90 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden group hover:bg-secondary transition-all shadow-2xl h-full flex flex-col"
        >
          <div className="absolute -right-10 -bottom-10 text-white/5 transform -rotate-12 group-hover:scale-110 transition-all duration-700">
            <Star size={240} />
          </div>
          
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="inline-flex items-center gap-2 bg-indigo-500/30 text-indigo-200 px-5 py-2 rounded-full text-sm font-bold mb-8 border border-indigo-500/50 shadow-lg">
              <MapPin size={18} />
              Round 2 — Bangalore
            </div>
            
            <h3 className="text-4xl font-display font-black mb-3 text-white tracking-tight">MSME Idea Hackathon</h3>
            <p className="text-white/60 font-medium mb-10 text-lg">Govt. of India Initiative</p>
            
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 flex-1">
              <p className="text-white/80 leading-relaxed text-base mb-6 font-light">
                A nationwide hackathon launched under the <strong className="text-white">MSME Innovative Scheme</strong>. Our proposed solution leveraged <strong className="text-white">CCTV cameras in public transport</strong> to:
              </p>
              
              <ul className="text-sm text-white/70 space-y-4 mb-10">
                <li className="flex items-start gap-3">
                  <div className="mt-1 bg-indigo-500/20 p-1 rounded-full text-indigo-400">
                    <ChevronRight size={14} strokeWidth={3} />
                  </div>
                  <span className="leading-relaxed">Real-time face detection to identify individuals with criminal records and alert authorities</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 bg-indigo-500/20 p-1 rounded-full text-indigo-400">
                    <ChevronRight size={14} strokeWidth={3} />
                  </div>
                  <span className="leading-relaxed">Automatically capture and provide passenger details in the event of an accident</span>
                </li>
              </ul>
              
              <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-4 p-2">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Trophy size={20} className="text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">Round 1 — Cleared</p>
                    <p className="text-white/50 text-sm">Qualified through initial screening</p>
                  </div>
                </div>
                <div className="w-full h-px bg-white/10" />
                <div className="flex items-center gap-4 p-2">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">Round 2 — Bangalore</p>
                    <p className="text-white/50 text-sm">Competed at the national level</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </Section>
  );
}
