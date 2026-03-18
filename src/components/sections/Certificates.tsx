import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Award, ShieldCheck, ExternalLink, Trophy, Star } from "lucide-react";

export function Certificates() {
  const certifications = [
    {
      title: "AI & Neural Process Fundamentals",
      issuer: "IBM",
      date: "Jan 2026",
      description: "Deep-dive into supervised architectures, neural network synchronization, and computational linguistic paradigms.",
      verify: "https://www.credly.com/badges/27da7e5c-c256-",
      id: "IBM_CERT_AI_v1"
    },
    {
      title: "Computational Cyber Security",
      issuer: "IGNOU / Uttarakhand Open University",
      date: "Jan 2026",
      description: "Proctored investigation of high-level threat vectors and secure data architecture. Score: 71/100 (Distinction level).",
      verify: "https://www.linkedin.com/in/pratheeksha-89b02b259",
      id: "CERT_SEC_UOU"
    },
    {
      title: "Elements of Artificial Intelligence",
      issuer: "University of Helsinki",
      date: "Aug 2025",
      description: "Mathematical foundations of probabilistic AI, decision-making agents, and ethical neural frameworks.",
      verify: "https://www.linkedin.com/in/pratheeksha-89b02b259",
      id: "HELSINKI_AI_CORE"
    },
    {
      title: "Algorithms & Neural Data Structures",
      issuer: "Infosys Springboard",
      date: "Jan 2025",
      description: "Advanced Pythonic implementation of high-performance data structures for data science acceleration.",
      verify: "https://verify.onwingspan.com",
      id: "DSA_PY_SPRING"
    }
  ];

  const awards = [
    {
      title: "Outstanding Student Scholar",
      issuer: "NITTE Institute",
      date: "2024",
      icon: <Trophy size={16} />
    },
    {
      title: "Elite Overall Performer",
      issuer: "The Global Point",
      date: "2024",
      icon: <Star size={16} />
    }
  ];

  return (
    <Section id="achievements" title="Credentials & Distinctions" subtitle="Technical certifications and peer-recognized academic excellence.">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Technical Certs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group p-6 border border-border bg-black/40 backdrop-blur-md hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4 font-mono text-[9px] tracking-widest uppercase">
                  <span className="text-primary font-bold">[VERIFIED_CREDENTIAL]</span>
                  <span className="text-white/40">{cert.id}</span>
                </div>
                <h4 className="text-lg font-display font-black text-white mb-2 leading-tight uppercase italic">{cert.title}</h4>
                <p className="font-mono text-[10px] text-primary mb-4">{cert.issuer}</p>
                <p className="text-xs text-white/70 leading-relaxed mb-6">{cert.description}</p>
              </div>
              
              <div className="flex items-center justify-between border-t border-white/[0.03] pt-4 mt-auto font-mono text-[10px]">
                 <span className="text-white/40">ISSUED_DATE: {cert.date}</span>
                 <a href={cert.verify} target="_blank" className="flex items-center gap-1.5 text-primary hover:text-white transition-colors">
                    VERIFY_HASH <ExternalLink size={10} />
                 </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Awards Band */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch">
           <div className="md:w-1/3 flex items-center gap-4 p-8 border border-primary/20 bg-primary/10 backdrop-blur-md">
              <Award className="text-primary shrink-0" size={32} />
              <h3 className="font-display font-black text-white tracking-widest uppercase text-xl leading-none italic">Technical<br/>Distinctions</h3>
           </div>
           <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {awards.map((award, idx) => (
                <div key={idx} className="p-6 border border-border bg-black/40 backdrop-blur-md flex flex-col justify-center gap-2 font-mono">
                   <div className="flex items-center justify-between">
                     <span className="text-primary opacity-50">{award.icon}</span>
                     <span className="text-[10px] text-white/40">[{award.date}]</span>
                   </div>
                   <h4 className="text-xs font-bold text-white tracking-wide uppercase">{award.title}</h4>
                   <p className="text-[9px] text-white/50 uppercase">{award.issuer}</p>
                </div>
              ))}
           </div>
        </div>

      </div>
    </Section>
  );
}
