import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { BrainCircuit, Briefcase, FolderGit2, Trophy, Code2, MapPin } from "lucide-react";

export function About() {
  const stats = [
    { icon: <Briefcase size={22} className="text-primary" />, value: "2", label: "Internships", sub: "Sabudh Foundation & Zephyr Technologies" },
    { icon: <FolderGit2 size={22} className="text-primary" />, value: "4", label: "Projects Built", sub: "RAG System, Sentiment Analysis & more" },
    { icon: <Trophy size={22} className="text-primary" />, value: "3", label: "Hackathons", sub: "CodeSprint (Top 5), MSME Round 2" },
    { icon: <BrainCircuit size={22} className="text-primary" />, value: "91%+", label: "Model Accuracy", sub: "Achieved across ML projects" },
  ];

  const skillGroups = [
    { label: "Languages", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
    { label: "ML & AI", items: ["NLP", "LLMs", "Scikit-learn", "TensorFlow", "Pandas", "NumPy"] },
    { label: "Tools", items: ["Pinecone", "Ollama", "Gradio", "Gemini API"] },
  ];

  return (
    <Section id="about" title="About Me" className="bg-white/40 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12">

        {/* Intro paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            I'm a <strong className="text-foreground font-semibold">first-year MCA student</strong> from Mangalore, Karnataka, with a strong foundation in Data Science and AI from my BCA studies. I've completed <strong className="text-foreground font-semibold">2 internships</strong>, built <strong className="text-foreground font-semibold">4 projects</strong>, competed in <strong className="text-foreground font-semibold">3 hackathons</strong>, and earned recognition as Outstanding Student of the Year — all while actively exploring LLMs, NLP, and real-world machine learning.
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-4 text-sm text-muted-foreground">
            <MapPin size={14} className="text-primary" /> Mangalore, Karnataka, India
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-card rounded-2xl border border-border p-5 text-center hover:border-primary/30 hover:shadow-md transition-all duration-300 group">
              <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-display font-black text-foreground mb-0.5">{stat.value}</div>
              <div className="text-sm font-bold text-primary mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground leading-tight">{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Skills snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-3xl border border-border p-7 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-6">
            <Code2 size={20} className="text-primary" />
            <h3 className="text-lg font-bold text-foreground font-display">Skills Snapshot</h3>
          </div>
          <div className="space-y-4">
            {skillGroups.map((group, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground w-24 shrink-0">{group.label}</span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3 py-1 text-sm rounded-lg bg-accent text-accent-foreground font-medium border border-primary/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience + Projects quick summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <div className="bg-card rounded-2xl border border-border p-6 hover:border-primary/20 hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={18} className="text-primary" />
              <h3 className="font-bold text-foreground font-display">Experience</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">Data Science Intern — Sabudh Foundation</span>
                <span className="text-xs text-muted-foreground">Jan 2025 – Jun 2025 · LLMs, NLP, Document Analysis</span>
              </li>
              <div className="w-full h-px bg-border" />
              <li className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">Data Science Intern — Zephyr Technologies</span>
                <span className="text-xs text-muted-foreground">Jul 2024 – Aug 2024 · Sentiment Analysis, ML Models</span>
              </li>
            </ul>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6 hover:border-primary/20 hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-2 mb-4">
              <FolderGit2 size={18} className="text-primary" />
              <h3 className="font-bold text-foreground font-display">Featured Projects</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">Multi-Modal RAG System</span>
                <span className="text-xs text-muted-foreground">Document QA · YouTube Analysis · NL to SQL</span>
              </li>
              <div className="w-full h-px bg-border" />
              <li className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">Phoenix Aesthetics</span>
                <span className="text-xs text-muted-foreground">AI Fashion & Skincare Recommendations · Gemini API</span>
              </li>
            </ul>
          </div>
        </motion.div>

      </div>
    </Section>
  );
}
