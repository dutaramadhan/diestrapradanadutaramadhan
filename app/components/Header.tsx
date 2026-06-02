"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { clsx } from "clsx";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  // { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const atTop = currentScrollY < 50;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(!atTop);
      setIsVisible(true);
      setScrollProgress(maxScroll > 0 ? currentScrollY / maxScroll : 0);

      if (timeoutId) clearTimeout(timeoutId);

      if (!atTop && !isHovered) {
        timeoutId = setTimeout(() => {
          if (window.scrollY > 50) {
            setIsVisible(false);
          }
        }, 2000);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isHovered]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem("theme", nextTheme);
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      onMouseEnter={() => {
        setIsHovered(true);
        setIsVisible(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-transform duration-500",
        isVisible || isMobileMenuOpen ? "translate-y-0" : "-translate-y-full",
        isScrolled
          ? "backdrop-blur-md border-b border-white/10"
          : "bg-transparent",
      )}
    >
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400"
        style={{ scaleX: scrollProgress }}
      />
      <div className="max-w-[1700px] mx-auto flex justify-between items-center px-4 md:px-8 py-4">
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "#hero")}
          className="text-2xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 px-0 md:px-8"
        >
          <span className="text-white">DI</span>
          <span className="text-cyan-300">ESTRA</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-3 mr-8 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={clsx(
                  "relative px-4 py-2 text-base font-semibold transition-colors",
                  isActive ? "text-white" : "text-gray-300 hover:text-white",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 rounded-full border border-cyan-200/30 bg-cyan-200/15 shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{link.name}</span>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Toggle theme"
          onClick={toggleTheme}
          className="hidden md:inline-flex items-center justify-center mr-4 p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <span className="theme-icon-sun">
            <Sun size={22} />
          </span>
          <span className="theme-icon-moon">
            <Moon size={22} />
          </span>
        </button>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center p-2 rounded-full bg-white/5 border border-white/10 text-white"
          >
            <span className="theme-icon-sun">
              <Sun size={22} />
            </span>
            <span className="theme-icon-moon">
              <Moon size={22} />
            </span>
          </button>
          <button
            aria-label="Toggle navigation menu"
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="flex flex-col items-center py-8 gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={clsx(
                    "rounded-full px-5 py-2 text-2xl font-medium transition-colors",
                    activeSection === link.href
                      ? "bg-cyan-300/15 text-white"
                      : "text-gray-300 hover:text-white",
                  )}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
