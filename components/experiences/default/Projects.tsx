"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import projectsData from "@/app/data/projects.json";
import {
  ArrowUpRight,
  Github,
  Play,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiGo,
  SiRedis,
  SiDocker,
  SiPrometheus,
  SiGrafana,
  SiNextdotjs,
  SiSocketdotio,
  SiPostgresql,
  SiGin,
  SiReact,
  SiMongodb,
  SiRedux,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiPrisma,
  SiFramer,
  SiSupabase,
  SiFirebase,
  SiFlutter,
  SiZod,
  SiBootstrap,
  SiGooglegemini,
  SiJsonwebtokens,
  SiResend,
} from "react-icons/si";
import {
  FaAws,
  FaNodeJs,
  FaCss3Alt,
  FaShieldHalved,
  FaCode,
} from "react-icons/fa6";

interface TechMeta {
  icon: IconType;
  color: string;
}

const TECH_META_MAP: Record<string, TechMeta> = {
  // Go & Backend
  "Go": { icon: SiGo, color: "#00ADD8" },
  "Gin Gonic": { icon: SiGin, color: "#00ADD8" },
  "GORM": { icon: SiGo, color: "#00ADD8" },
  "Node.js": { icon: FaNodeJs, color: "#5FA04E" },
  "Node JS": { icon: FaNodeJs, color: "#5FA04E" },
  "Express": { icon: SiExpress, color: "#18181B" },
  "Express JS": { icon: SiExpress, color: "#18181B" },

  // Databases & Caches
  "Redis": { icon: SiRedis, color: "#DC382D" },
  "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
  "Aiven PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
  "MongoDB": { icon: SiMongodb, color: "#13AA52" },
  "Prisma": { icon: SiPrisma, color: "#2D3748" },
  "Prisma ORM": { icon: SiPrisma, color: "#2D3748" },

  // DevOps & Observability
  "Docker": { icon: SiDocker, color: "#2496ED" },
  "Prometheus": { icon: SiPrometheus, color: "#E6522C" },
  "Grafana": { icon: SiGrafana, color: "#F46800" },
  "AWS S3": { icon: FaAws, color: "#FF9900" },

  // Realtime & Auth & APIs
  "WebSockets": { icon: SiSocketdotio, color: "#0A0A0A" },
  "Web Sockets": { icon: SiSocketdotio, color: "#0A0A0A" },
  "Socket.IO": { icon: SiSocketdotio, color: "#010101" },
  "JWT": { icon: SiJsonwebtokens, color: "#000000" },
  "NextAuth": { icon: FaShieldHalved, color: "#09090B" },
  "Zod": { icon: SiZod, color: "#3068B7" },
  "Resend": { icon: SiResend, color: "#000000" },
  "Google Gemini API": { icon: SiGooglegemini, color: "#1A73E8" },

  // Frontend & Mobile
  "TypeScript": { icon: SiTypescript, color: "#3178C6" },
  "React": { icon: SiReact, color: "#087EA4" },
  "React 19": { icon: SiReact, color: "#087EA4" },
  "React.JS": { icon: SiReact, color: "#087EA4" },
  "Next.js": { icon: SiNextdotjs, color: "#09090B" },
  "Next.js 14": { icon: SiNextdotjs, color: "#09090B" },
  "Next.js 16": { icon: SiNextdotjs, color: "#09090B" },
  "NextJS": { icon: SiNextdotjs, color: "#09090B" },
  "Redux": { icon: SiRedux, color: "#764ABC" },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "TailwindCSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Framer Motion": { icon: SiFramer, color: "#0055FF" },
  "Flutter": { icon: SiFlutter, color: "#02569B" },
  "Supabase": { icon: SiSupabase, color: "#3ECF8E" },
  "Firebase": { icon: SiFirebase, color: "#FFCA28" },
  "Bootstrap": { icon: SiBootstrap, color: "#7952B3" },
  "Vanilla CSS": { icon: FaCss3Alt, color: "#1572B6" },
};

const INITIAL_COUNT = 4;
type ProjectItem = (typeof projectsData.projects)[number];

/* Atmospheric backdrops placed behind project mockups that reveal on hover */
const PROJECT_BACKDROPS = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80", // Fluid abstract architectural curves
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80", // Clean 3D geometric landscape
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80", // Minimal tech hardware gradient
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1200&q=80", // Soft atmospheric color mesh
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Coastal horizon
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80", // Code & matrix flow
];

function ProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const reduce = useReducedMotion();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const images = project.images || [];
  const currentImage = images[activeImageIdx] || images[0] || null;
  const videoDemo =
    "videoDemo" in project && typeof project.videoDemo === "string"
      ? project.videoDemo
      : undefined;
  const primaryUrl = project.liveSite || project.githubRepo || "#";
  const backdropUrl = PROJECT_BACKDROPS[idx % PROJECT_BACKDROPS.length];

  return (
    <motion.article
      layout={reduce ? undefined : "position"}
      initial={reduce ? undefined : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
      className="group relative rounded-xl sm:rounded-2xl border border-zinc-200/80 bg-white overflow-hidden flex flex-col transition-all duration-300 hover:border-zinc-300 hover:shadow-xs"
    >
      <div className="flex-1 flex flex-col">
        {/* Visual Preview Frame with Layered Emerging Image Backdrop */}
        <div className="relative w-full h-44 sm:h-52 bg-zinc-50/80 overflow-hidden border-b border-zinc-100 flex items-center justify-center p-2.5 sm:p-3.5">
          {/* Emerging Image Backdrop (reveals from behind on hover, stays z-0) */}
          <div
            className="absolute inset-1.5 sm:inset-2 rounded-xl overflow-hidden pointer-events-none transition-all duration-500 ease-out transform scale-95 opacity-25 group-hover:scale-100 group-hover:opacity-90 z-0 border border-zinc-200/50"
            aria-hidden="true"
          >
            <Image
              src={backdropUrl}
              alt="Project backdrop decoration"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-center filter brightness-[0.96] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Soft luminous wash over the backdrop */}
            <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] transition-opacity duration-300 group-hover:bg-white/15" />
          </div>

          {/* Screenshot Pagination Pill (if multiple screenshots exist) */}
          {images.length > 1 && (
            <span
              className="absolute top-2.5 right-4 z-20 px-2 py-0.5 rounded-md bg-white/95 border border-zinc-200/90 font-mono text-[10px] font-medium text-zinc-600 shadow-2xs backdrop-blur-xs select-none pointer-events-none"
              title={`${images.length} screenshots available`}
            >
              {activeImageIdx + 1} / {images.length}
            </span>
          )}

          {/* Foreground Project Screenshot Mockup (Sits on top at z-10) */}
          {currentImage ? (
            <div
              className="relative z-10 w-[88%] h-[84%] rounded-lg overflow-hidden border border-zinc-200/90 bg-white shadow-xs transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-md cursor-pointer"
              onClick={() => {
                if (images.length > 1) {
                  setActiveImageIdx((prev) => (prev + 1) % images.length);
                }
              }}
              title={
                images.length > 1 ? "Click to view next preview" : undefined
              }
            >
              <Image
                src={currentImage}
                alt={`${project.name} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="relative z-10 w-[88%] h-[84%] rounded-lg border border-dashed border-zinc-300 bg-white flex items-center justify-center font-mono text-xs text-zinc-400">
              System Architecture
            </div>
          )}
        </div>

        {/* Compact Content: Title, One-Liner, Key Highlights & Skills */}
        <div className="flex-1 flex flex-col p-4 sm:p-5 pb-3 sm:pb-3.5 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noreferrer"
              className="group/title inline-flex items-center gap-1.5 text-[15px] sm:text-lg font-semibold tracking-tight text-zinc-950 hover:text-zinc-700 transition-colors"
            >
              <span>{project.name}</span>
              <ArrowUpRight
                size={15}
                className="text-zinc-400 group-hover/title:text-zinc-950 transition-colors"
              />
            </a>
          </div>

          <p className="text-[13px] sm:text-sm text-zinc-600 leading-snug sm:leading-relaxed font-sans">
            {project.description}
          </p>

          {/* Collapsible Architectural Key Highlights (hidden by default for scannability) */}
          {Array.isArray(project.keyPoints) && project.keyPoints.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                aria-expanded={showDetails}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer select-none"
              >
                <span>
                  {showDetails
                    ? "Hide highlights"
                    : `Highlights (${project.keyPoints.length})`}
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    showDetails ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showDetails && (
                  <motion.ul
                    initial={reduce ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reduce ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden space-y-1.5 pt-2 text-xs text-zinc-600 font-sans list-none m-0 p-0"
                  >
                    {project.keyPoints.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2 leading-snug"
                      >
                        <span
                          className="w-1 h-1 rounded-full bg-zinc-400 mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Clean Tech Skill Chips with Authentic Brand Icons and Spring Hover Physics */}
          <div className="mt-auto pt-2 flex flex-wrap gap-1 sm:gap-1.5">
            {project.techStack.map((tech) => {
              const meta = TECH_META_MAP[tech] || {
                icon: FaCode,
                color: "#71717A",
              };
              const Icon = meta.icon;

              return (
                <span
                  key={tech}
                  className="group/tech relative inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10.5px] sm:text-[11px] font-mono font-medium bg-white text-zinc-700 border border-zinc-200/90 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50/70 hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200 cursor-default select-none"
                >
                  <span
                    className="inline-flex items-center justify-center transition-transform duration-200 ease-out group-hover/tech:scale-125 group-hover/tech:-rotate-6"
                    style={{ color: meta.color }}
                  >
                    <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  </span>
                  <span className="group-hover/tech:text-zinc-950 transition-colors">
                    {tech}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Direct Clean Actions (Compact footer) */}
      <div className="px-4 sm:px-5 py-2.5 sm:py-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 bg-zinc-50/30 text-xs font-mono">
        <div className="flex items-center gap-3">
          {project.liveSite && (
            <a
              href={project.liveSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-zinc-800 hover:text-zinc-950 transition-colors"
            >
              <span>Visit</span>
              <ArrowUpRight size={12} className="text-zinc-400" />
            </a>
          )}

          {project.githubRepo && (
            <a
              href={project.githubRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-950 transition-colors"
            >
              <Github size={13} />
              <span>Source</span>
            </a>
          )}
        </div>

        {videoDemo && (
          <a
            href={videoDemo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <Play size={11} className="fill-current" />
            <span>Demo</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const totalProjects = projectsData.projects.length;
  const displayedProjects = showAll
    ? projectsData.projects
    : projectsData.projects.slice(0, INITIAL_COUNT);

  return (
    <section
      id="projects"
      className="w-full py-10 sm:py-14 bg-white border-b border-zinc-100"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-zinc-100">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 font-sans">
              Projects
            </h2>
          </div>
        </div>

        <div className="mt-6 sm:mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <AnimatePresence>
            {displayedProjects.map((project, idx) => (
              <ProjectCard key={project.name} project={project} idx={idx} />
            ))}
          </AnimatePresence>
        </div>

        {totalProjects > INITIAL_COUNT && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 bg-white text-zinc-700 text-xs font-mono font-medium hover:border-zinc-400 hover:text-zinc-950 transition-all shadow-2xs cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Fewer Projects</span>
                  <ChevronUp size={14} />
                </>
              ) : (
                <>
                  <span>View All {totalProjects} Projects</span>
                  <ChevronDown size={14} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
