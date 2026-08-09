import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { navLinks } from "@/data/navigation";
import { Button } from "@/components/common/Button";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-navy-50 bg-white lg:hidden"
        >
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className="rounded-lg px-3 py-3 text-base font-semibold text-migdark hover:bg-navy-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3">
              <Button as="a" href="/#eligibility" onClick={onClose}>
                Free Eligibility Assessment
              </Button>
              <WhatsAppButton variant="inline" />
              {/* <span className="text-center text-xs font-medium text-migdark/60">EN | العربية</span> */}
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
