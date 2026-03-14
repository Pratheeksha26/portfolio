import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Award, CheckCircle2 } from "lucide-react";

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
    <Section id="achievements" title="Certificates & Awards" subtitle="Recognition for academic and professional excellence.">
      <div className="max-w-4xl mx-auto grid gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
          >
            <div className="flex items-start sm:items-center gap-4 mb-4 sm:mb-0">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                item.type === 'award' ? 'bg-amber-100 text-yellow-600 dark:bg-amber-900/30 dark:text-yellow-500' : 'bg-primary/10 text-primary'
              }`}>
                {item.type === 'award' ? <Award size={24} /> : <CheckCircle2 size={24} />}
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground">{item.issuer}</p>
              </div>
            </div>
            <div className="sm:text-right pl-16 sm:pl-0">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                {item.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="max-w-4xl mx-auto mt-16 pt-10 border-t border-border">
        <h3 className="text-2xl font-display font-bold text-center mb-8">Languages</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {["English", "Kannada", "Hindi"].map((lang, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-8 py-3 rounded-xl bg-card border border-border text-foreground font-medium text-lg shadow-sm"
            >
              {lang}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
