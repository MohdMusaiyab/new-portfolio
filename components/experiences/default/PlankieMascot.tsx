"use client";

/**
 * Editorial Ink Gopher Mascot (Default Theme — Tablet & Laptop Only)
 *
 * A hand-crafted monochrome-zinc & Go-cyan engineering companion matching
 * the Hero Scribble aesthetic. Reacts to the section currently in view,
 * strolls smoothly to open clicks, types on its miniature laptop, and
 * cycles expressive developer reactions.
 */

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

const INK = "#09090b";
const GO_CYAN = "#00ADD8";

type MascotMood = "coding" | "walking" | "celebrating";
type DevEmotion = "angry" | "confused" | "panic" | "smug" | "shocked" | "focused";
type SectionId =
  | "about"
  | "projects"
  | "github-activity"
  | "experience"
  | "skills"
  | "education"
  | "contact";

interface DevThought {
  text: string;
  emotion: DevEmotion;
}

const SECTION_THOUGHTS: Record<SectionId, DevThought[]> = {
  about: [
    { text: "building around real friction", emotion: "focused" },
    { text: "Go + TS + Next.js ready", emotion: "smug" },
  ],
  projects: [
    { text: "Redis Pub/Sub + DLQs humming", emotion: "focused" },
    { text: "16k+ sockets < 50ms latency", emotion: "shocked" },
    { text: "compiled on first try?!", emotion: "shocked" },
  ],
  "github-activity": [
    { text: "checking commit streak...", emotion: "focused" },
    { text: "green squares looking good", emotion: "smug" },
  ],
  experience: [
    { text: "120+ prod issues squashed", emotion: "smug" },
    { text: "40% faster React renders", emotion: "shocked" },
    { text: "git blame: it was me...", emotion: "confused" },
  ],
  skills: [
    { text: "Go, Redis, Docker, Gemini...", emotion: "focused" },
    { text: "goroutine leak hunting...", emotion: "panic" },
  ],
  education: [
    { text: "B.Tech CSE foundations", emotion: "focused" },
    { text: "always learning systems", emotion: "smug" },
  ],
  contact: [
    { text: "drop a note — say hi!", emotion: "smug" },
    { text: "open to backend & full-stack", emotion: "focused" },
  ],
};

const PLAYFUL_THOUGHTS: DevThought[] = [
  { text: "nil pointer dereference!", emotion: "panic" },
  { text: "who pushed to main?!", emotion: "angry" },
  { text: "works on my machine.", emotion: "smug" },
  { text: "why DID that fix work?", emotion: "confused" },
  { text: "Ctrl+Z Ctrl+Z Ctrl+Z!", emotion: "panic" },
  { text: "LGTM, ship it.", emotion: "smug" },
];

const SECTION_IDS: SectionId[] = [
  "about",
  "projects",
  "github-activity",
  "experience",
  "skills",
  "education",
  "contact",
];

const CURIOSITY_MARKS = ["?", "!", "go", "01", "{}"];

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

/** Expressive Gopher eyes, brows, snout, and buck-tooth reactions. */
function GopherFace({
  emotion,
  mood,
  isAsleep,
  isBlinking,
}: {
  emotion: DevEmotion;
  mood: MascotMood;
  isAsleep: boolean;
  isBlinking: boolean;
}) {
  const isCoding = mood === "coding" && !isAsleep;

  return (
    <g>
      {/* ── EYEBROWS ── */}
      {isCoding && (
        <g>
          {emotion === "angry" ? (
            <>
              <path d="M17 17.5 L23.5 20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
              <path d="M39 17.5 L32.5 20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            </>
          ) : emotion === "confused" ? (
            <>
              <path d="M17.5 17 Q20.5 14.5 23.5 16.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
              <path d="M32 19.5 L38.5 20" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            </>
          ) : emotion === "panic" ? (
            <>
              <path d="M17 16.5 Q20.5 13.5 24 16" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
              <path d="M32 16 Q35.5 13.5 39 16.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            </>
          ) : emotion === "smug" ? (
            <>
              <path d="M18 18.5 L23.5 17.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
              <path d="M32.5 18 Q35.5 16 38.5 18" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            </>
          ) : null}
        </g>
      )}

      {/* ── EYES ── */}
      {isAsleep ? (
        <>
          <path d="M17.5 24.5 Q20.5 27 23.5 24.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M32.5 24.5 Q35.5 27 38.5 24.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
        </>
      ) : mood === "celebrating" ? (
        <>
          <path d="M17.5 24 Q20.5 20.5 23.5 24" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <path d="M32.5 24 Q35.5 20.5 38.5 24" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
        </>
      ) : isBlinking ? (
        <>
          <line x1="17.5" y1="24" x2="23.5" y2="24" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="32.5" y1="24" x2="38.5" y2="24" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : emotion === "angry" && mood === "coding" ? (
        <>
          <path d="M18 22 L23 24 L18 26" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M38 22 L33 24 L38 26" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </>
      ) : emotion === "confused" && mood === "coding" ? (
        <>
          <circle cx="20.5" cy="24" r="3.2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <circle cx="21" cy="24" r="1.4" fill={INK} />
          <circle cx="35.5" cy="24" r="4.2" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <circle cx="36" cy="23.5" r="1.8" fill={INK} />
        </>
      ) : emotion === "panic" && mood === "coding" ? (
        <>
          <circle cx="20.5" cy="24" r="4.3" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <circle cx="20.5" cy="24" r="1.3" fill={INK} />
          <circle cx="35.5" cy="24" r="4.3" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <circle cx="35.5" cy="24" r="1.3" fill={INK} />
        </>
      ) : emotion === "smug" && mood === "coding" ? (
        <>
          <path d="M17.5 24.5 Q20.5 22 23.5 24.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M32.5 23.8 Q35.5 21.3 38.5 23.8" stroke={INK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="20.5" cy="24" r="3.9" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <circle cx="21.4" cy="23.8" r="1.8" fill={INK} />
          <circle cx="22.1" cy="23" r="0.65" fill="#ffffff" />
          <circle cx="35.5" cy="24" r="3.9" fill="#ffffff" stroke={INK} strokeWidth="1.7" />
          <circle cx="36.4" cy="23.8" r="1.8" fill={INK} />
          <circle cx="37.1" cy="23" r="0.65" fill="#ffffff" />
        </>
      )}

      {/* ── SNOUT, NOSE & SIGNATURE GOPHER BUCK TOOTH ── */}
      <ellipse cx="28" cy="30.5" rx="5.2" ry="3.2" fill="#f4f4f5" stroke={INK} strokeWidth="1.4" />
      <ellipse cx="28" cy="29" rx="1.9" ry="1.2" fill={INK} />

      {/* Buck tooth / mouth reaction */}
      {isAsleep ? (
        <path d="M26 33.8 Q28 34.8 30 33.8" stroke={INK} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      ) : emotion === "panic" && mood === "coding" ? (
        <ellipse cx="28" cy="34.8" rx="2.1" ry="2.4" fill={INK} />
      ) : emotion === "angry" && mood === "coding" ? (
        <path d="M24.5 34.5 L26.5 33.3 L28 34.5 L29.5 33.3 L31.5 34.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ) : (
        <g>
          {/* Cute single/double gopher tooth peeking under snout */}
          <rect x="26.5" y="33.2" width="3" height="2.6" rx="0.8" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        </g>
      )}
    </g>
  );
}

/** Hand-drawn ink Gopher character SVG with cyan scarf, paws, feet & laptop. */
function GopherCharacter({
  mood,
  emotion,
  isAsleep,
  isBlinking,
  reduce,
}: {
  mood: MascotMood;
  emotion: DevEmotion;
  isAsleep: boolean;
  isBlinking: boolean;
  reduce: boolean | null;
}) {
  return (
    <svg
      viewBox="0 0 68 72"
      className="w-16 h-[68px] drop-shadow-[0_4px_10px_rgba(9,9,11,0.1)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Articulated Feet */}
      <g>
        <motion.g
          animate={
            mood === "walking" && !reduce
              ? { rotate: [-24, 24, -24] }
              : isAsleep
              ? { rotate: 8, y: 1 }
              : { rotate: 0, y: 0 }
          }
          transition={{
            repeat: mood === "walking" && !reduce ? Infinity : 0,
            duration: 0.22,
            ease: "easeInOut",
          }}
          style={{ originX: "21px", originY: "50px" }}
        >
          <ellipse cx="19.5" cy="57.5" rx="4.5" ry="2.6" fill="#f4f4f5" stroke={INK} strokeWidth="1.9" />
        </motion.g>

        <motion.g
          animate={
            mood === "walking" && !reduce
              ? { rotate: [24, -24, 24] }
              : isAsleep
              ? { rotate: -8, y: 1 }
              : { rotate: 0, y: 0 }
          }
          transition={{
            repeat: mood === "walking" && !reduce ? Infinity : 0,
            duration: 0.22,
            ease: "easeInOut",
          }}
          style={{ originX: "35px", originY: "50px" }}
        >
          <ellipse cx="36.5" cy="57.5" rx="4.5" ry="2.6" fill="#f4f4f5" stroke={INK} strokeWidth="1.9" />
        </motion.g>
      </g>

      {/* Main Gopher Body & Posture */}
      <motion.g
        animate={
          mood === "walking" && !reduce
            ? { y: [0, -3.5, 0], x: 0 }
            : isAsleep && !reduce
            ? { y: [0, -1, 0], x: 0 }
            : mood === "coding" && emotion === "angry" && !reduce
            ? { x: [0, -1, 1, 0], y: [0, -1, 0] }
            : mood === "coding" && emotion === "panic" && !reduce
            ? { x: [0, -0.8, 0.8, 0], y: [0, -1.8, 0] }
            : mood === "coding" && emotion === "shocked" && !reduce
            ? { y: [0, -2.5, 0] }
            : mood === "coding" && !reduce
            ? { y: [0, -1.2, 0], x: 0 }
            : mood === "celebrating" && !reduce
            ? { y: [0, -9, 0], rotate: [0, -7, 7, 0] }
            : { x: 0, y: 0 }
        }
        transition={{
          repeat: isAsleep || mood === "coding" || mood === "walking" ? Infinity : 0,
          duration: isAsleep
            ? 2.8
            : mood === "walking"
            ? 0.22
            : emotion === "angry" || emotion === "panic"
            ? 0.16
            : 1.3,
          ease: "easeInOut",
        }}
      >
        {/* Rounded Gopher Ears */}
        <circle cx="15.5" cy="14" r="5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="15.5" cy="14" r="2.2" fill="#e4e4e7" />
        <circle cx="40.5" cy="14" r="5" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <circle cx="40.5" cy="14" r="2.2" fill="#e4e4e7" />

        {/* Rounded Gopher Silhouette */}
        <rect
          x="11"
          y="12"
          width="34"
          height="42"
          rx="16.5"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Subtle Go-Cyan Developer Bandana / Collar */}
        <path
          d="M12.5 39.5 Q28 43.5 43.5 39.5"
          stroke={GO_CYAN}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M12.5 39.5 Q28 43.5 43.5 39.5"
          stroke={INK}
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.25"
          fill="none"
        />

        <GopherFace
          emotion={emotion}
          mood={mood}
          isAsleep={isAsleep}
          isBlinking={isBlinking}
        />

        {/* Anger Accent Spark */}
        {emotion === "angry" && mood === "coding" && !isAsleep && (
          <path d="M43 10 L47 10 M45 8 L45 12" stroke="#ef4444" strokeWidth="1.6" strokeLinecap="round" />
        )}

        {/* Active Laptop & Typing Paws when Coding */}
        {mood === "coding" && !isAsleep && (
          <g>
            {/* Silver Laptop Base */}
            <rect
              x="34"
              y="47"
              width="20"
              height="4"
              rx="1.3"
              fill="#f4f4f5"
              stroke={INK}
              strokeWidth="1.6"
            />
            <line x1="36.5" y1="49" x2="51.5" y2="49" stroke="#71717a" strokeWidth="1" strokeDasharray="1.5 1" />

            {/* Angled Laptop Display with Go-Cyan Glow */}
            <polygon
              points="49,47 55.5,31.5 60,32.8 53,48"
              fill={emotion === "angry" ? "#fecaca" : "#e0f7fa"}
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Code Scanlines */}
            <line x1="51.5" y1="37" x2="56.5" y2="38" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
            <line
              x1="50.5"
              y1="41"
              x2="55"
              y2="42"
              stroke={emotion === "angry" ? "#dc2626" : GO_CYAN}
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Typing Paws */}
            <motion.circle
              cx="38"
              cy="45.5"
              r="2.2"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.5"
              animate={
                emotion === "shocked"
                  ? { y: -3.5 }
                  : !reduce
                  ? { y: [0, -2.5, 0] }
                  : {}
              }
              transition={{
                repeat: emotion === "shocked" ? 0 : Infinity,
                duration: emotion === "angry" || emotion === "panic" ? 0.09 : emotion === "smug" ? 0.3 : 0.18,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx="43.5"
              cy="45.5"
              r="2.2"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.5"
              animate={
                emotion === "shocked"
                  ? { y: -3.5 }
                  : !reduce
                  ? { y: [-2.5, 0, -2.5] }
                  : {}
              }
              transition={{
                repeat: emotion === "shocked" ? 0 : Infinity,
                duration: emotion === "angry" || emotion === "panic" ? 0.09 : emotion === "smug" ? 0.3 : 0.18,
                ease: "easeInOut",
                delay: emotion === "shocked" ? 0 : 0.05,
              }}
            />
          </g>
        )}

        {/* Closed Laptop tucked neatly when Walking or Resting */}
        {(isAsleep || mood === "walking") && (
          <g>
            <rect
              x="35"
              y={isAsleep ? "49" : "37.5"}
              width="15"
              height="4.2"
              rx="1.2"
              fill="#e4e4e7"
              stroke={INK}
              strokeWidth="1.5"
            />
            <circle cx="42.5" cy={isAsleep ? "51.1" : "39.6"} r="0.85" fill={GO_CYAN} />
            <path
              d={isAsleep ? "M32 40 Q36 46 39 49" : "M34 37 Q37 39 39.5 38"}
              stroke={INK}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>
        )}
      </motion.g>
    </svg>
  );
}

export default function PlankieMascot() {
  const reduce = useReducedMotion();
  const isTabletOrDesktop = useSyncExternalStore(
    subscribeTabletOrDesktop,
    getIsTabletOrDesktop,
    () => false
  );

  const [target, setTarget] = useState(() => {
    if (typeof window === "undefined") return { x: 0, y: 0 };
    return {
      x: Math.max(24, window.innerWidth - 120),
      y: Math.max(104, window.innerHeight - 115),
    };
  });
  const positionRef = useRef(target);
  const [walkDuration, setWalkDuration] = useState(1.2);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [mood, setMood] = useState<MascotMood>("coding");
  const [bubble, setBubble] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const [thoughtTick, setThoughtTick] = useState(0);
  const [isAsleep, setIsAsleep] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  const walkingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track currently visible section so the Gopher reacts contextually
  useEffect(() => {
    if (!isTabletOrDesktop) return;

    const handleScrollSection = () => {
      const isNearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (isNearBottom) {
        setActiveSection("contact");
        return;
      }
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(SECTION_IDS[i]);
          return;
        }
      }
      setActiveSection("about");
    };

    window.addEventListener("scroll", handleScrollSection, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSection);
  }, [isTabletOrDesktop]);

  // Natural blinking
  useEffect(() => {
    if (!isTabletOrDesktop || reduce || isAsleep) return;
    let blinkTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimer = setTimeout(() => setIsBlinking(false), 150);
    }, 4200);
    return () => {
      clearInterval(interval);
      if (blinkTimer) clearTimeout(blinkTimer);
    };
  }, [isTabletOrDesktop, reduce, isAsleep]);

  // Clamp mascot cleanly inside viewport on tablet/laptop resize
  useEffect(() => {
    if (!isTabletOrDesktop) return;

    const handleResize = () => {
      setTarget((prev) => {
        const next = {
          x: Math.max(20, Math.min(window.innerWidth - 84, prev.x)),
          y: Math.max(104, Math.min(window.innerHeight - 96, prev.y)),
        };
        positionRef.current = next;
        return next;
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isTabletOrDesktop]);

  // Cycle contextual thoughts while actively coding
  useEffect(() => {
    if (!isTabletOrDesktop || isAsleep || mood !== "coding") return;

    const interval = setInterval(() => {
      setThoughtTick((prev) => prev + 1);
    }, 4200);

    return () => clearInterval(interval);
  }, [isTabletOrDesktop, isAsleep, mood]);

  // Stroll smoothly toward clicks on open space (ignoring buttons, links, inputs)
  useEffect(() => {
    if (!isTabletOrDesktop || isAsleep) return;

    const handleWindowClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        targetEl.closest(
          "[data-mascot-control], a, button, input, textarea, select"
        )
      ) {
        return;
      }

      const clickX = e.clientX;
      const clickY = e.clientY;

      const offsetX = clickX > window.innerWidth / 2 ? -58 : 28;
      const clampedX = Math.max(20, Math.min(window.innerWidth - 84, clickX + offsetX));
      const clampedY = Math.max(104, Math.min(window.innerHeight - 96, clickY - 24));

      const dx = clampedX - positionRef.current.x;
      const dy = clampedY - positionRef.current.y;
      const distance = Math.hypot(dx, dy);

      const calculatedDuration = reduce
        ? 0.1
        : Math.max(0.85, Math.min(2.3, distance / 215));

      const faceDirection: 1 | -1 = clickX >= clampedX + 34 ? 1 : -1;
      setFacing(faceDirection);
      setWalkDuration(calculatedDuration);
      setTarget({ x: clampedX, y: clampedY });
      setMood("walking");

      if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);
      const randomMark =
        CURIOSITY_MARKS[Math.floor(Math.random() * CURIOSITY_MARKS.length)];
      setBubble(randomMark);

      if (walkingTimeoutRef.current) clearTimeout(walkingTimeoutRef.current);
      walkingTimeoutRef.current = setTimeout(() => {
        positionRef.current = { x: clampedX, y: clampedY };
        setMood("coding");
        setBubble(null);
      }, calculatedDuration * 1000);
    };

    window.addEventListener("click", handleWindowClick);
    return () => {
      window.removeEventListener("click", handleWindowClick);
      if (walkingTimeoutRef.current) clearTimeout(walkingTimeoutRef.current);
      if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);
    };
  }, [isTabletOrDesktop, isAsleep, reduce]);

  const handleMascotDirectClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAsleep) {
      setIsAsleep(false);
      setMood("coding");
      setBubble("!");
      if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);
      bubbleTimeoutRef.current = setTimeout(() => setBubble(null), 1100);
      return;
    }

    setMood("celebrating");
    setBubble("celebrate");
    setThoughtTick((prev) => prev + 1);
    if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);
    bubbleTimeoutRef.current = setTimeout(() => {
      setBubble(null);
      setMood("coding");
    }, 1600);
  };

  if (!isTabletOrDesktop) return null;

  // Alternate between section-specific insights and occasional playful dev thoughts
  const sectionPool = SECTION_THOUGHTS[activeSection];
  const combinedPool =
    thoughtTick % 3 === 2 ? PLAYFUL_THOUGHTS : sectionPool;
  const currentThought = combinedPool[thoughtTick % combinedPool.length];
  const emotion = currentThought.emotion;

  const bubbleTintClass =
    emotion === "angry"
      ? "bg-red-50/95 border-red-200 text-red-950"
      : emotion === "panic"
      ? "bg-amber-50/95 border-amber-200 text-amber-950"
      : emotion === "shocked" || emotion === "smug"
      ? "bg-emerald-50/95 border-emerald-200 text-emerald-950"
      : "bg-white/95 border-zinc-200/90 text-zinc-800";

  return (
    <div
      aria-label="Interactive Go Gopher developer mascot"
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none hidden md:block"
    >
      <motion.div
        animate={{
          x: target.x,
          y: target.y,
          opacity: isAsleep ? 0.72 : 1,
        }}
        transition={{
          duration: mood === "walking" ? walkDuration : 0.3,
          ease: mood === "walking" ? [0.25, 0.1, 0.25, 1] : "easeInOut",
        }}
        className="absolute top-0 left-0"
      >
        <div className="relative group/mascot w-[68px] h-[72px]">
          {/* Curiosity or Celebration Reaction Bubble */}
          <AnimatePresence>
            {bubble && !isAsleep && (
              <motion.div
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-7 left-1/2 -translate-x-1/2 pointer-events-none z-50"
              >
                <div className="px-2 py-0.5 rounded-full border border-zinc-200/90 bg-white text-zinc-950 font-mono font-semibold text-[11px] shadow-xs flex items-center justify-center leading-none">
                  {bubble === "celebrate" ? (
                    <Sparkles className="w-3 h-3 text-[#00ADD8]" aria-hidden="true" />
                  ) : (
                    <span>{bubble}</span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sleeping Zzz Indicators */}
          <AnimatePresence>
            {isAsleep && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={reduce ? { opacity: 0.8 } : { opacity: 0.85, y: -10 }}
                transition={{ repeat: reduce ? 0 : Infinity, duration: 2.4, ease: "easeInOut" }}
                className="absolute -top-7 right-1 pointer-events-none flex items-center gap-0.5 font-mono font-semibold text-zinc-500"
              >
                <span className="text-[11px]">z</span>
                <span className="text-[9px] opacity-80">z</span>
                <span className="text-[7.5px] opacity-60">z</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Context-Aware Thought Bubble */}
          <AnimatePresence mode="wait">
            {mood === "coding" && !isAsleep && !bubble && (
              <motion.div
                key={currentThought.text}
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -5 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none z-50 whitespace-nowrap"
              >
                <div
                  className={`relative px-2.5 py-1 rounded-lg border text-[10px] font-mono font-medium shadow-xs backdrop-blur-xs flex items-center gap-1.5 leading-tight ${bubbleTintClass}`}
                >
                  <span>{currentThought.text}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Character Trigger */}
          <button
            type="button"
            data-mascot-control="true"
            onClick={handleMascotDirectClick}
            aria-label={
              isAsleep
                ? "Go Gopher mascot is sleeping. Click to wake up."
                : `Go Gopher mascot says: ${currentThought.text}. Click to cheer.`
            }
            title={
              isAsleep
                ? "Sleeping... (Click to wake up)"
                : `${currentThought.text} (Click to cheer!)`
            }
            className="pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 rounded-xl relative w-full h-full flex items-center justify-center"
            style={{ transform: `scaleX(${facing})` }}
          >
            <GopherCharacter
              mood={mood}
              emotion={emotion}
              isAsleep={isAsleep}
              isBlinking={isBlinking}
              reduce={reduce}
            />
          </button>

          {/* Sleep / Wake Toggle on Hover */}
          <div
            className={`absolute -bottom-5 left-1/2 -translate-x-1/2 transition-opacity duration-200 pointer-events-auto flex items-center ${
              isAsleep ? "opacity-100" : "opacity-0 group-hover/mascot:opacity-100"
            }`}
          >
            <button
              type="button"
              data-mascot-control="true"
              onClick={(e) => {
                e.stopPropagation();
                setIsAsleep((p) => !p);
              }}
              className="px-2 py-0.5 rounded-md text-[9.5px] font-mono font-medium text-zinc-700 bg-white/95 border border-zinc-200/90 shadow-xs hover:bg-zinc-50 hover:text-zinc-950 hover:border-zinc-300 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-950"
            >
              {isAsleep ? "Wake Up" : "Take a Nap"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
