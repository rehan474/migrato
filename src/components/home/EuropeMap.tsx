import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { destinations, Destination } from "@/data/destinations";
import { cn } from "@/lib/utils";

// Simplified continent silhouette (decorative — not survey-accurate) so the panel
// reads clearly as "Europe" rather than an empty box of dots.
const CONTINENT_PATH =
  "M18,10 L30,6 L42,9 L52,6 L64,9 L74,7 L84,12 L90,20 L88,30 L92,38 L86,46 L88,56 L80,64 L72,60 L64,66 L54,62 L46,68 L36,64 L26,68 L16,60 L20,50 L12,42 L16,32 L10,22 Z";

// A single explicit useInView drives all children via variants — replays reliably
// every time the panel scrolls into view, unlike per-element whileInView.
const continentVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.6, ease: "easeInOut" as const } },
};

export default function EuropeMap() {
  const [active, setActive] = useState<Destination>(destinations[0]);
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: false, margin: "0px 0px -60px 0px", amount: 0.25 });

  return (
    <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] md:items-center">
      <div className="relative overflow-hidden rounded-2xl border border-navy-50 bg-gradient-to-br from-navy-50 to-white p-4 shadow-card">
        <svg ref={ref} viewBox="0 0 100 80" className="h-auto w-full" role="img" aria-label="Map of European destinations">
          {/* graticule */}
          <g stroke="#2B2E77" strokeOpacity="0.06" strokeWidth="0.3">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 12.5} y1="0" x2={i * 12.5} y2="80" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 13.3} x2="100" y2={i * 13.3} />
            ))}
          </g>

          <motion.path
            d={CONTINENT_PATH}
            fill="#2B2E77"
            fillOpacity="0.08"
            stroke="#2B2E77"
            strokeOpacity="0.35"
            strokeWidth="0.6"
            variants={continentVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          />

          {destinations.map((d, i) => (
            <g key={d.code}>
              <motion.line
                x1={destinations[0].x}
                y1={destinations[0].y}
                x2={d.x}
                y2={d.y}
                stroke="var(--migrato-green)"
                strokeWidth="0.35"
                strokeOpacity={active.code === d.code ? 0.55 : 0.15}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: inView ? 1 : 0 }}
                transition={{ duration: 1, delay: inView ? 0.3 + i * 0.05 : 0 }}
              />
              <motion.circle
                cx={d.x}
                cy={d.y}
                r={active.code === d.code ? 2.6 : 1.8}
                fill={active.code === d.code ? "var(--migrato-green)" : "var(--migrato-navy)"}
                opacity={active.code === d.code ? 1 : 0.6}
                className="cursor-pointer"
                onMouseEnter={() => setActive(d)}
                onFocus={() => setActive(d)}
                tabIndex={0}
                role="button"
                aria-label={`${d.country}: ${d.category}`}
                whileHover={{ scale: 1.3 }}
                initial={{ scale: 0 }}
                animate={{ scale: inView ? 1 : 0 }}
                transition={{ delay: inView ? 0.4 + i * 0.05 : 0, type: "spring", stiffness: 300, damping: 18 }}
              />
              {active.code === d.code && (
                <motion.circle
                  cx={d.x}
                  cy={d.y}
                  r="4.5"
                  fill="none"
                  stroke="var(--migrato-green)"
                  strokeWidth="0.4"
                  initial={{ opacity: 0.8, r: 2 }}
                  animate={{ opacity: 0, r: 6 }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
              <text
                x={d.x + (d.x > 60 ? -2.5 : 2.5)}
                y={d.y + 1}
                fontSize="2.6"
                fontWeight="600"
                textAnchor={d.x > 60 ? "end" : "start"}
                fill="#0A2A19"
                opacity={active.code === d.code ? 1 : 0.45}
              >
                {d.code}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-green-700">Now viewing</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-navy-600">{active.country}</h3>
        <p className="mt-1 text-sm text-migdark/60">{active.category}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {destinations.map((d) => (
            <button
              key={d.code}
              onClick={() => setActive(d)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                active.code === d.code
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-navy-50 text-migdark/60 hover:border-navy-600 hover:text-navy-600"
              )}
            >
              {d.country}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
