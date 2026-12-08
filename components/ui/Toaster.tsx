"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useToast, type ToastVariant } from "@/store/useToast";
import { useExperience } from "@/store/useExperience";

const VARIANT_ICON: Record<ToastVariant, typeof CheckCircle2> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

export default function Toaster() {
  const reduce = useReducedMotion();
  const { toasts, dismissToast } = useToast();
  const { activeExperience } = useExperience();
  const isLight = activeExperience === "default";

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed top-4 md:top-20 right-4 sm:right-6 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-xs pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = VARIANT_ICON[toast.variant];
          const iconColor =
            toast.variant === "success"
              ? "text-emerald-500"
              : toast.variant === "error"
              ? "text-red-500"
              : isLight
              ? "text-zinc-600"
              : "text-white/70";

          return (
            <motion.div
              key={toast.id}
              role="status"
              layout={!reduce}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-auto flex items-start gap-2.5 px-3.5 py-2.5 border shadow-lg backdrop-blur-md ${
                isLight
                  ? "rounded-xl bg-white/95 border-zinc-200/90 text-zinc-950 shadow-zinc-950/5"
                  : "rounded-none bg-[#09090b]/95 border-white/20 text-white shadow-black/60"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${iconColor}`} aria-hidden="true" />

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium font-sans leading-snug">
                  {toast.message}
                </p>
                {toast.description && (
                  <p
                    className={`mt-0.5 text-[11px] font-mono truncate ${
                      isLight ? "text-zinc-500" : "text-white/60"
                    }`}
                  >
                    {toast.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className={`p-0.5 rounded transition-colors cursor-pointer shrink-0 ${
                  isLight
                    ? "text-zinc-400 hover:text-zinc-900"
                    : "text-white/40 hover:text-white"
                }`}
              >
                <X size={13} aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
