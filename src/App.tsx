import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import ScrollToTop from "@/components/common/ScrollToTop";
import ScrollProgressBar from "@/components/common/ScrollProgressBar";
import StickyMiniCTA from "@/components/common/StickyMiniCTA";
import PageTransition from "@/components/common/PageTransition";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Destinations from "@/pages/Destinations";
import Process from "@/pages/Process";
import FAQPage from "@/pages/FAQPage";
import Contact from "@/pages/Contact";
import Jobs from "@/pages/Jobs";
import { PrivacyPolicy, Terms, CookiePolicy } from "@/pages/Legal";
import NotFound from "@/pages/NotFound";

export default function App() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />
      <StickyMiniCTA />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/process" element={<Process />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
