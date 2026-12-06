import { create } from "zustand";

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  message: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: ToastItem[];
  showToast: (
    message: string,
    variant?: ToastVariant,
    description?: string
  ) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_DURATION_MS = 3200;

export const useToast = create<ToastState>()((set) => ({
  toasts: [],
  showToast: (message, variant = "info", description) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({
      toasts: [...state.toasts.slice(-2), { id, message, description, variant }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, DEFAULT_DURATION_MS);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
