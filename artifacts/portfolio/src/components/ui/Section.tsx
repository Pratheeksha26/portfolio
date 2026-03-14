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
    <section id={id} className={cn("py-20 md:py-32 w-full", className)} {...props}>
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        {(title || subtitle) && (
          <div className="mb-12 md:mb-20 flex flex-col items-center text-center">
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg text-muted-foreground max-w-2xl"
              >
                {subtitle}
              </motion.p>
            )}
            {title && (
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "60px" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-1.5 bg-primary rounded-full mt-6"
              />
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
