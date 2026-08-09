import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}

const offsets: Record<string, { x?: number; y?: number }> = {
  up: { y: 24 },
  left: { x: -24 },
  right: { x: 24 },
  none: {},
};

export default function Reveal({ children, delay = 0, direction = "up", className }: RevealProps) {
  const reduced = useReducedMotion();
  const offset = offsets[direction];
  const ref = useRef<HTMLDivElement>(null);

  // Explicit inView boolean + toggled `animate` prop instead of relying on
  // whileInView's implicit revert-to-initial — that's inconsistent about
  // replaying once an element has already been seen. This always replays.
  const inView = useInView(ref, { once: false, margin: "0px 0px -100px 0px", amount: 0.15 });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{ duration: 0.6, delay: inView ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
