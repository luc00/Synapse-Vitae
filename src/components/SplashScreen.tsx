import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

const SPLASH_DURATION_MS = 2500;
const LOGO_SRC = '/assets/aistudio/logo_Medicine_Opintado_c3dbd164.png';

const SPARKLE_PATH =
  'M0,-14 C1.2,-3.8 3.8,-1.2 14,0 C3.8,1.2 1.2,3.8 0,14 C-1.2,3.8 -3.8,1.2 -14,0 C-3.8,-1.2 -1.2,-3.8 0,-14 Z';

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.dataset.splash = 'loading';

    const duration = prefersReducedMotion ? 700 : SPLASH_DURATION_MS;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out-cubic progress curve so the line glides effortlessly
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    rafId = requestAnimationFrame(tick);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, onComplete, prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.body.dataset.splash = 'ready';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Caricamento Medicine Vitae"
          data-testid="splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.035,
            transition: { duration: prefersReducedMotion ? 0.2 : 0.72, ease: [0.22, 1, 0.36, 1] }
          }}
          onClick={onComplete}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden mv-splash-surface select-none cursor-pointer"
        >
          {/* Ambient drifting sky & meadow light washes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="mv-aurora mv-aurora-sky" />
            <div className="mv-aurora mv-aurora-meadow" />
            <div className="mv-aurora mv-aurora-horizon" />
          </div>

          {/* Subtle breathing radial halo behind the emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { scale: 1, opacity: 0.65 }
                : { scale: [0.92, 1.08, 0.96], opacity: [0.45, 0.78, 0.52] }
            }
            transition={{ duration: 2.6, ease: 'easeInOut', repeat: prefersReducedMotion ? 0 : Infinity }}
            className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(14,165,233,0.28) 0%, rgba(34,197,94,0.12) 45%, rgba(255,255,255,0) 72%)'
            }}
          />

          {/* Core Emblem & Interlocking Orbital Rings */}
          <div className="relative flex flex-col items-center z-10 px-6">
            <div className="relative w-[300px] h-[260px] sm:w-[380px] sm:h-[310px] flex items-center justify-center">
              {/* Outer animated SVG orbital rings + 4-point logo sparkles */}
              <svg
                viewBox="0 0 380 310"
                className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="mvOrbitGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.85" />
                    <stop offset="52%" stopColor="#0ea5e9" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="mvSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Faint luminous outer orbit ribbon */}
                <motion.ellipse
                  cx="190"
                  cy="155"
                  rx="168"
                  ry="68"
                  transform="rotate(-21 190 155)"
                  fill="none"
                  stroke="url(#mvOrbitGlow)"
                  strokeWidth="1.5"
                  strokeOpacity="0.55"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.75 }}
                  transition={{ duration: prefersReducedMotion ? 0.2 : 1.35, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Primary sweeping ink orbital ring (echoing the logo's bold black ellipse) */}
                <motion.ellipse
                  cx="190"
                  cy="155"
                  rx="154"
                  ry="60"
                  transform="rotate(-21 190 155)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="text-[#0a0f18] dark:text-sky-100"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.92 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.2 : 1.2,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                />

                {/* Secondary inner sweeping orbital ring */}
                <motion.ellipse
                  cx="190"
                  cy="155"
                  rx="124"
                  ry="46"
                  transform="rotate(-21 190 155)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className="text-[#0a0f18]/85 dark:text-sky-200/85"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.2 : 1.15,
                    delay: 0.22,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                />

                {/* Luminous sky-meadow comet sweeping along outer ellipse */}
                {!prefersReducedMotion && (
                  <g transform="rotate(-21 190 155)" filter="url(#mvSoftGlow)">
                    <circle r="4" fill="#38bdf8">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M -168,0 A 168,68 0 1,0 168,0 A 168,68 0 1,0 -168,0"
                        calcMode="linear"
                        begin="0s"
                        keyPoints="0;1"
                        keyTimes="0;1"
                      />
                    </circle>
                    <circle r="2.8" fill="#4ade80">
                      <animateMotion
                        dur="4.2s"
                        repeatCount="indefinite"
                        path="M 124,0 A 124,46 0 1,1 -124,0 A 124,46 0 1,1 124,0"
                      />
                    </circle>
                  </g>
                )}

                {/* Four signature 4-point celestial sparkles echoing the Medicine Vitae emblem */}
                {[
                  { x: 256, y: 74, s: 1.08, delay: 0.38 },
                  { x: 96, y: 92, s: 0.62, delay: 0.56 },
                  { x: 294, y: 204, s: 0.72, delay: 0.68 },
                  { x: 118, y: 226, s: 0.92, delay: 0.48 }
                ].map((star, idx) => (
                  <motion.g
                    key={idx}
                    transform={`translate(${star.x} ${star.y})`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={
                      prefersReducedMotion
                        ? { scale: star.s, opacity: 1 }
                        : {
                            scale: [star.s * 0.78, star.s * 1.12, star.s * 0.92],
                            opacity: [0.55, 1, 0.75]
                          }
                    }
                    transition={{
                      delay: star.delay,
                      duration: 2.2,
                      repeat: prefersReducedMotion ? 0 : Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut'
                    }}
                  >
                    <path
                      d={SPARKLE_PATH}
                      className="fill-[#0a0f18] dark:fill-sky-100"
                    />
                  </motion.g>
                ))}
              </svg>

              {/* Central Official Logo Medallion */}
              <motion.div
                initial={{ scale: 0.82, opacity: 0, filter: 'blur(10px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: prefersReducedMotion ? 0.25 : 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-white shadow-[0_18px_50px_-14px_rgba(2,132,199,0.42)] ring-1 ring-white/90 dark:ring-sky-300/40"
              >
                <img
                  src={LOGO_SRC}
                  alt="Emblema Medicine Vitae"
                  className="w-full h-full object-cover scale-[1.46] object-[center_44%]"
                  referrerPolicy="no-referrer"
                />
                {/* Soft inner horizon sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-sky-500/20"
                />
              </motion.div>
            </div>

            {/* Serif Brand Wordmark rising gracefully below the globe */}
            <motion.h1
              initial={{ opacity: 0, y: 12, letterSpacing: '0.34em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-brand text-3xl sm:text-5xl font-bold uppercase text-[#0a0f18] dark:text-white mt-2 text-center pl-[0.24em]"
            >
              Medicine Vitae
            </motion.h1>

            {/* Hairline luminous horizon progress track */}
            <div className="mt-7 w-44 sm:w-52 h-[2px] rounded-full bg-sky-900/10 dark:bg-sky-200/15 overflow-hidden">
              <div
                className="h-full w-full mv-horizon-rule origin-left transition-transform duration-75"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            {/* Subtle accessible skip trigger */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-6 px-3 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-slate-600/80 dark:text-sky-200/75 hover:text-[#0a0f18] dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md"
            >
              Entra
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
