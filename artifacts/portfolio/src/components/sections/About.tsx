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
    <Section id="about" title="About Me" className="bg-white relative">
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
            I'm a <strong className="text-foreground font-semibold">first-year MCA student</strong> from Mangalore, Karnataka, passionate about <strong className="text-foreground font-semibold">Data Science, AI, and Machine Learning</strong>. I've built <strong className="text-foreground font-semibold">multiple AI projects</strong> including sentiment analysis models, document analysis using LLMs, and an IoT-based sign language and emotion detection system, while gaining hands-on experience in <strong className="text-foreground font-semibold">Python, NLP, computer vision, and ML model development</strong>. I'm continuously exploring new technologies and aiming to grow as an <strong className="text-foreground font-semibold">AI/ML engineer</strong> building impactful data-driven solutions.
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

      

      </div>
    </Section>
  );
}
