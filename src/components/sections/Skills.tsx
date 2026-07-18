import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Terminal, Database, Wrench, Sparkles } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Core AI & Mathematics",
      icon: <Sparkles size={20} />,
      skills: ["Machine Learning", "Neural Architectures", "Statistical Modeling", "Linear Algebra"]
    },
    {
      title: "Neural Frameworks",
      icon: <Terminal size={20} />,
      skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "Hugging Face", "Keras"]
    },
    {
      title: "Data Engineering & Systems",
      icon: <Database size={20} />,
      skills: ["Pandas / NumPy", "Vector DBs (Pinecone)", "SQL / NoSQL", "ETL Pipelines", "Cloud Deployment"]
    },
    {
      title: "Software Engineering",
      icon: <Wrench size={20} />,
      skills: ["TypeScript / React", "Git / CI-CD", "System Architecture", "REST APIs", "Docker"]
    }
  ];

  return (
    <Section id="skills" title="Technical Arsenal" subtitle="Expert-level competencies in artificial intelligence and scalable data systems.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative bg-black/40 backdrop-blur-md border border-border p-8 rounded-none transition-all duration-300 hover:border-primary/50"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />

            <div className="flex items-center gap-4 mb-6">
              <div className="text-primary opacity-70 group-hover:opacity-100 transition-opacity">
                {category.icon}
              </div>
              <h3 className="font-mono text-sm tracking-widest uppercase font-bold text-white">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1 text-[11px] font-mono border border-white/5 bg-white/[0.04] text-white/60 transition-all duration-300 group-hover:border-primary/20 group-hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
