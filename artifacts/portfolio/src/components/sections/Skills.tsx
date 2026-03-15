import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Terminal, Database, Wrench, Sparkles } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Terminal size={20} />,
      skills: ["Python", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Data & ML",
      icon: <Database size={20} />,
      skills: ["Data Preprocessing", "Data Visualization", "Feature Engineering", "Model Training", "Model Evaluation", "NLP", "LLMs"]
    },
    {
      title: "Tools & Libraries",
      icon: <Wrench size={20} />,
      skills: ["Scikit-learn", "TensorFlow", "NumPy", "Pandas", "Pinecone", "Ollama", "Gradio"]
    },
    {
      title: "Soft Skills",
      icon: <Sparkles size={20} />,
      skills: ["Communication", "Presentation", "Teamwork", "Event Management", "Problem Solving"]
    }
  ];

  return (
    <Section id="skills" title="Technical Toolkit" subtitle="Technologies and skills I use to build solutions.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-7 hover:border-primary/30 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                {category.icon}
              </div>
              <h3 className="font-bold text-foreground font-display text-lg">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 text-sm rounded-lg bg-slate-50 text-slate-700 border border-slate-200 font-medium hover:bg-primary/8 hover:border-primary/30 hover:text-primary transition-all duration-200 cursor-default"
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
