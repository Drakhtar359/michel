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
          ? 'translate-y-0 scale-100 opacity-100'
          : 'translate-y-3 scale-95 opacity-0'
      }`}
    >
      {message && (
        <div className="flex items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-[var(--accent-ink)] shadow-xl backdrop-blur-md">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-ink)]/15">
            <Check className="h-3 w-3 shrink-0" strokeWidth={2.5} />
          </span>
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
