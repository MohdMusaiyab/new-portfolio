"use client";

/**
 * Editorial Ink Origami Plane ↔ Climbing Monkey Mascot (Tablet & Desktop Only)
 *
 * Starts as a crisp monochrome-ink & emerald origami paper plane that glides
 * along the right margin rail and banks with scroll velocity. Clicking the
 * plane transforms it into an editorial-ink monkey clinging to the vertical
 * rail that actively climbs up and down (alternating arms, legs, and tail
 * sway) as you scroll. Click again to fold back into the origami plane.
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

type MascotMode = "plane" | "monkey";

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
 * Editorial ink monkey clinging to the vertical rail (x = 24 in 48×56 viewBox).
 * Alternates arm/leg reach based on `climbStep` (0 | 1) while scrolling.
 */
function ClimbingMonkeySvg({
  climbStep,
  isClimbing,
}: {
  climbStep: 0 | 1;
  isClimbing: boolean;
}) {
  const leftArmUp = climbStep === 0;
  const rightArmUp = climbStep === 1;

  return (
    <svg
      width="48"
      height="56"
      viewBox="0 0 48 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_10px_rgba(9,9,11,0.1)]"
      aria-hidden="true"
    >
      {/* Curled expressive tail */}
      <motion.path
        d="M19 37C11 38 7 32 9.5 27C11 24 14 25 13.5 27.5"
        stroke="#09090b"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        animate={{
          rotate: isClimbing ? [0, -10, 8, 0] : [0, 5, 0],
        }}
        transition={{
          duration: isClimbing ? 0.35 : 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ originX: "19px", originY: "37px" }}
      />

      {/* Back / Right Arm reaching up or holding rail at x=24 */}
      <path
        d={
          rightArmUp
            ? "M28 24C31 18 28 11 24 9"
            : "M28 25C31 23 29 19 24 18"
        }
        stroke="#09090b"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Right hand grip */}
      <circle
        cx="24"
        cy={rightArmUp ? 9 : 18}
        r="2"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.6"
      />

      {/* Left & Right Legs alternating climb */}
      <path
        d={
          leftArmUp
            ? "M20 38C18 42 20 45 24 46"
            : "M20 38C17 44 19 49 24 50"
        }
        stroke="#09090b"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d={
          rightArmUp
            ? "M26 38C28 42 27 45 24 46"
            : "M26 38C29 44 27 49 24 50"
        }
        stroke="#09090b"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Torso */}
      <ellipse
        cx="23"
        cy="31"
        rx="6.2"
        ry="8.2"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.8"
      />
      {/* Belly patch */}
      <ellipse cx="23.3" cy="31.5" rx="3.5" ry="5.2" fill="#f4f4f5" />

      {/* Emerald editorial scarf / collar */}
      <path
        d="M18 24.5C21 26.2 25 26.2 28 24.5"
        stroke="#10b981"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 24.8L31.5 27.2"
        stroke="#10b981"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Ears */}
      <circle
        cx="15"
        cy="17.5"
        r="3.2"
        fill="#f4f4f5"
        stroke="#09090b"
        strokeWidth="1.6"
      />
      <circle
        cx="31"
        cy="17.5"
        r="3.2"
        fill="#f4f4f5"
        stroke="#09090b"
        strokeWidth="1.6"
      />

      {/* Head */}
      <circle
        cx="23"
        cy="17.5"
        r="7.4"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.8"
      />
      {/* Face mask / muzzle */}
      <ellipse cx="23" cy="19.5" rx="5.2" ry="3.8" fill="#f4f4f5" />

      {/* Eyes */}
      <circle cx="20.6" cy="16.5" r="1.2" fill="#09090b" />
      <circle cx="25.4" cy="16.5" r="1.2" fill="#09090b" />

      {/* Nose & cheerful smile */}
      <circle cx="23" cy="18.6" r="0.8" fill="#09090b" />
      <path
        d="M21.2 20.6C22.2 21.6 23.8 21.6 24.8 20.6"
        stroke="#09090b"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Front / Left Arm reaching up or holding rail at x=24 */}
      <path
        d={
          leftArmUp
            ? "M18 24C14 18 18 11 24 9"
            : "M18 25C15 23 17 19 24 18"
        }
        stroke="#09090b"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Left hand grip */}
      <circle
        cx="24"
        cy={leftArmUp ? 9 : 18}
        r="2"
        fill="#ffffff"
        stroke="#09090b"
        strokeWidth="1.6"
      />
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
    setMode((prev) => (prev === "plane" ? "monkey" : "plane"));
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

  // Track scroll progress, plane banking, and monkey climbing stride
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

        // Monkey climbing stride: alternate limbs every ~26px scrolled
        climbDistanceRef.current += Math.abs(delta);
        if (climbDistanceRef.current >= 26) {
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
      {/* Editorial vertical rail / climbing rope */}
      <div className="absolute right-[23px] top-[16%] bottom-[18%] w-px bg-gradient-to-b from-transparent via-zinc-300/90 to-transparent" />

      {/* Gliding / Climbing Mascot */}
      <motion.div
        style={{ top: railTop }}
        className="absolute right-0 -translate-y-1/2 pointer-events-auto"
      >
        <motion.button
          type="button"
          onClick={handleToggleMode}
          aria-label={
            mode === "plane"
              ? "Transform origami plane into climbing monkey"
              : "Transform climbing monkey back into origami plane"
          }
          title={
            mode === "plane"
              ? "Click to transform into a climbing monkey"
              : "Click to fold back into an origami plane"
          }
          style={
            reduce || mode === "monkey" ? undefined : { rotate: bankAngle }
          }
          animate={
            reduce
              ? undefined
              : mode === "plane"
                ? { y: isLooping ? [0, -14, 0] : [0, -4, 0] }
                : {
                    y: isLooping ? [0, -10, 0] : isClimbing ? [0, -2, 0] : 0,
                    rotate: isClimbing ? (climbStep === 0 ? -3 : 3) : 0,
                  }
          }
          transition={
            isLooping
              ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
              : mode === "plane"
                ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.22, ease: "easeOut" }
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

          {/* Morphing transition between Origami Plane and Climbing Monkey */}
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
                animate={{ opacity: 1, scale: 1, rotate: loopCount > 0 ? -360 : 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.7, rotate: 20 }}
                transition={{ duration: loopCount > 0 ? 0.65 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <OrigamiPlaneSvg />
              </motion.div>
            ) : (
              <motion.div
                key="monkey"
                initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.7, rotate: 15 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ClimbingMonkeySvg
                  climbStep={climbStep}
                  isClimbing={isClimbing && !reduce}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </div>
  );
}
