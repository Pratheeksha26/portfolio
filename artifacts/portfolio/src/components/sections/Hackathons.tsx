import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Trophy, Star, Medal, MapPin, Github } from "lucide-react";

export function Hackathons() {
  return (
    <Section id="hackathons" className="bg-primary text-primary-foreground relative overflow-hidden" title="Hackathon Achievements">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-secondary/50 to-transparent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        
        {/* Codesprint Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-10 relative overflow-hidden group hover:bg-white/15 transition-all"
        >
          <div className="absolute -right-6 -top-6 text-white/5 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
            <Trophy size={160} />
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-secondary/80 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-white/10 shadow-lg">
              <Medal size={16} className="text-yellow-400" />
              Consolation Prize (Top 5)
            </div>
            
            <h3 className="text-3xl font-display font-bold mb-2">CodeSprint Hackathon</h3>
            <p className="text-primary-foreground/80 font-medium mb-6 flex items-center gap-2">
              <MapPin size={16} /> St. Aloysius Deemed to be University
            </p>
            
            <div className="space-y-6">
              <div className="bg-black/20 rounded-xl p-5">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Star size={18} className="text-yellow-400" fill="currentColor" /> 
                  2025 Edition
                </h4>
                <p className="text-sm text-primary-foreground/80 leading-relaxed mb-3">
                  Secured a Top 5 finish with a Consolation Prize. Developed <strong>Salus</strong> — a healthcare accessibility web app and Chrome extension designed to bring healthcare closer to remote and rural communities.
                </p>
                <ul className="text-xs text-primary-foreground/70 space-y-1.5 mb-4 ml-1">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" /> AI Chatbot for health guidance</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" /> Live navigation to nearest hospital</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" /> Body pain guide (web + Chrome extension)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" /> Empowering rural communities with health knowledge</li>
                </ul>
                <a
                  href="https://github.com/Pratheeksha26/Salus"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded-full transition-colors border border-white/20"
                >
                  <Github size={14} /> View Salus on GitHub
                </a>
              </div>
              
              <div className="bg-black/10 rounded-xl p-5 border border-white/5">
                <h4 className="font-bold text-lg mb-1">2026 Edition</h4>
                <p className="text-xs text-primary-foreground/60 mb-3 font-medium">Team: CIPHERA &nbsp;·&nbsp; Problem ID: CS01SW</p>
                <p className="text-sm text-primary-foreground/80 leading-relaxed mb-3">
                  Built <strong>Food Connect</strong> — a digital platform connecting surplus food donors (restaurants, individuals) with NGOs for real-time redistribution and food waste reduction.
                </p>
                <ul className="text-xs text-primary-foreground/70 space-y-1.5 mb-4 ml-1">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" /> Role-based dashboards for donors, NGOs & volunteers</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" /> Real-time food listing & instant NGO matching</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" /> Full-stack: React.js, Node.js, Express, MongoDB</li>
                </ul>
                <a
                  href="https://github.com/Parvathi2008/ciphera-CS01SW-"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full transition-colors border border-white/10"
                >
                  <Github size={14} /> View Food Connect on GitHub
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
          className="bg-secondary/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 lg:p-10 relative overflow-hidden group hover:bg-secondary transition-all"
        >
          <div className="absolute -right-6 -bottom-6 text-white/5 transform -rotate-12 group-hover:scale-110 transition-transform duration-500">
            <Star size={160} />
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/40 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-primary/50 shadow-lg">
              <MapPin size={16} className="text-red-400" />
              Round 2 — Bangalore
            </div>
            
            <h3 className="text-3xl font-display font-bold mb-2">MSME Idea Hackathon</h3>
            <p className="text-white/70 font-medium mb-6">Ministry of Micro, Small & Medium Enterprises, Govt. of India</p>
            
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mt-4">
              <p className="text-white/80 leading-relaxed text-sm mb-3">
                A nationwide hackathon launched under the <strong>MSME Innovative Scheme — Incubation Component</strong>. Our proposed solution leveraged <strong>CCTV cameras in public transport</strong> to:
              </p>
              <ul className="text-xs text-white/70 space-y-1.5 mb-4 ml-1">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> Real-time face detection to identify individuals with criminal records and alert authorities</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> Automatically capture and provide passenger details in the event of an accident</li>
              </ul>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/60 flex items-center justify-center shrink-0 mt-0.5">
                    <Trophy size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Round 1 — Cleared</p>
                    <p className="text-white/60 text-xs">Qualified through the initial screening round</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Round 2 — Bangalore</p>
                    <p className="text-white/60 text-xs">Competed at the national level in Bangalore</p>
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
