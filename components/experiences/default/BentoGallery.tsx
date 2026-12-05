"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface BentoPhoto {
  id: string;
  url: string;
  alt: string;
  tag: string;
  className: string;
  sizes: string;
}

const PHOTOS: BentoPhoto[] = [
  {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    alt: "High-density cloud server racks and enterprise datacenter infrastructure",
    tag: "Infrastructure · Cloud Nodes",
    className: "col-span-2 aspect-[16/10] sm:row-span-2 sm:aspect-auto",
    sizes: "(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 420px",
  },
  {
    id: "photo-2",
    url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    alt: "Code editor running backend services and algorithms",
    tag: "Services · Go & Node",
    className: "col-span-1 aspect-[4/3] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 50vw, (max-width: 1024px) 25vw, 210px",
  },
  {
    id: "photo-3",
    url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    alt: "Precision network rack cabling and low-latency infrastructure",
    tag: "Network · Low Latency",
    className: "col-span-1 aspect-[4/3] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 50vw, (max-width: 1024px) 25vw, 210px",
  },
  {
    id: "photo-4",
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80",
    alt: "Digital concurrency streams and event-driven pipeline telemetry",
    tag: "Pipelines · Event Streams",
    className: "col-span-2 aspect-[2/1] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 420px",
  },
];

export default function BentoGallery() {
  const reduce = useReducedMotion();

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-4 sm:grid-rows-2 gap-2.5 sm:gap-3 h-auto sm:h-72 md:h-80 lg:h-[340px] w-full">
        {PHOTOS.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden rounded-xl sm:rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-2xs ${photo.className}`}
          >
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              sizes={photo.sizes}
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              priority={idx === 0}
            />

            {/* Subtle dark gradient overlay: always lightly visible on touch, hover-revealed on desktop */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Micro tag caption */}
            <div className="absolute bottom-2 left-2 right-2 sm:bottom-2.5 sm:left-2.5 sm:right-2.5 flex items-center justify-start opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 sm:translate-y-1 sm:group-hover:translate-y-0 pointer-events-none">
              <span className="max-w-full truncate px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-[10px] sm:text-[11px] font-mono text-white tracking-tight">
                {photo.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
