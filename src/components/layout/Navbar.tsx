import { useState } from "react";
import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Button } from "@/components/common/Button";
import MagneticButton from "@/components/common/MagneticButton";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import logoImg from "@/assets/logos/migrato-logo-light-bg.png";
import MobileMenu from "./MobileMenu";
import { useScrolled } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const { pathname } = useLocation();
  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        solid ? "bg-white/95 border-b border-navy-50 shadow-sm backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Migrato Dream Jobs home">
          <img src={logoImg} alt="Migrato Dream Jobs" className="h-12 w-auto md:h-14" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <RouterNavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "text-sm font-semibold transition-colors",
                  solid ? "text-migdark/80 hover:text-navy-600" : "text-migdark/90 hover:text-navy-600",
                  isActive && "text-green-700"
                )
              }
            >
              {link.label}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {/* <span className="text-xs font-medium text-migdark/60">EN | العربية</span> */}
          <WhatsAppButton variant="inline" label="WhatsApp" />
          <MagneticButton strength={10}>
            <Button as="a" href="/#eligibility" size="md">
              Free Eligibility Assessment
            </Button>
          </MagneticButton>
        </div>

        <button
          className="rounded-lg p-2 text-migdark lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
