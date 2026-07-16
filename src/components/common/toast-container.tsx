"use client";

import { useToast, ToastMessage } from "@/hooks/use-toast";
import { X, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ToastContainer() {
  const { toasts, dismiss } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}) {
  const { id, title, description, variant = "default" } = toast;

  return (
    <div
      className={cn(
        "pointer-events-auto flex items-start gap-3 p-4 rounded-lg shadow-lg border animate-fade-in transition-all duration-300",
        variant === "default" && "bg-card text-card-foreground border-border",
        variant === "success" && "bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-50 dark:border-emerald-900",
        variant === "destructive" && "bg-red-50 text-red-900 border-red-200 dark:bg-red-950 dark:text-red-50 dark:border-red-900"
      )}
      role="alert"
    >
      <div className="mt-0.5 shrink-0">
        {variant === "success" && <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
        {variant === "destructive" && <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />}
        {variant === "default" && <Info className="h-5 w-5 text-primary" />}
      </div>
      
      <div className="flex-1">
        <h3 className="text-sm font-semibold tracking-tight leading-none">{title}</h3>
        {description && (
          <p className="mt-1 text-xs opacity-90 leading-normal">{description}</p>
        )}
      </div>

      <button
        onClick={() => onDismiss(id)}
        className="shrink-0 rounded-md p-1 opacity-70 hover:opacity-100 transition-opacity focus:outline-none"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
