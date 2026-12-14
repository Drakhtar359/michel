import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`no-print pointer-events-none fixed right-6 bottom-6 z-50 transition-all duration-300 ease-out ${
        message
          ? 'translate-y-0 opacity-100'
          : 'translate-y-2 opacity-0'
      }`}
    >
      {message && (
        <div className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2.5 text-xs font-medium text-[var(--surface)] shadow-lg">
          <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
