import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

export function Skills() {
  const skillCategories = [
    {
      title: "Programming & Languages",
      skills: ["Python", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Data Science & Machine Learning",
      skills: ["Data Preprocessing", "Data Visualization", "Feature Engineering", "Model Training", "Model Evaluation", "NLP", "LLMs"]
    },
    {
      title: "Libraries & Tools",
      skills: ["Scikit-learn", "TensorFlow", "NumPy", "Pandas", "Pinecone Vector DB", "Ollama", "Gradio"]
    },
    {
      title: "Soft Skills",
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
    <Section id="skills" className="bg-muted/30" title="Core Skills" subtitle="My technical toolkit and interpersonal strengths.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-sm border border-border"
          >
            <h3 className="text-xl font-display font-bold text-foreground mb-6 pb-4 border-b border-border/50 flex items-center gap-3">
              <span className="w-2 h-8 bg-primary rounded-full inline-block"></span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <motion.div key={sIdx} variants={itemVariants}>
                  <Badge variant={idx % 2 === 0 ? "default" : "accent"} className="px-4 py-1.5 text-sm">
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
