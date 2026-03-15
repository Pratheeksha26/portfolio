import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { BrainCircuit, Briefcase, FolderGit2, Trophy, Code2, MapPin } from "lucide-react";

export function About() {
  const stats = [
    { icon: <Briefcase size={20} />, value: "2", label: "Internships", sub: "Sabudh Foundation & Zephyr Tech" },
    { icon: <FolderGit2 size={20} />, value: "4", label: "Projects", sub: "RAG, Sentiment Analysis & more" },
    { icon: <Trophy size={20} />, value: "3", label: "Hackathons", sub: "CodeSprint Top 5, MSME Round 2" },
    { icon: <BrainCircuit size={20} />, value: "91%+", label: "Accuracy", sub: "Across ML model implementations" },
  ];

  const skillGroups = [
    { label: "Languages", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
    { label: "ML & AI", items: ["NLP", "LLMs", "Scikit-learn", "TensorFlow", "Pandas", "NumPy"] },
    { label: "Tools", items: ["Pinecone", "Ollama", "Gradio", "Gemini API"] },
  ];

  return (
    <Section id="about" title="About Me" className="bg-secondary/50">
      <div className="max-w-5xl mx-auto space-y-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            I'm a <strong className="text-foreground font-semibold">first-year MCA student</strong> from Mangalore, Karnataka, specialising in AI and Data Science. I've completed <strong className="text-primary font-semibold">2 internships</strong>, shipped <strong className="text-primary font-semibold">4 projects</strong>, competed in <strong className="text-primary font-semibold">3 hackathons</strong>, and earned Outstanding Student of the Year — all while pushing deeper into LLMs, NLP, and production machine learning.
          </p>
          <p className="flex items-center justify-center gap-1.5 mt-3 font-mono text-xs text-muted-foreground">
            <MapPin size={12} className="text-primary" /> Mangalore, Karnataka, India
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="card-accent p-5 text-center group">
              <div className="flex justify-center mb-2 text-primary group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-display font-black text-primary mb-0.5">{stat.value}</div>
              <div className="text-sm font-bold text-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground leading-tight">{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Skills Snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-accent p-7"
        >
          <div className="flex items-center gap-2 mb-5">
            <Code2 size={16} className="text-primary" />
            <h3 className="font-mono text-sm font-semibold text-primary tracking-wider">SKILL_SNAPSHOT</h3>
          </div>
          <div className="space-y-4">
            {skillGroups.map((group, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground w-24 shrink-0 uppercase tracking-wider">{group.label}</span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, sIdx) => (
                    <span key={sIdx} className="font-mono px-3 py-1 text-xs rounded-md bg-accent border border-primary/20 text-primary/80 hover:text-primary hover:border-primary/50 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience + Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <div className="card-accent p-6">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={15} className="text-primary" />
              <h3 className="font-mono text-xs font-semibold text-primary tracking-wider uppercase">Experience</h3>
            </div>
            <ul className="space-y-3">
              <li>
                <p className="font-semibold text-sm text-foreground">Data Science Intern — Sabudh Foundation</p>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">Jan 2025 – Jun 2025 · LLMs, NLP, RAG</p>
              </li>
              <div className="w-full h-px bg-border" />
              <li>
                <p className="font-semibold text-sm text-foreground">Data Science Intern — Zephyr Technologies</p>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">Jul 2024 – Aug 2024 · Sentiment Analysis, ML</p>
              </li>
            </ul>
          </div>
          <div className="card-accent p-6">
            <div className="flex items-center gap-2 mb-4">
              <FolderGit2 size={15} className="text-primary" />
              <h3 className="font-mono text-xs font-semibold text-primary tracking-wider uppercase">Featured Projects</h3>
            </div>
            <ul className="space-y-3">
              <li>
                <p className="font-semibold text-sm text-foreground">Multi-Modal RAG System</p>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">Document QA · YouTube Analysis · NL→SQL</p>
              </li>
              <div className="w-full h-px bg-border" />
              <li>
                <p className="font-semibold text-sm text-foreground">Phoenix Aesthetics</p>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">AI Recommendations · Gemini API · Dual Chatbot</p>
              </li>
            </ul>
          </div>
        </motion.div>

      </div>
    </Section>
  );
}
