"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function EntrySection() {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Auto-complete entry animation after delay
    const timer = setTimeout(() => {
      setIsComplete(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.section
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-light"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          data-section="entry"
        >
          <div className="relative">
            {/* Trajectory line preview */}
            <motion.div
              className="absolute -left-12 top-1/2 -translate-y-1/2 w-px bg-accent"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 80, opacity: 0.4 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            />

            {/* Name appears subtly */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <motion.p
                className="text-label text-primary/40 mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Portfolio
              </motion.p>
              <motion.h1
                className="font-serif text-3xl md:text-4xl text-primary tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                {/* TODO: Replace with Harits Setiono */}
                Harits Setiono
              </motion.h1>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="absolute -bottom-20 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 0.5, delay: 2 }}
            >
              <motion.div
                className="w-px h-8 bg-primary/30 mx-auto mb-2"
                animate={{ scaleY: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
