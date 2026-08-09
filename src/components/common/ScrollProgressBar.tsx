import { motion, useScroll, useSpring } from "framer-motion";

/** Thin brand-colored progress bar pinned to the very top of the viewport. */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-green-600"
      aria-hidden="true"
    />
  );
}
