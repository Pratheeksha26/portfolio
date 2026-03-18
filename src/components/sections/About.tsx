import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { BrainCircuit, Briefcase, FolderGit2, Trophy, Code2, MapPin } from "lucide-react";

export function About() {
  const stats = [
    { icon: <Briefcase size={20} />, value: "2", label: "Research Internships", sub: "NLP & ML Engineering" },
    { icon: <FolderGit2 size={20} />, value: "4", label: "Core Projects", sub: "LLMs & RAG Architectures" },
    { icon: <Trophy size={20} />, value: "3", label: "Technical Wins", sub: "Hackathon Finalist & Scholar" },
    { icon: <BrainCircuit size={20} />, value: "91%+", label: "Model Metrics", sub: "Validation Benchmark Accuracy" },
  ];

  return (
    <Section id="about" title="Research Profile" className="bg-transparent">
      <div className="max-w-5xl mx-auto space-y-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-4 font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
            <Code2 size={14} /> [PROFILE_INITIALIZATION]
          </div>
          <p className="text-xl md:text-2xl text-foreground font-display font-medium leading-tight mb-6">
            Bridging the gap between <span className="text-primary italic">raw data</span> and <span className="text-primary italic">actionable intelligence</span>.
          </p>
          <p className="text-base md:text-lg text-white/80 leading-relaxed">
            I am a first-year MCA student, passionate about <strong className="text-foreground">Data Science, AI, and Machine Learning</strong>. I've built <strong className="text-foreground"> multiple AI projects</strong> including sentiment analysis models, an image tagging system, and an IoT-based sign language and emotion detection system, while gaining hands-on experience in <strong className="text-foreground">Python, NLP, computer vision, and ML model development</strong>. I'm continuously exploring new technologies and aiming to grow as an <strong className="text-foreground">AI/ML engineer</strong> building impactful data-driven solutions.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin size={12} className="text-primary" /> Mangalore, IN
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div className="font-mono text-xs text-primary">SECURE_DATA_ARCHITECT_v1.0</div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-6 border border-border bg-secondary/20 rounded-none relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-1 opacity-10 group-hover:opacity-30 transition-opacity">
                {stat.icon}
              </div>
              <div className="text-4xl font-display font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs font-mono font-bold text-primary mb-2 uppercase tracking-widest">{stat.label}</div>
              <div className="text-[10px] text-white/70 leading-tight">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Research Interests Snapshot */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-l-2 border-primary/30 pl-8 py-2 max-w-2xl"
        >
          <h3 className="font-mono text-xs font-bold text-primary mb-4 uppercase tracking-[0.2em] italic">Current_Research_Focus</h3>
          <ul className="space-y-4">
            <li className="flex gap-4 items-start">
              <span className="font-mono text-[10px] text-primary py-1">01</span>
              <div>
                <p className="font-bold text-sm text-foreground">Multi-Agent Systems (MAS)</p>
                <p className="text-xs text-muted-foreground">Architecting collaborative LLM agents for complex legal and financial retrieval-augmented generation.</p>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <span className="font-mono text-[10px] text-primary py-1">02</span>
              <div>
                <p className="font-bold text-sm text-foreground">Statistical Interpretability</p>
                <p className="text-xs text-muted-foreground">Investigating feature importance and predictive bias in ensemble-based sentiment classification.</p>
              </div>
            </li>
          </ul>
        </motion.div>

      </div>
    </Section>
  );
}
