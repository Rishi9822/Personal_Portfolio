"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const pad = (n) => String(n).padStart(2, "0");

export function TestimonialsCard({
  items,
  className,
  width = 400,
  showNavigation = true,
  showCounter = true,
  autoPlay = false,
  autoPlayInterval = 6200,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeItem = items[activeIndex];

  React.useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, items.length]);

  const handleNext = () => {
    if (activeIndex < items.length - 1) {
      setDirection(1);
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setDirection(-1);
      setActiveIndex(activeIndex - 1);
    }
  };

  const rotations = useMemo(() => [4, -2, -9, 7], []);

  if (!items || items.length === 0) return null;

  return (
    <div className={cn("flex items-center justify-center py-6 sm:py-8", className)}>
      <div
        className="relative grid w-full grid-cols-1 gap-y-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:grid-rows-[auto_auto_auto] md:gap-x-16 md:gap-y-2"
        style={{ perspective: "1400px", maxWidth: `${width}px` }}
      >
        {showCounter && (
          <div className="cl-counter order-3 md:order-none md:col-start-2 md:row-start-1">
            <span>{pad(activeIndex + 1)}</span> / {pad(items.length)}
          </div>
        )}

        <div className="order-1 md:order-none md:col-start-1 md:row-start-1 md:row-span-3 relative w-full aspect-[16/10] min-h-[220px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[360px]">
          <AnimatePresence custom={direction}>
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const offset = index - activeIndex;
              return (
                <motion.div
                  key={item.id}
                  className="pj-frame absolute inset-0 h-full w-full"
                  initial={{
                    x: offset * 15,
                    y: Math.abs(offset) * 6,
                    z: -150 * Math.abs(offset),
                    scale: 0.85 - Math.abs(offset) * 0.04,
                    rotateZ: rotations[index % 4],
                    opacity: isActive ? 1 : 0.5,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  animate={
                    isActive
                      ? {
                          x: [offset * 15, direction === 1 ? -200 : 200, 0],
                          y: [Math.abs(offset) * 6, 0, 0],
                          z: [-200, 150, 250],
                          scale: [0.85, 1.05, 1],
                          rotateZ: [rotations[index % 4], -5, 0],
                          opacity: 1,
                          zIndex: 100,
                        }
                      : {
                          x: offset * 15,
                          y: Math.abs(offset) * 6,
                          z: -150 * Math.abs(offset),
                          rotateZ: rotations[index % 4],
                          scale: 0.85 - Math.abs(offset) * 0.04,
                          opacity: 0.55,
                          zIndex: 10 - Math.abs(offset),
                        }
                  }
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="pj-bar" aria-hidden="true">
                    <span className="pj-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="pj-url">{hostOf(item.liveUrl)}</span>
                    <span className="pj-count">{pad(index + 1)}</span>
                  </div>
                  <div className="pj-shot">
                    <img src={item.image} alt={`${item.title} website built by Rishi Patel (screenshot)`} loading="lazy" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="order-2 md:order-none md:col-start-2 md:row-start-2 flex flex-col justify-center min-h-[120px] md:pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.35 }}
            >
              <p className="cl-kicker">Client work — {hostOf(activeItem.liveUrl)}</p>
              <h3 className="cl-title">{activeItem.title}</h3>
              <p className="cl-desc">{activeItem.description}</p>
              {activeItem.liveUrl ? (
                <a
                  href={activeItem.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-link cl-link"
                >
                  Visit live site
                  <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {showNavigation && items.length > 1 && (
          <div className="cl-nav order-4 md:order-none md:col-start-2 md:row-start-3">
            <div className="cl-btns">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={handlePrev}
                aria-label="Previous project"
                className="cl-btn"
              >
                <ArrowLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                disabled={activeIndex === items.length - 1}
                onClick={handleNext}
                aria-label="Next project"
                className="cl-btn"
              >
                <ArrowRight size={18} strokeWidth={1.6} />
              </button>
            </div>
            <div className="cl-ticks" aria-hidden="true">
              {items.map((item, index) => (
                <i key={item.id} data-active={index === activeIndex || undefined} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TestimonialsCard;

