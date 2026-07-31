import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { revealTransition, revealVariants } from "@/lib/reveal";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** Wrapper padrão de revelação no scroll (opacity + translateY, uma vez). */
export const Reveal = ({ children, delay = 0, className }: Props) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={revealTransition(delay)}
    >
      {children}
    </motion.div>
  );
};
