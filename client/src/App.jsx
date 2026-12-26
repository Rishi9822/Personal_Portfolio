import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RevealLoader from "./components/RevealLoader";

const queryClient = new QueryClient();

const App = () => {
  const [loading, setLoading] = useState(true);

  // Lock scroll while loading
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = loading ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [loading]);

  // Lets the hero start its entrance only once the loader has cleared.
  useEffect(() => {
    if (loading) return undefined;
    const root = document.documentElement;
    root.dataset.ready = "1";
    // Once the entrance has played, drop its finished (but still "filling")
    // animations so they stop costing style work on every frame.
    const settle = window.setTimeout(() => {
      root.dataset.settled = "1";
    }, 2800);
    return () => window.clearTimeout(settle);
  }, [loading]);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>

        {/* App Content (Always Mounted) */}
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: loading ? 0 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </motion.div>

        {/* Loader Overlay */}
        {loading && (
          <RevealLoader
            text="WELCOME TO MY PORTFOLIO"
            textSize="clamp(1rem, 4.5vw, 6rem)"
            bgColors={["#1E1B16", "#15130F"]}
            staggerOrder="center-out"
            textFadeDelay={0.5}
            onComplete={() => setLoading(false)}
          />
        )}

      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
