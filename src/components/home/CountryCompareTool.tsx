import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { Button } from "@/components/common/Button";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const MAX_COMPARE = 3;

const checklist = [
  "Free eligibility & document review",
  "Verified employer / route matching",
  "Attestation, translation & insurance support",
  "Appointment booking & interview coaching",
];

export default function CountryCompareTool() {
  const [selected, setSelected] = useState<string[]>([destinations[0].code, destinations[2].code]);

  const toggle = (code: string) => {
    setSelected((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, code];
    });
  };

  const selectedDestinations = destinations.filter((d) => selected.includes(d.code));

  return (
    <div>
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {destinations.map((d) => {
            const active = selected.includes(d.code);
            const disabled = !active && selected.length >= MAX_COMPARE;
            return (
              <button
                key={d.code}
                onClick={() => toggle(d.code)}
                disabled={disabled}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-green-600 bg-green-600 text-white"
                    : disabled
                    ? "cursor-not-allowed border-navy-50 text-migdark/25"
                    : "border-navy-50 text-migdark/60 hover:border-navy-600 hover:text-navy-600"
                )}
              >
                {active ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                {d.country}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-migdark/45">Pick up to {MAX_COMPARE} destinations to compare.</p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {selectedDestinations.map((d) => (
            <motion.div
              key={d.code}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-navy-50 bg-white p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-navy-600">{d.country}</h3>
                <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-bold text-navy-600">
                  {d.code}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-green-700">{d.category}</p>

              <ul className="mt-5 space-y-2.5">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-migdark/65">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>

        {selectedDestinations.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-navy-50 p-10 text-center text-sm text-migdark/45">
            Select at least one destination above to compare.
          </div>
        )}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-miglight p-6">
          <p className="max-w-md text-sm text-migdark/65">
            Costs and timelines depend on your qualifications and case specifics — your case
            manager confirms exact figures during your free assessment.
          </p>
          <Button as="a" href="/#eligibility">
            Get My Exact Timeline & Cost
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
