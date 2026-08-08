export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="animate-rise-in flex items-start justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
      <div className="flex items-start gap-2">
        <span>⚠</span>
        <span>{message}</span>
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 text-rose-300/70 transition hover:text-rose-200"
        aria-label="Dismiss error"
      >
        ✕
      </button>
    </div>
  );
}
