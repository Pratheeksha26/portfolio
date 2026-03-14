import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Trophy, Medal, MapPin, Github, Star, ShieldCheck } from "lucide-react";

export function Hackathons() {
  return (
    <Section id="hackathons" title="Hackathon Achievements" subtitle="Competing, building, and learning under pressure.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {/* CodeSprint Card — warm amber/gold theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] overflow-hidden shadow-xl group"
        >
          {/* Card Header */}
          <div className="relative bg-gradient-to-br from-amber-400 to-orange-500 p-8 overflow-hidden">
            <div className="absolute -right-8 -top-8 text-white/10 group-hover:scale-110 transition-transform duration-700">
              <Trophy size={180} />
            </div>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-white/30">
                32-Hour Hackathon
              </span>
              <h3 className="text-3xl font-display font-black text-white mb-1">CodeSprint</h3>
              <p className="text-white/80 flex items-center gap-1.5 text-sm font-medium">
                <MapPin size={14} /> St. Aloysius Deemed to be University
              </p>
            </div>
          </div>

          {/* Card Body */}
          <div className="bg-amber-50 border border-amber-100 p-8 space-y-5">

            {/* 2025 */}
            <div className="rounded-2xl bg-white border border-amber-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-amber-900 text-lg flex items-center gap-2">
                  <Star size={18} className="text-amber-500 fill-amber-500" /> 2025 Edition
                </h4>
                <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-950 text-xs font-black px-3 py-1 rounded-full">
                  <Medal size={13} /> Consolation Prize · Top 5
                </span>
              </div>
              <p className="text-amber-900/80 text-sm leading-relaxed mb-4">
                Built <strong className="text-amber-900">Salus</strong> — a healthcare accessibility web app + Chrome extension to bring medical guidance to remote and rural communities.
              </p>
              <ul className="space-y-1.5 mb-5">
                {["AI Chatbot for health guidance", "Live navigation to nearest hospital", "Body pain guide (web + Chrome extension)"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-amber-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/Pratheeksha26/Salus" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl transition-colors w-full justify-center">
                <Github size={15} /> View Salus on GitHub
              </a>
            </div>

            {/* 2026 */}
            <div className="rounded-2xl bg-white border border-amber-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-amber-900 text-lg">2026 Edition</h4>
                <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-3 py-1 rounded-full border border-amber-200">Team: CIPHERA · CS01SW</span>
              </div>
              <p className="text-amber-900/80 text-sm leading-relaxed mb-4">
                Built <strong className="text-amber-900">Food Connect</strong> — a platform connecting surplus food donors with NGOs for real-time redistribution and waste reduction.
              </p>
              <ul className="space-y-1.5 mb-5">
                {["Role-based dashboards for donors, NGOs & volunteers", "Real-time food listing & instant NGO matching", "Full-stack: React.js, Node.js, Express, MongoDB"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-amber-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/Parvathi2008/ciphera-CS01SW-" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 px-4 py-2.5 rounded-xl transition-colors w-full justify-center">
                <Github size={15} /> View Food Connect on GitHub
              </a>
            </div>
          </div>
        </motion.div>

        {/* MSME Card — cool teal/blue theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-[2rem] overflow-hidden shadow-xl group"
        >
          {/* Card Header */}
          <div className="relative bg-gradient-to-br from-teal-500 to-cyan-600 p-8 overflow-hidden">
            <div className="absolute -right-8 -top-8 text-white/10 group-hover:scale-110 transition-transform duration-700">
              <ShieldCheck size={180} />
            </div>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-white/30">
                Government Hackathon
              </span>
              <h3 className="text-3xl font-display font-black text-white mb-1">MSME Idea Hackathon</h3>
              <p className="text-white/80 text-sm font-medium">Ministry of Micro, Small & Medium Enterprises, Govt. of India</p>
            </div>
          </div>

          {/* Card Body */}
          <div className="bg-teal-50 border border-teal-100 p-8 flex flex-col gap-5">

            <div className="rounded-2xl bg-white border border-teal-200 p-6 shadow-sm">
              <p className="text-teal-900/80 text-sm leading-relaxed mb-4">
                A nationwide initiative under the <strong className="text-teal-900">MSME Innovative Scheme — Incubation Component</strong>. Our solution used <strong className="text-teal-900">CCTV cameras in public transport</strong> to enhance public safety.
              </p>
              <ul className="space-y-2 mb-2">
                {[
                  "Real-time face detection to flag individuals with criminal records and alert authorities",
                  "Automatically capture and provide passenger details in the event of an accident"
                ].map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-teal-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Rounds */}
            <div className="rounded-2xl bg-white border border-teal-200 p-6 shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider text-teal-700 mb-4">Competition Journey</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center shrink-0 shadow-md">
                    <Trophy size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-teal-900 text-sm">Round 1 — Cleared ✓</p>
                    <p className="text-teal-700/60 text-xs">Qualified through the initial screening round</p>
                  </div>
                </div>
                <div className="w-full h-px bg-teal-100" />
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 border border-teal-200 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="font-bold text-teal-900 text-sm">Round 2 — Bangalore</p>
                    <p className="text-teal-700/60 text-xs">Competed at the national level finals</p>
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
