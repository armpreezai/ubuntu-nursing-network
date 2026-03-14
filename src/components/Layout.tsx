import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Heart, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Compliance", path: "/compliance" },
  { name: "Partner With Us", path: "/partner" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 items-center">
        <div className="flex justify-start">
          <Link to="/" className="flex items-center gap-2 group">
            <img 
              src="/ubuntu-logo.png" 
              alt="Ubuntu Nursing Network Logo" 
              className="h-24 md:h-36 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav - Centered */}
        <div className="hidden md:flex items-center justify-center gap-4 lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "nav-link whitespace-nowrap",
                location.pathname === item.path ? "text-secondary font-bold" : "text-primary"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex justify-end items-center gap-4">
          <div className="hidden md:block">
            <Link to="/contact" className="btn-primary py-2 px-5 text-sm whitespace-nowrap">
              Request Staff
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-black/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-lg font-medium",
                    location.pathname === item.path ? "text-secondary" : "text-primary"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="btn-primary text-center"
                onClick={() => setIsOpen(false)}
              >
                Request Staff
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function PhilosophyBanner() {
  return (
    <div className="bg-white pb-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-primary rounded-[2rem] py-6 px-8 text-white shadow-2xl flex items-center justify-center text-center transform hover:scale-105 transition-transform duration-300">
          <p className="text-lg md:text-xl font-bold leading-tight">
            Rooted in the African philosophy of "I am because we are."
          </p>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        
        {/* Quick Links */}
        <div className="flex flex-col items-center">
          <h4 className="font-bold mb-6 text-accent text-lg">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/80">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-secondary transition-colors">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Areas */}
        <div className="flex flex-col items-center">
          <h4 className="font-bold mb-6 text-accent text-lg">Service Areas</h4>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/80">
            {[
              "Western Cape", "Gauteng", "Eastern Cape", "KwaZulu-Natal",
              "Northern Cape", "Free State", "Mpumalanga", "Limpopo", "North West"
            ].map((area) => (
              <div key={area} className="flex items-start gap-2">
                <div className="w-1 h-1 bg-secondary rounded-full shrink-0 mt-1.5" />
                <span className="leading-tight text-left">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center">
          <h4 className="font-bold mb-6 text-accent text-lg">Contact Info</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="flex items-center gap-3 justify-center">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>063 136 4717</span>
            </li>
            <li className="flex items-center gap-3 justify-center">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>info@ubuntunursing.co.za</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 text-center text-xs text-white/50">
        <div>
          <p>© {new Date().getFullYear()} Ubuntu Nursing Network.</p>
          <p>All rights reserved.</p>
        </div>

        <div>
          <p>Enterprise Name: UBUNTU NURSING NETWORK</p>
          <p>Enterprise Number: 2026/0624221/07</p>
        </div>

        <div className="flex flex-col gap-1">
          <Link to="/capability-statement" className="hover:text-white transition-colors">Capability Statement</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
