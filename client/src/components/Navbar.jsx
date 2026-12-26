import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { springConfigs } from "@/hooks/useScrollVelocity";
import { SEO_PROFILE } from "@/lib/seo";

// Same order and numbering as the page itself.
const navLinks = [
  { name: "Work", num: "02", href: "#projects" },
  { name: "Experience", num: "03", href: "#experience" },
  { name: "Stack", num: "04", href: "#skills" },
  { name: "About", num: "05", href: "#about" },
];

const observedIds = ["home", "contact", ...navLinks.map((link) => link.href.slice(1))];

const NAV_HIDE_DELAY_MS = 4500;

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const hideTimeoutRef = useRef(null);
  const rafRef = useRef(null);

  // Throttled scroll handler
  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      // Show navbar on scroll
      setIsVisible(true);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
      if (scrollY >= 100) {
        hideTimeoutRef.current = setTimeout(() => setIsVisible(false), NAV_HIDE_DELAY_MS);
      }

      // Set home as active if at top of page
      if (scrollY < 100) {
        setActiveSection("home");
      }

      rafRef.current = null;
    });
  }, []);

  // IntersectionObserver for active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = observedIds.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  // Show navbar on user interaction
  const handleUserInteraction = useCallback(() => {
    setIsVisible(true);
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    if (window.scrollY >= 100) {
      hideTimeoutRef.current = setTimeout(() => setIsVisible(false), NAV_HIDE_DELAY_MS);
    }
  }, []);

  useEffect(() => {
    const events = ['touchstart', 'mousedown'];
    events.forEach(event => document.addEventListener(event, handleUserInteraction, { passive: true }));
    return () => events.forEach(event => document.removeEventListener(event, handleUserInteraction));
  }, [handleUserInteraction]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Force navbar visible in home section
  useEffect(() => {
    if (activeSection === "home") {
      setIsVisible(true);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    }
  }, [activeSection]);

  // Show navbar on cursor movement when hidden
  useEffect(() => {
    const handleMouseMove = () => {
      if (!isVisible) {
        setIsVisible(true);
        if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        if (window.scrollY >= 100) {
          hideTimeoutRef.current = setTimeout(() => setIsVisible(false), NAV_HIDE_DELAY_MS);
        }
      }
    };
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [isVisible]);

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { type: "spring", stiffness: 300, damping: 35 },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 35,
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: 40 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => {
          setIsVisible(true);
          if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        }}
        onMouseLeave={() => {
          if (window.scrollY >= 100) {
            hideTimeoutRef.current = setTimeout(() => setIsVisible(false), NAV_HIDE_DELAY_MS);
          }
        }}
        className="nv"
        data-scrolled={scrolled || undefined}
        aria-label="Primary"
      >
        <div className="ed-wrap nv-row">
          {/* Wordmark */}
          <a href="#home" className="nv-brand" aria-label="RP Rishi Patel, back to top">
            <span className="nv-mark" aria-hidden="true">RP</span>
            <span className="nv-name">Rishi Patel</span>
          </a>

          {/* Desktop links */}
          <ul className="nv-links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.name}>
                  <a href={link.href} className="nv-link" data-active={isActive || undefined}>
                    <span className="nv-num">{link.num}</span>
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nv-underline"
                        className="nv-under"
                        transition={{ type: "spring", ...springConfigs.snappy }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="nv-actions">
            <MagneticButton strength={0.2}>
              <a href="#contact" className="nv-cta">
                <span className="nv-dot" aria-hidden="true" />
                Let&apos;s talk
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="nv-burger"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={20} strokeWidth={1.6} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={20} strokeWidth={1.6} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Reading progress */}
        <motion.span className="nv-progress" style={{ scaleX: progress }} aria-hidden="true" />
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-background/90 backdrop-blur-md z-40 md:hidden"
            />

            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="nv-sheet"
              role="dialog"
              aria-label="Menu"
            >
              <div className="nv-sheet-head">
                <span className="ed-label" style={{ margin: 0 }}>Index</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="nv-burger"
                  aria-label="Close menu"
                >
                  <X size={20} strokeWidth={1.6} />
                </button>
              </div>

              <ul className="nv-sheet-links">
                {navLinks.map((link) => (
                  <motion.li key={link.name} variants={menuItemVariants}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      data-active={activeSection === link.href.slice(1) || undefined}
                    >
                      <span className="nv-num">{link.num}</span>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div variants={menuItemVariants} className="nv-sheet-foot">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="nv-cta nv-cta-block"
                >
                  <span className="nv-dot" aria-hidden="true" />
                  Let&apos;s talk
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a className="nv-mail" href={`mailto:${SEO_PROFILE.email}`}>
                  {SEO_PROFILE.email}
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
