import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Award, ShieldCheck, Sparkles } from "lucide-react";

export function Certificates() {
  const achievements = [
    {
      title: "Elements of AI",
      issuer: "University of Helsinki and MinnaLearn",
      date: "Aug 2025",
      type: "certificate"
    },
    {
      title: "Outstanding Student of the Year",
      issuer: "NITTE Institute of Professional Education",
      date: "Sep 2024",
      type: "award"
    },
    {
      title: "Overall Performer",
      issuer: "The Global Point",
      date: "Jul 2024",
      type: "award"
    }
  ];

  return (
    <Section id="achievements" title="Recognition & Awards" subtitle="Acknowledging academic and professional excellence." className="bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-8 rounded-3xl bg-card border border-border shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-start sm:items-center gap-6 mb-6 sm:mb-0">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                item.type === 'award' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-500' : 'bg-primary/10 text-primary'
              }`}>
                {item.type === 'award' ? <Award size={32} /> : <ShieldCheck size={32} />}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors font-display">{item.title}</h3>
                <p className="text-lg text-muted-foreground mt-1">{item.issuer}</p>
              </div>
            </div>
            <div className="sm:text-right pl-22 sm:pl-0 shrink-0">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-primary font-bold text-sm border border-primary/10">
                <Sparkles size={16} />
                {item.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="max-w-4xl mx-auto mt-24">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-display font-bold inline-block relative">
            Languages
            <div className="absolute -bottom-3 left-1/4 right-1/4 h-1 bg-primary/20 rounded-full" />
          </h3>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {["English", "Kannada", "Hindi"].map((lang, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="px-10 py-4 rounded-2xl bg-card border border-border text-foreground font-semibold text-xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              {lang}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
