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
          <div className="mb-16 md:mb-20 flex flex-col items-center text-center">
            {title && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="relative inline-block mb-4"
              >
                <span className="font-mono text-xs text-primary tracking-[0.2em] uppercase block mb-3 opacity-70">
                  // {title.toLowerCase().replace(/ /g, "_")}
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-current tracking-tight">
                  {title}
                </h2>
              </motion.div>
            )}

            {title && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "64px", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-2 mb-5"
              >
                <div className="h-[2px] w-14 bg-gradient-to-r from-primary to-violet-400 rounded-full" />
                <div className="h-[2px] w-3 bg-violet-400 rounded-full" />
              </motion.div>
            )}

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-base md:text-lg text-current opacity-50 max-w-xl font-light"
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
