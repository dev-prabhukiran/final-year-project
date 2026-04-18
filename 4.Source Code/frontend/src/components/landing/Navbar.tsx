import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ThemeToggle from "../ThemeToggle";

const navLinks = [
  { label: "Features", type: "section", id: "features" },
  { label: "Use Cases", type: "section", id: "use-cases" },
  { label: "Privacy", type: "section", id: "privacy" },
  { label: "Pricing", type: "route", path: "/pricing" },
];
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="text-primary"
          >
            <rect
              x="2"
              y="8"
              width="3"
              height="12"
              rx="1.5"
              fill="currentColor"
              opacity="0.5"
            />
            <rect
              x="7"
              y="4"
              width="3"
              height="20"
              rx="1.5"
              fill="currentColor"
              opacity="0.7"
            />
            <rect
              x="12"
              y="2"
              width="3"
              height="24"
              rx="1.5"
              fill="currentColor"
            />
            <rect
              x="17"
              y="6"
              width="3"
              height="16"
              rx="1.5"
              fill="currentColor"
              opacity="0.7"
            />
            <rect
              x="22"
              y="9"
              width="3"
              height="10"
              rx="1.5"
              fill="currentColor"
              opacity="0.5"
            />
          </svg>
          <span className="font-display text-lg font-bold text-foreground">
            Voice<span className="text-primary">Scribe</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.type === "section" ? (
              <a
                key={link.label}
                href={`/#${link.id}`}
                className="nav-link text-sm"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.path}
                className="nav-link text-sm"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="hero" size="sm">
              Sign Up
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass-card border-t border-border"
        >
          <div className="section-container py-4 flex flex-col gap-3">
            {navLinks.map((link) =>
              link.type === "section" ? (
                <a
                  key={link.label}
                  href={`/#${link.id}`}
                  className="..."
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.path}
                  className="..."
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="flex gap-3 pt-2">
              <ThemeToggle />
              <Link to="/login">
                <Button variant="ghost" size="sm" className="flex-1">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="hero" size="sm" className="flex-1">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
