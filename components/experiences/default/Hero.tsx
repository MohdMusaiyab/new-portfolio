"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import { Copy, Check, MapPin, Cake, ArrowUpRight } from "lucide-react";
import { useToast } from "@/store/useToast";
import BentoGallery from "./BentoGallery";

const RESUME_URL =
  "https://drive.google.com/file/d/11X8VhMCoTkK1Fjplx5CLuSFDGLSoldA_/view?usp=sharing";

const EMAIL_ADDRESS =
  process.env.NEXT_PUBLIC_PERSONAL_EMAIL || "mohdmusaiyab@gmail.com";
const GITHUB =
  process.env.NEXT_PUBLIC_PERSONAL_GITHUB || "https://github.com/MohdMusaiyab";
const LINKEDIN =
  process.env.NEXT_PUBLIC_PERSONAL_LINKEDIN || "https://linkedin.com/in/mohdmusaiyab";
const TWITTER =
  process.env.NEXT_PUBLIC_PERSONAL_TWITTER || "https://x.com/mohd_musaiyab";

// Put your portrait in /public and point this at it.
const AVATAR_SRC = "/avatar.jpg";
// Set your age to show it, or leave null to hide it.
const AGE: number | null = null;
const HERO_ROLES = ["Full-Stack Engineer", "Software Developer"] as const;

/**
 * Hand-drawn underline. The stroke draws itself once on load, like a pen pass.
 * Keep wrapped phrases short so they stay on one line.
 */
function Scribble({
  children,
  variant = "wave",
  delay = 0.4,
  className = "text-zinc-950",
}: {
  children: ReactNode;
  variant?: "wave" | "underline" | "double";
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  const paths =
    variant === "double"
      ? ["M 3 6 C 50 2, 125 7, 197 4", "M 8 12 C 60 8, 140 13, 192 9"]
      : variant === "underline"
      ? ["M 3 9 C 55 3, 135 11, 197 5"]
      : ["M 3 8 C 45 3, 90 10, 140 5 C 165 3, 185 7, 197 5"];

  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 16"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute left-0 -bottom-1 h-2.5 w-full overflow-visible ${className}`}
      >
        {paths.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}
      </svg>
    </span>
  );
}

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: GITHUB,
    icon: FaGithub,
    colorClass: "group-hover:text-[#181717]",
    hoverBorder: "hover:border-zinc-400",
  },
  {
    name: "LinkedIn",
    url: LINKEDIN,
    icon: FaLinkedinIn,
    colorClass: "group-hover:text-[#0A66C2]",
    hoverBorder: "hover:border-[#0A66C2]/40",
  },
  {
    name: "X (Twitter)",
    url: TWITTER,
    icon: FaXTwitter,
    colorClass: "group-hover:text-[#09090b]",
    hoverBorder: "hover:border-zinc-400",
  },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const showToast = useToast((s) => s.showToast);
  const [copied, setCopied] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduce) return;
    const roleInterval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);
    return () => clearInterval(roleInterval);
  }, [reduce]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      showToast("Email copied to clipboard", "success", EMAIL_ADDRESS);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (non-HTTPS or permissions): fall back to mail client.
      showToast("Opening your mail app", "info", EMAIL_ADDRESS);
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <section
      id="about"
      className="relative w-full bg-white pt-16 pb-10 sm:pt-24 sm:pb-14 border-b border-zinc-100"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Who */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Image
              src={AVATAR_SRC}
              alt="Portrait of Mohd Musaiyab"
              width={128}
              height={128}
              priority
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover ring-1 ring-zinc-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 font-sans leading-tight">
                Mohd Musaiyab
              </p>
              <div className="mt-0.5 h-5 flex items-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={HERO_ROLES[roleIdx]}
                    initial={
                      reduce
                        ? { opacity: 1 }
                        : { opacity: 0, y: 6, filter: "blur(3px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      reduce
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6, filter: "blur(3px)" }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="text-sm text-zinc-500 font-sans whitespace-nowrap"
                  >
                    {HERO_ROLES[roleIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>
              {AGE !== null && (
                <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500 font-sans">
                  <Cake className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  <span>{AGE} years old</span>
                </div>
              )}
            </div>
          </div>

          {/* Location on right side */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200/80 bg-zinc-50/80 text-xs font-mono text-zinc-600 shrink-0">
            <MapPin className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>Pune, India</span>
          </div>
        </div>

        {/* The one thing to remember */}
        <h1 className="mt-6 w-full text-2xl sm:text-3xl md:text-[32px] font-semibold tracking-[-0.025em] leading-[1.28] text-zinc-950 font-sans">
          I like to build things around <Scribble className="text-emerald-500">problems I observe</Scribble> and fix them with clean, practical software.
        </h1>

        {/* Proof, in plain words */}
        <p className="mt-4 w-full text-[15px] sm:text-base leading-[1.7] text-zinc-600 font-sans">
          Most of my projects start right from noticing an everyday inefficiency or real-world friction. I work across the stack with <strong className="font-medium text-zinc-900">Go, Node.js, TypeScript, and Next.js</strong> — moving comfortably from event-driven backend services to clean, responsive interfaces.
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-zinc-950 text-white text-sm font-medium hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            Get in touch
          </a>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-200 bg-white text-zinc-700 text-sm font-medium hover:bg-zinc-50 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={
              copied ? "Email address copied" : `Copy email address ${EMAIL_ADDRESS}`
            }
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-white text-zinc-700 text-sm hover:bg-zinc-50 hover:text-zinc-950 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span className="text-sm text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span className="text-sm">{EMAIL_ADDRESS}</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2 sm:ml-1">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.name} profile`}
                  className={`group relative inline-flex items-center justify-center w-9 h-9 rounded-xl border border-zinc-200/90 bg-white text-zinc-500 shadow-2xs hover:shadow-xs hover:-translate-y-0.5 ${item.hoverBorder} transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950`}
                >
                  <span
                    className={`inline-flex items-center justify-center transition-all duration-200 ease-out group-hover:scale-125 group-hover:-rotate-6 ${item.colorClass}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>

                  {/* Micro-tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-zinc-950 text-[11px] font-mono font-medium text-white shadow-sm opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 z-20 whitespace-nowrap"
                  >
                    {item.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Photos come after the words */}
        <div className="mt-12 sm:mt-14">
          <BentoGallery />
        </div>
      </div>
    </section>
  );
}