import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Code2, Database, BrainCircuit, Users } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <BrainCircuit size={24} className="text-primary" />,
      title: "AI & ML Enthusiast",
      desc: "Deep interest in LLMs, NLP, and model building."
    },
    {
      icon: <Database size={24} className="text-primary" />,
      title: "Data Analysis",
      desc: "Extracting actionable insights through preprocessing and visualization."
    },
    {
      icon: <Code2 size={24} className="text-primary" />,
      title: "Problem Solver",
      desc: "Enjoy tackling daily coding challenges and complex technical tasks."
    },
    {
      icon: <Users size={24} className="text-primary" />,
      title: "Collaborator",
      desc: "Strong presenter and team player with event management experience."
    }
  ];

  return (
    <Section id="about" title="About Me" subtitle="A brief introduction to who I am and what I do.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-display font-semibold text-foreground">
            Dedicated & Enthusiastic Learner
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am a first-year MCA student passionate about technology and eager to apply my knowledge in Artificial Intelligence and Data Science in real-world settings.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With a strong foundation built during my BCA and ongoing MCA studies, I seek opportunities to contribute to innovative solutions through collaboration. Whether it's building recommendation engines, analyzing large datasets, or exploring the capabilities of LLMs, I am driven by the desire to learn and create.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {highlights.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
