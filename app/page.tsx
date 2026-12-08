"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExperience } from "@/store/useExperience";

const DefaultExperience = dynamic(
  () => import("@/components/experiences/default/index"),
  {
    ssr: false,
  },
);

const WinterExperience = dynamic(
  () => import("@/components/experiences/winter/index"),
  {
    ssr: false,
  },
);

const emptySubscribe = () => () => {};

export default function Home() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { activeExperience } = useExperience();

  useEffect(() => {
    // Preload both experience bundles so switching between themes is instantaneous
    import("@/components/experiences/default/index");
    import("@/components/experiences/winter/index");
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const hash = window.location.hash; // e.g. "#skills"
    if (!hash) return;

    const id = hash.replace("#", "");
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [mounted]);

  if (!mounted) return null;

  return (
    <main
      className={`w-full min-h-screen relative overflow-hidden pb-[100px] md:pb-0 transition-colors duration-300 ${
        activeExperience === "default"
          ? "bg-white text-zinc-950"
          : "bg-[#09090b] text-[#f8fafc]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeExperience}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full"
        >
          {activeExperience === "default" ? (
            <DefaultExperience />
          ) : (
            <WinterExperience />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
