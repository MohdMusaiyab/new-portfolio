"use client";

/**
 * Editorial Ink Origami Plane ↔ Climbing Spider Mascot (Tablet & Desktop Only)
 *
 * Starts as a crisp monochrome-ink & emerald origami paper plane that glides
 * along the right margin rail and banks with scroll velocity. Clicking the
 * plane transforms it into an editorial-ink spider suspended on the vertical
 * silk rail that wiggles its legs and climbs/rappels as you scroll. Click
 * again to fold back into the origami plane.
 */

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useToast } from "@/store/useToast";

type MascotMode = "plane" | "spider";

function subscribeTabletOrDesktop(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getIsTabletOrDesktop() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(min-width: 768px)").matches;
}

/** Crisp editorial ink origami paper plane with folded crease & emerald wingtip. */
function OrigamiPlaneSvg() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_10px_rgba(9,9,11,0.08)]"
      aria-hidden="true"
    >
      <path
        d="M42 10L6 22.5L18.5 27.5L42 10Z"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 10L24.5 38L18.5 27.5L42 10Z"
        fill="#f4f4f5"
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 27.5L21 36.5L25.8 31.2L18.5 27.5Z"
        fill="#e4e4e7"
        stroke="#09090b"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 15.5L42 10L37.8 18.2"
        stroke="#10b981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Minimalist editorial-ink spider suspended upside-down on the vertical rail (x = 24).
 * Alternates its 8 articulated legs based on `climbStep` (0 | 1) while scrolling.
 */
function ClimbingSpiderSvg({ climbStep }: { climbStep: 0 | 1 }) {
  const stepA = climbStep === 0;

  return (
    <svg
      width="48"
      height="54"
      viewBox="0 0 48 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_10px_rgba(9,9,11,0.1)]"
      aria-hidden="true"
    >
      {/* Silk thread anchor into top of abdomen */}
      <line
        x1="24"
        y1="0"
        x2="24"
        y2="11"
        stroke="#09090b"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
      />

      {/* Left 4 articulated legs */}
      <path
        d={stepA ? "M18 22L10 15L6 20" : "M18 22L11 18L7 24"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M17 26L8 24L5 30" : "M17 26L9 21L6 26"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M17 30L9 32L7 39" : "M17 30L8 29L6 35"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M19 34L12 40L11 46" : "M19 34L11 37L9 43"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right 4 articulated legs (mirrored & alternating) */}
      <path
        d={stepA ? "M30 22L37 18L41 24" : "M30 22L38 15L42 20"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M31 26L39 21L42 26" : "M31 26L40 24L43 30"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M31 30L40 29L42 35" : "M31 30L39 32L41 39"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={stepA ? "M29 34L37 37L39 43" : "M29 34L36 40L37 46"}
        stroke="#09090b"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Abdomen (upper body) */}
      <ellipse
        cx="24"
        cy="20"
        rx="8.5"
        ry="9.5"
        fill="#09090b"
        stroke="#09090b"
        strokeWidth="1.5"
      />
      {/* Subtle emerald editorial accent mark on abdomen */}
      <path
        d="M21.5 17.5L26.5 17.5L24 21L26.5 24.5L21.5 24.5L24 21Z"
        fill="#10b981"
      />

      {/* Head / Cephalothorax */}
      <circle
        cx="24"
        cy="33"
        r="5.8"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.75"
      />

      {/* Friendly expressive eyes */}
      <circle cx="21.7" cy="33.2" r="1.45" fill="#09090b" />
      <circle cx="26.3" cy="33.2" r="1.45" fill="#09090b" />
      {/* Tiny eye catchlights */}
      <circle cx="22.1" cy="32.7" r="0.45" fill="#ffffff" />
      <circle cx="26.7" cy="32.7" r="0.45" fill="#ffffff" />

      {/* Cute tiny side eyes */}
      <circle cx="19.5" cy="31.5" r="0.7" fill="#09090b" />
      <circle cx="28.5" cy="31.5" r="0.7" fill="#09090b" />
    </svg>
  );
}

export default function PlankieMascot() {
  const isTabletOrDesktop = useSyncExternalStore(
    subscribeTabletOrDesktop,
    getIsTabletOrDesktop,
    () => false
  );
  const reduce = useReducedMotion();

  const [mode, setMode] = useState<MascotMode>("plane");
  const [showTrail, setShowTrail] = useState(false);
  const [loopCount, setLoopCount] = useState(0);
  const [isLooping, setIsLooping] = useState(false);
  const [climbStep, setClimbStep] = useState<0 | 1>(0);
  const [isClimbing, setIsClimbing] = useState(false);

  const lastScrollYRef = useRef(0);
  const climbDistanceRef = useRef(0);
  const trailTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const climbTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastToastIdRef = useRef<string | null>(null);

  // Smooth spring-driven vertical rail position (% of viewport height: 18%..78%)
  const railTopPercent = useSpring(20, { stiffness: 115, damping: 22, mass: 0.6 });
  const railTop = useTransform(railTopPercent, (v) => `${v}%`);
  // Smooth spring-driven pitch/bank angle for plane mode
  const bankAngle = useSpring(-6, { stiffness: 160, damping: 18, mass: 0.5 });

  const latestToastId = useToast((s) => s.toasts[s.toasts.length - 1]?.id ?? null);

  const triggerCelebration = useCallback(() => {
    if (loopTimeoutRef.current) clearTimeout(loopTimeoutRef.current);

    setIsLooping(true);
    setLoopCount((c) => c + 1);
    setShowTrail(true);

    loopTimeoutRef.current = setTimeout(() => {
      setIsLooping(false);
    }, 750);

    if (trailTimeoutRef.current) clearTimeout(trailTimeoutRef.current);
    trailTimeoutRef.current = setTimeout(() => {
      setShowTrail(false);
    }, 900);
  }, []);

  const handleToggleMode = useCallback(() => {
    setMode((prev) => (prev === "plane" ? "spider" : "plane"));
    if (loopTimeoutRef.current) clearTimeout(loopTimeoutRef.current);
    setIsLooping(true);
    loopTimeoutRef.current = setTimeout(() => {
      setIsLooping(false);
    }, 550);
  }, []);

  // Celebrate whenever a portfolio toast fires (email copy, contact submit, etc.)
  useEffect(() => {
    if (!isTabletOrDesktop || !latestToastId) return;
    if (latestToastId === lastToastIdRef.current) return;
    lastToastIdRef.current = latestToastId;
    const timer = setTimeout(() => {
      triggerCelebration();
    }, 80);
    return () => clearTimeout(timer);
  }, [latestToastId, isTabletOrDesktop, triggerCelebration]);

  // Track scroll progress, plane banking, and spider leg stride
  useEffect(() => {
    if (!isTabletOrDesktop) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      // Map scroll progress 0..1 -> 18%..78% viewport height
      railTopPercent.set(18 + progress * 60);

      const delta = scrollY - lastScrollYRef.current;
      lastScrollYRef.current = scrollY;

      if (!reduce && Math.abs(delta) > 2) {
        // Plane banking + contrail
        const clampedTilt = Math.max(-24, Math.min(24, delta * 0.45));
        bankAngle.set(clampedTilt);
        setShowTrail(true);

        if (trailTimeoutRef.current) clearTimeout(trailTimeoutRef.current);
        trailTimeoutRef.current = setTimeout(() => {
          bankAngle.set(-6);
          setShowTrail(false);
        }, 260);

        // Spider leg stride: alternate legs every ~24px scrolled
        climbDistanceRef.current += Math.abs(delta);
        if (climbDistanceRef.current >= 24) {
          climbDistanceRef.current = 0;
          setClimbStep((s) => (s === 0 ? 1 : 0));
        }
        setIsClimbing(true);

        if (climbTimeoutRef.current) clearTimeout(climbTimeoutRef.current);
        climbTimeoutRef.current = setTimeout(() => {
          setIsClimbing(false);
        }, 240);
      }
    };

    lastScrollYRef.current = window.scrollY;
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (trailTimeoutRef.current) clearTimeout(trailTimeoutRef.current);
      if (climbTimeoutRef.current) clearTimeout(climbTimeoutRef.current);
      if (loopTimeoutRef.current) clearTimeout(loopTimeoutRef.current);
    };
  }, [isTabletOrDesktop, reduce, railTopPercent, bankAngle]);

  if (!isTabletOrDesktop) return null;

  return (
    <div
      className="hidden md:block fixed right-5 lg:right-8 top-0 bottom-0 z-40 pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Editorial vertical rail / spider silk line */}
      <div className="absolute right-[23px] top-[16%] bottom-[18%] w-px bg-gradient-to-b from-transparent via-zinc-300/90 to-transparent" />

      {/* Gliding Plane / Rappelling Spider */}
      <motion.div
        style={{ top: railTop }}
        className="absolute right-0 -translate-y-1/2 pointer-events-auto"
      >
        <motion.button
          type="button"
          onClick={handleToggleMode}
          aria-label={
            mode === "plane"
              ? "Transform origami plane into climbing spider"
              : "Transform climbing spider back into origami plane"
          }
          title={
            mode === "plane"
              ? "Click to transform into a climbing spider"
              : "Click to fold back into an origami plane"
          }
          style={
            reduce || mode === "spider" ? undefined : { rotate: bankAngle }
          }
          animate={
            reduce
              ? undefined
              : mode === "plane"
                ? { y: isLooping ? [0, -14, 0] : [0, -4, 0] }
                : {
                    y: isLooping ? [0, -10, 0] : isClimbing ? [0, -1.5, 0] : 0,
                    rotate: isClimbing
                      ? climbStep === 0
                        ? -3
                        : 3
                      : [-2, 2, -2],
                  }
          }
          transition={
            isLooping
              ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
              : mode === "plane"
                ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                : isClimbing
                  ? { duration: 0.18, ease: "easeOut" }
                  : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          className="relative p-1 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
        >
          {/* Dashed emerald contrail behind plane when banking or looping */}
          <AnimatePresence>
            {mode === "plane" && showTrail && !reduce && (
              <motion.svg
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.85, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2 }}
                width="36"
                height="26"
                viewBox="0 0 36 26"
                fill="none"
                className="absolute -left-6 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <path
                  d="M32 10C22 14 14 18 3 21"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="3 4"
                />
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Morphing transition between Origami Plane and Climbing Spider */}
          <AnimatePresence mode="wait" initial={false}>
            {mode === "plane" ? (
              <motion.div
                key={`plane-${loopCount}`}
                initial={
                  reduce
                    ? false
                    : loopCount > 0
                      ? { rotate: 0, scale: 0.95 }
                      : { opacity: 0, scale: 0.75, rotate: -18 }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: loopCount > 0 ? -360 : 0,
                }}
                exit={
                  reduce ? undefined : { opacity: 0, scale: 0.7, rotate: 20 }
                }
                transition={{
                  duration: loopCount > 0 ? 0.65 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <OrigamiPlaneSvg />
              </motion.div>
            ) : (
              <motion.div
                key="spider"
                initial={
                  reduce ? false : { opacity: 0, scale: 0.7, y: -10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.7, y: 8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ClimbingSpiderSvg climbStep={climbStep} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </div>
  );
}
