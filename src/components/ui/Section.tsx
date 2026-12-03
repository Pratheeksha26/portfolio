import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  ...props
}: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingId = title ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-24 md:py-32 w-full", className)}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {(eyebrow || title || subtitle) && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-12 md:mb-16 max-w-2xl"
          >
            {eyebrow && <p className="type-eyebrow mb-3">{eyebrow}</p>}
            {title && (
              <h2 id={headingId} className="type-h2 text-foreground">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="type-body text-muted-foreground mt-4">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
