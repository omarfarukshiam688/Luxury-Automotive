"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type CircularTestimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

type Props = {
  testimonials: CircularTestimonial[];
  autoplayInterval?: number;
};

export function CircularTestimonials({ testimonials, autoplayInterval = 4000 }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const interactedRef = useRef(false);
  const activeRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!testimonials.length || paused || hovered || reduceMotion) return;
    const timer = window.setInterval(() => {
      const next = (activeRef.current + 1) % testimonials.length;
      setPreviousIndex(activeRef.current);
      activeRef.current = next;
      setActiveIndex(next);
    }, autoplayInterval);
    return () => window.clearInterval(timer);
  }, [testimonials.length, paused, hovered, reduceMotion, autoplayInterval]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
        resumeTimeoutRef.current = null;
      }
    };
  }, []);

  const resumeAutoplay = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(() => {
      setPaused(false);
      interactedRef.current = false;
    }, autoplayInterval);
  };

  if (!testimonials.length) return null;

  const goTo = (index: number) => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    interactedRef.current = true;
    setPaused(true);
    const next = (index + testimonials.length) % testimonials.length;
    if (next !== activeRef.current) setPreviousIndex(activeRef.current);
    activeRef.current = next;
    setActiveIndex(next);
    resumeAutoplay();
  };

  const active = testimonials[activeIndex];

  return (
    <div
      className="circular-testimonials"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        if (!interactedRef.current) setPaused(false);
      }}
      onFocusCapture={() => setPaused(true)}
    >
      <div
        className="testimonial-editorial"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Illustrative automotive perspective carousel"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(activeIndex + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(activeIndex - 1);
          }
        }}
      >
        <div className="testimonial-portrait">
          {testimonials.map((testimonial, index) => {
            const isActive = index === activeIndex;
            const isPrevious = index === previousIndex && previousIndex !== activeIndex;
            return (
              <motion.div
                className="testimonial-portrait-image"
                key={testimonial.image}
                animate={
                  isActive
                    ? reduceMotion ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, scale: 1, x: 0 }
                    : isPrevious
                      ? reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.965, x: "-4%" }
                      : { opacity: 0, scale: 1.04, x: "5%" }
                }
                initial={isActive && !reduceMotion ? { opacity: 0, scale: 1.045, x: "5%" } : false}
                transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: isActive ? 3 : isPrevious ? 2 : 1 }}
                aria-hidden={!isActive}
              >
                <Image src={testimonial.image} alt="" fill sizes="(max-width: 900px) 86vw, 38vw" priority={false} />
              </motion.div>
            );
          })}
          <div className="testimonial-index" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </div>
        </div>

        <div className="testimonial-content">
          <p className="testimonial-label">Illustrative perspectives</p>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active.quote}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              “{active.quote}”
            </motion.blockquote>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              className="testimonial-attribution"
              key={active.name}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <strong>{active.name}</strong>
              <span>{active.role}</span>
            </motion.div>
          </AnimatePresence>

          <div className="testimonial-controls">
            <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous illustrative perspective">
              <span aria-hidden="true">←</span>
            </button>
            <div className="testimonial-dots" aria-label="Choose illustrative perspective">
              {testimonials.map((testimonial, index) => (
                <button
                  type="button"
                  key={`${testimonial.name}-${index}`}
                  className={index === activeIndex ? "active" : ""}
                  onClick={() => goTo(index)}
                  aria-label={`Show perspective ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next illustrative perspective">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
      <p className="testimonial-disclaimer">Conceptual demonstration only. Profiles and perspectives are illustrative, not verified customer endorsements.</p>
    </div>
  );
}
