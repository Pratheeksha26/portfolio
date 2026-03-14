import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Section({ id, title, subtitle, children, className, ...props }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 md:py-32 w-full", className)} {...props}>
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        {(title || subtitle) && (
          <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
            {title && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="relative inline-block mb-6"
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-current relative z-10 tracking-tight">
                  {title}
                </h2>
                {/* Decorative accent behind title */}
                <div className="absolute -bottom-2 -right-4 w-12 h-12 bg-primary/20 rounded-full blur-xl -z-10" />
                <div className="absolute -top-2 -left-4 w-8 h-8 bg-purple-500/20 rounded-full blur-lg -z-10" />
              </motion.div>
            )}
            
            {title && (
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "80px", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-purple-500 rounded-full" />
                <div className="h-1.5 w-3 bg-purple-500 rounded-full" />
              </motion.div>
            )}

            {subtitle && (
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg md:text-xl text-current opacity-70 max-w-2xl font-light"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
