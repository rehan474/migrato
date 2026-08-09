import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { useScrolled } from "@/hooks/useScrollProgress";

/**
 * A slim CTA strip that appears once the visitor scrolls well past the hero —
 * keeps "Free Eligibility Assessment" reachable without re-showing the full navbar CTA.
 * Only shown on the homepage, where the #eligibility anchor lives on-page.
 */
export default function StickyMiniCTA() {
  const scrolled = useScrolled(720);
  const { pathname } = useLocation();
  const show = scrolled && pathname === "/";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="sticky top-20 z-40 hidden border-b border-green-700/20 bg-navy-600/95 backdrop-blur-md sm:block"
        >
          <div className="container-page flex h-11 items-center justify-between">
            <p className="text-xs font-semibold text-white/90">
              Free eligibility check — response within one business day.
            </p>
            <Button as="a" href="/#eligibility" size="sm" className="h-8 px-4 text-xs">
              Check Eligibility
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
