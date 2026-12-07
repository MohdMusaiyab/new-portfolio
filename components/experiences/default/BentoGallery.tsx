"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface BentoPhoto {
  id: string;
  url: string;
  alt: string;
  className: string;
  sizes: string;
}

const PHOTOS: BentoPhoto[] = [
  {
    id: "photo-1",
    url: "/four.jpeg",
    alt: "Featured bento gallery photo",
    className: "col-span-2 aspect-[3/4] sm:col-span-1 sm:row-span-2 sm:aspect-auto",
    sizes: "(max-width: 639px) 100vw, (max-width: 1024px) 44vw, 360px",
  },
  {
    id: "photo-2",
    url: "/three.jpeg",
    alt: "Engineering workspace and setup photo",
    className: "col-span-1 aspect-[4/3] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 50vw, (max-width: 1024px) 28vw, 240px",
  },
  {
    id: "photo-3",
    url: "/tamhini.jpeg",
    alt: "Tamhini Ghat hills near Pune",
    className: "col-span-1 aspect-[4/3] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 50vw, (max-width: 1024px) 28vw, 240px",
  },
  {
    id: "photo-4",
    url: "/two.jpeg",
    alt: "Scenic view of Rishikesh, Uttarakhand",
    className: "col-span-2 aspect-[2/1] sm:row-span-1 sm:aspect-auto",
    sizes: "(max-width: 639px) 100vw, (max-width: 1024px) 56vw, 480px",
  },
];

export default function BentoGallery() {
  const reduce = useReducedMotion();

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-[1.55fr_1fr_1fr] sm:grid-rows-2 gap-2.5 sm:gap-3 h-auto sm:h-[360px] md:h-[420px] lg:h-[460px] w-full">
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
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              priority={idx === 0}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
