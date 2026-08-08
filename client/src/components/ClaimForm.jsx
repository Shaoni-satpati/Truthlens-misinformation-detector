const MAX_LENGTH = 2000;

export default function ClaimForm({ value, onChange, onSubmit, loading }) {
  const remaining = MAX_LENGTH - value.length;

  function handleSubmit(e) {
    e.preventDefault();
    if (!loading && value.trim()) onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="animated-border rounded-2xl bg-white/[0.03] p-2 backdrop-blur-sm">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX_LENGTH))}
        placeholder="Paste a headline, claim, or social media post to check its credibility..."
        rows={4}
        className="w-full resize-none rounded-xl bg-transparent px-4 py-3 text-base text-white placeholder:text-white/35 focus:outline-none"
      />
      <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-1">
        <span className={`text-xs tabular-nums ${remaining < 100 ? 'text-amber-400' : 'text-white/30'}`}>
          {value.length} / {MAX_LENGTH}
        </span>
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="glow-btn gradient-text-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-400 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 transition disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {loading ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Analyzing…
            </>
          ) : (
            'Check credibility'
          )}
        </button>
      </div>
    </form>
  );
}
