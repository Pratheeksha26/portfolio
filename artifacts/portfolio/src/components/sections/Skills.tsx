import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Terminal, Database, Wrench, Sparkles } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Terminal className="w-6 h-6 text-primary" />,
      skills: ["Python", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Data & ML",
      icon: <Database className="w-6 h-6 text-purple-500" />,
      skills: ["Data Preprocessing", "Data Visualization", "Feature Engineering", "Model Training", "Model Evaluation", "NLP", "LLMs"]
    },
    {
      title: "Tools & Libs",
      icon: <Wrench className="w-6 h-6 text-indigo-500" />,
      skills: ["Scikit-learn", "TensorFlow", "NumPy", "Pandas", "Pinecone Vector DB", "Ollama", "Gradio"]
    },
    {
      title: "Soft Skills",
      icon: <Sparkles className="w-6 h-6 text-pink-500" />,
      skills: ["Communication", "Presentation", "Teamwork", "Event Management", "Problem Solving"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Section id="skills" className="bg-secondary text-secondary-foreground" title="Technical Toolkit" subtitle="Technologies and skills I use to build solutions.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
            
            <h3 className="text-2xl font-display font-bold text-white mb-8 pb-4 border-b border-white/10 flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-xl">
                {category.icon}
              </div>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <motion.div key={sIdx} variants={itemVariants}>
                  <span className="inline-flex items-center px-4 py-2 rounded-lg bg-white/10 hover:bg-primary/40 text-white/90 hover:text-white text-sm font-medium border border-white/5 hover:border-primary/50 transition-all cursor-default">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
