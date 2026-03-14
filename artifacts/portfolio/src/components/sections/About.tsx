import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Code2, Database, BrainCircuit, Users } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <BrainCircuit size={28} className="text-primary" />,
      title: "AI & ML Enthusiast",
      desc: "Deep interest in LLMs, NLP, and advanced model building."
    },
    {
      icon: <Database size={28} className="text-primary" />,
      title: "Data Analysis",
      desc: "Extracting actionable insights through thorough preprocessing."
    },
    {
      icon: <Code2 size={28} className="text-primary" />,
      title: "Problem Solver",
      desc: "Enjoy tackling complex coding challenges and architectures."
    },
    {
      icon: <Users size={28} className="text-primary" />,
      title: "Collaborator",
      desc: "Strong presenter and team player with event management."
    }
  ];

  return (
    <Section id="about" title="About Me" subtitle="A brief introduction to who I am and what I do." className="bg-white/40 dark:bg-transparent relative">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="inline-block">
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Dedicated &<br/>
              <span className="text-primary">Enthusiastic Learner</span>
            </h3>
            <div className="h-1.5 w-1/3 bg-gradient-to-r from-primary to-purple-400 rounded-full mt-4" />
          </div>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-light">
            <p>
              I am a first-year MCA student passionate about technology and eager to apply my knowledge in Artificial Intelligence and Data Science in real-world settings.
            </p>
            <p>
              With a strong foundation built during my BCA and ongoing MCA studies, I seek opportunities to contribute to innovative solutions through collaboration. Whether it's building recommendation engines, analyzing large datasets, or exploring the capabilities of LLMs, I am driven by the desire to learn and create.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {highlights.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-white/50 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3 font-display">{item.title}</h4>
              <p className="text-base text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
