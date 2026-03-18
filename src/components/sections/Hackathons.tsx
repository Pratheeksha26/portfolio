import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Trophy, Medal, MapPin, Github, ArrowUpRight, Star } from "lucide-react";

export function Hackathons() {
  return (
    <Section id="hackathons" title="Engineering Sprints" subtitle="Competitive building in high-pressure algorithmic environments.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {/* CodeSprint */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="group relative border border-border bg-black/40 backdrop-blur-md p-8 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-primary opacity-40 uppercase tracking-[0.2em]">
             COMPETITION_LOG_01
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
               <span className="font-mono text-[9px] text-primary bg-primary/10 border border-primary/30 px-3 py-1 uppercase tracking-widest font-bold">
                 32-Hour Rapid Build
               </span>
            </div>
            <h3 className="text-3xl font-display font-black text-white italic tracking-tight mb-2">CODESPRINT</h3>
            <p className="font-mono text-[10px] text-white/50 flex items-center gap-2 uppercase">
              <MapPin size={12} className="text-primary" /> St. Aloysius University
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 border border-white/[0.03] bg-primary/[0.02]">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                  SALUS // HEALTHCARE_RAG
                </h4>
                <div className="flex items-center gap-2 text-[10px] font-bold text-primary px-2 py-0.5 border border-primary/20">
                  <Medal size={11} /> TOP_5_FINALIST
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                Engineered a dual-layer healthcare retrieval system featuring a <span className="text-primary italic">GPT-orchestrated chatbot</span> and real-time navigation matrix.
              </p>
              <ul className="space-y-2 mb-6">
                {["Neural Diagnostic Guidance", "Geospatial Hospital Mapping", "Cross-Platform Sync"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-[10px] font-mono text-white/60 uppercase">
                    <span className="w-1 h-1 bg-primary rounded-full" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/Pratheeksha26/Salus" target="_blank" rel="noreferrer"
                className="flex items-center justify-between w-full pt-4 border-t border-white/[0.03] font-mono text-[10px] text-white/50 hover:text-primary transition-colors">
                <span>[GIT_REPO_SALUS]</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="p-6 border border-white/[0.03] bg-white/[0.01]">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-mono text-xs font-bold text-white tracking-widest uppercase">FOOD_CONNECT // LOGISTICS</h4>
                <span className="text-[9px] font-mono text-white/40 border border-border px-2 py-0.5">TEAM: CIPHERA</span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                Distributed logistics engine for surplus redistribution. Integrated <span className="text-primary italic">Real-Time NGO Matching</span> algorithms.
              </p>
              <a href="https://github.com/Parvathi2008/ciphera-CS01SW-" target="_blank" rel="noreferrer"
                className="flex items-center justify-between w-full pt-4 border-t border-white/[0.03] font-mono text-[10px] text-white/50 hover:text-primary transition-colors">
                <span>[GIT_REPO_FOODCONNECT]</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* MSME */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="group relative border border-border bg-black/40 backdrop-blur-md p-8 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-primary opacity-40 uppercase tracking-[0.2em]">
             COMPETITION_LOG_02
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
               <span className="font-mono text-[9px] text-primary bg-primary/10 border border-primary/30 px-3 py-1 uppercase tracking-widest font-bold">
                 Govt. Innovation Challenge
               </span>
            </div>
            <h3 className="text-3xl font-display font-black text-white italic tracking-tight mb-2">MSME HACKATHON</h3>
            <p className="font-mono text-[10px] text-white/50 uppercase">Ministry of MSME, Govt. of India</p>
          </div>

          <div className="space-y-6">
            <div className="p-6 border border-white/[0.03] bg-primary/[0.02]">
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                Nationwide <span className="text-primary font-bold italic">MSME Innovative Scheme</span>. Developed a high-impact computer vision framework for public transport safety.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex gap-4 p-4 border border-border/50 bg-black/20">
                   <div className="w-10 h-10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                      <Trophy size={20} />
                   </div>
                   <div>
                      <p className="font-mono text-[10px] text-white font-black uppercase tracking-widest">PHASE_01 // CLEARED</p>
                      <p className="text-[10px] text-white/40 uppercase opacity-70">Nationwide Screening Process</p>
                   </div>
                </div>
                <div className="flex gap-4 p-4 border border-primary/20 bg-primary/5">
                   <div className="w-10 h-10 bg-primary/10 border border-primary flex items-center justify-center text-primary shrink-0">
                      <MapPin size={20} />
                   </div>
                   <div>
                      <p className="font-mono text-[10px] text-primary font-black uppercase tracking-widest">PHASE_02 // BANGALORE</p>
                      <p className="text-[10px] text-primary uppercase opacity-80">National Level Representation</p>
                   </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-white/[0.03]">
                 <h5 className="font-mono text-[10px] text-white font-black uppercase tracking-[0.2em] mb-4">CV_IMPLEMENTATION_STACK</h5>
                 <div className="flex flex-wrap gap-2">
                    {["Real-time Face Detection", "High-Speed Ingestion", "Criminal Database Sync"].map((s, si) => (
                      <span key={si} className="text-[9px] font-mono text-white/60 border border-border px-2 py-0.5">
                        :: {s}
                      </span>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </Section>
  );
}
