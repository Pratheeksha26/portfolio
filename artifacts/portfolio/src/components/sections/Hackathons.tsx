import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Trophy, Medal, MapPin, Github, ArrowUpRight, Star } from "lucide-react";

export function Hackathons() {
  return (
    <Section id="hackathons" className="bg-slate-50" title="Hackathon Achievements" subtitle="Competing, building, and learning under pressure.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {/* CodeSprint */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all duration-300"
        >
          {/* Header */}
          <div className="px-7 pt-7 pb-5 border-b border-slate-100">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/8 border border-primary/20 px-2.5 py-1 rounded-full">
                  32-Hour Hackathon
                </span>
                <h3 className="text-2xl font-display font-black text-foreground mt-3 mb-1">CodeSprint</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <MapPin size={13} /> St. Aloysius Deemed to be University
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Trophy size={24} />
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-7 space-y-5">

            {/* 2025 */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-foreground flex items-center gap-2">
                  <Star size={15} className="text-primary fill-primary" /> 2025 Edition
                </h4>
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-primary text-white px-2.5 py-1 rounded-full">
                  <Medal size={11} /> Top 5
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Built <strong className="text-foreground">Salus</strong> — a healthcare web app + Chrome extension bringing medical guidance to remote communities.
              </p>
              <ul className="space-y-1 mb-4">
                {["AI Chatbot for health guidance", "Live navigation to nearest hospital", "Body pain guide (web + extension)"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/Pratheeksha26/Salus" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200">
                <Github size={14} /> View Salus on GitHub <ArrowUpRight size={13} />
              </a>
            </div>

            {/* 2026 */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-foreground">2026 Edition</h4>
                <span className="text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">Team: CIPHERA</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Built <strong className="text-foreground">Food Connect</strong> — connecting surplus food donors with NGOs for real-time redistribution.
              </p>
              <ul className="space-y-1 mb-4">
                {["Role-based dashboards for donors, NGOs & volunteers", "Real-time food listing & instant NGO matching"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/Parvathi2008/ciphera-CS01SW-" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200">
                <Github size={14} /> View Food Connect on GitHub <ArrowUpRight size={13} />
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
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all duration-300"
        >
          {/* Header */}
          <div className="px-7 pt-7 pb-5 border-b border-slate-100">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/8 border border-primary/20 px-2.5 py-1 rounded-full">
                  Government Hackathon
                </span>
                <h3 className="text-2xl font-display font-black text-foreground mt-3 mb-1">MSME Idea Hackathon</h3>
                <p className="text-sm text-muted-foreground">Ministry of MSME, Govt. of India</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Star size={24} />
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-7 space-y-5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Nationwide initiative under the <strong className="text-foreground">MSME Innovative Scheme</strong>. Our solution used <strong className="text-foreground">CCTV cameras in public transport</strong> to enhance safety.
              </p>
              <ul className="space-y-2">
                {[
                  "Real-time face detection to flag individuals with criminal records",
                  "Auto-capture passenger details in the event of an accident"
                ].map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Journey */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Competition Journey</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                    <Trophy size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">Round 1 — Cleared ✓</p>
                    <p className="text-xs text-muted-foreground">Qualified through the initial screening</p>
                  </div>
                </div>
                <div className="w-full h-px bg-slate-100" />
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">Round 2 — Bangalore</p>
                    <p className="text-xs text-muted-foreground">Competed at the national level finals</p>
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
