export default function Loader() {
  return (
    <div className="animated-border animate-rise-in rounded-2xl bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="skeleton-shimmer h-40 w-40 shrink-0 rounded-full" />
        <div className="w-full flex-1 space-y-3">
          <div className="skeleton-shimmer h-6 w-28 rounded-full" />
          <div className="skeleton-shimmer h-3.5 w-full rounded" />
          <div className="skeleton-shimmer h-3.5 w-5/6 rounded" />
          <div className="skeleton-shimmer h-3.5 w-3/4 rounded" />
        </div>
      </div>
    </div>
  );
}
