import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Award, ShieldCheck, ExternalLink, Trophy, Star } from "lucide-react";

export function Certificates() {
  const certifications = [
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      date: "Jan 2026",
      description: "Completed IBM's foundational AI course covering core concepts in Machine Learning, Deep Learning, and Natural Language Processing.",
      verify: "https://www.credly.com/badges/27da7e5c-c256-"
    },
    {
      title: "Introduction to Cyber Security",
      issuer: "SWAYAM / Uttarakhand Open University (IGNOU)",
      date: "Jan 2026",
      description: "Completed the 4-credit proctored course on Cyber Security with a consolidated score of 71/100. Offered by Dr. Jeetendra Pande.",
      verify: "https://www.linkedin.com/in/pratheeksha-89b02b259"
    },
    {
      title: "Elements of AI",
      issuer: "University of Helsinki & MinnaLearn",
      date: "Aug 2025",
      description: "Completed the free online course covering the basics of Artificial Intelligence — what AI is, how it can be applied, and how it affects our lives.",
      verify: "https://www.linkedin.com/in/pratheeksha-89b02b259"
    },
    {
      title: "Data Structures & Algorithms in Python: Fundamental Data Structures",
      issuer: "Infosys Springboard",
      date: "Jan 2025",
      description: "Course completion certificate for mastering fundamental data structures implemented in Python.",
      verify: "https://verify.onwingspan.com"
    },
    {
      title: "Generative AI for All",
      issuer: "Infosys Springboard",
      date: "Jan 2025",
      description: "Course completion certificate covering the fundamentals of Generative AI and its real-world applications.",
      verify: "https://verify.onwingspan.com"
    }
  ];

  const awards = [
    {
      title: "Outstanding Student of the Year",
      issuer: "NITTE Institute of Professional Education",
      date: "Sep 2024",
      icon: <Trophy size={20} />
    },
    {
      title: "Overall Performer",
      issuer: "The Global Point",
      date: "Jul 2024",
      icon: <Star size={20} />
    }
  ];

  return (
    <Section id="achievements" className="bg-slate-50" title="Certifications & Awards" subtitle="Recognized learning and academic achievements.">
      <div className="max-w-4xl mx-auto space-y-14">

        {/* — Certifications — */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-xl font-bold font-display text-foreground">Certifications</h3>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="space-y-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-foreground font-display">{cert.title}</h4>
                      <p className="text-sm text-primary font-semibold mt-0.5">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-xl">{cert.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full">
                      Issued {cert.date}
                    </span>
                    <a
                      href={cert.verify}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <ExternalLink size={13} /> Verify on LinkedIn
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* — Awards & Recognition — */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Award size={18} />
            </div>
            <h3 className="text-xl font-bold font-display text-foreground">Awards & Recognition</h3>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                  {award.icon}
                </div>
                <div>
                  <h4 className="font-bold text-foreground font-display">{award.title}</h4>
                  <p className="text-sm text-muted-foreground mt-0.5">{award.issuer}</p>
                  <span className="inline-block mt-2 text-xs font-semibold text-slate-400">{award.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* — Languages — */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">A</div>
            <h3 className="text-xl font-bold font-display text-foreground">Languages</h3>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <div className="flex flex-wrap gap-3">
            {["English", "Kannada", "Hindi"].map((lang, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.3 }}
                className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 text-foreground font-semibold text-sm shadow-sm hover:border-primary/30 transition-colors"
              >
                {lang}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
}
