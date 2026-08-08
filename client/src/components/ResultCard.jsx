import ScoreGauge from './ScoreGauge';
import VerdictBadge from './VerdictBadge';

export default function ResultCard({ result }) {
  const { score, verdict, reasoning, redFlags } = result;

  return (
    <div className="animate-rise-in animated-border rounded-2xl bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <ScoreGauge score={score} />

        <div className="flex-1 space-y-4 text-center sm:text-left">
          <VerdictBadge verdict={verdict} />

          <ul className="space-y-2">
            {reasoning.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                <span className="mt-0.5 text-indigo-400">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {redFlags.length > 0 && (
            <div className="space-y-2 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-300/90">Red flags</p>
              <ul className="space-y-1">
                {redFlags.map((flag, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-rose-200/90">
                    <span className="mt-0.5">⚠</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
