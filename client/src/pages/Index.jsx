import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorFollower from "@/components/CursorFollower";
import { MouseFollowingEyes } from "@/components/ui/mouse-following-eyes";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { ReactLenis } from "lenis/react";

const Index = () => {
  useSmoothScroll();
  usePauseOffscreen(".ed-section, .hx");

  return (
    <>
      <motion.div
        className="relative cursor-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Custom cursor */}
        <CursorFollower />

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <ReactLenis root options={{ smoothWheel: true, lerp: 0.08 }}>
          <main className="relative z-10">
            <Hero />
            <Marquee />
            <Projects />
            <Experience />
            <Skills />
            <About />
            <Contact />
          </main>
        </ReactLenis>

        {/* Footer */}
        <Footer />

        {/* Persistent bottom-right mascot */}
        <MouseFollowingEyes />
      </motion.div>
    </>
  );
};

export default Index;
