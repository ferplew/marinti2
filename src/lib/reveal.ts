import type { Transition } from "framer-motion";

/** Easing customizado do projeto — saída rápida, assentamento suave. */
export const EASE_MARIN = [0.22, 1, 0.36, 1] as const;

export const revealTransition = (delay = 0): Transition => ({
  duration: 0.7,
  ease: EASE_MARIN,
  delay,
});

/** Revelação de scroll: apenas opacity + transform. */
export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};
