import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';

export default function ScrollIndicator() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextVisible = latest > 400;
    if (nextVisible !== isVisible) {
      setIsVisible(nextVisible);
    }
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPercent = Math.round(latest * 100);
    if (nextPercent !== scrollPercent) {
      setScrollPercent(nextPercent);
    }
  });

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-4 select-none"
        >
          {/* Vertical Track indicator */}
          <div className="relative w-[2px] h-36 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-primary origin-top will-change-transform"
              style={{
                scaleY: scrollYProgress,
              }}
            />
          </div>

          {/* Minimal Percentage Label */}
          <span className="font-mono text-[9px] text-zinc-500 tracking-wider">
            {scrollPercent}%
          </span>

          {/* Quick return anchor button */}
          <button
            onClick={handleScrollToTop}
            className="w-5 h-5 flex items-center justify-center border border-white/15 bg-background hover:border-primary active:scale-95 transition-colors outline-none rounded-none cursor-pointer"
            aria-label="Scroll to top"
            title="Scroll to Top"
          >
            <span className="font-mono text-[8px] text-zinc-400 hover:text-primary">↑</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
