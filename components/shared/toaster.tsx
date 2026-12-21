"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            className="glass-strong flex items-start gap-3 rounded-xl p-4 shadow-card"
          >
            {t.variant === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />}
            {t.variant === "error" && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />}
            {(!t.variant || t.variant === "default") && <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />}
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{t.title}</p>
              {t.description && <p className="mt-0.5 text-xs text-slate-400">{t.description}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss notification" className="text-slate-500 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
