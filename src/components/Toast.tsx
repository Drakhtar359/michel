import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`no-print pointer-events-none fixed right-6 bottom-6 z-50 transition-all duration-200 ${
        message
          ? 'translate-y-0 opacity-100'
          : 'translate-y-2 opacity-0'
      }`}
    >
      {message && (
        <div className="flex items-center gap-2.5 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs text-[var(--surface)] shadow-sm">
          <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
