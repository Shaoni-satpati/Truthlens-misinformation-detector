const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function scoreTheme(score) {
  if (score <= 30) {
    return { stroke: '#f43f5e', glow: 'rgba(244, 63, 94, 0.6)', text: 'text-rose-400' };
  }
  if (score <= 60) {
    return { stroke: '#f59e0b', glow: 'rgba(245, 158, 11, 0.55)', text: 'text-amber-400' };
  }
  return { stroke: '#34d399', glow: 'rgba(52, 211, 153, 0.55)', text: 'text-emerald-400' };
}

export default function ScoreGauge({ score }) {
  const theme = scoreTheme(score);
  const offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;

  return (
    <div className="relative flex h-40 w-40 items-center justify-center shrink-0">
      <svg
        className="score-ring -rotate-90"
        style={{ '--ring-glow': theme.glow }}
        width="160"
        height="160"
        viewBox="0 0 128 128"
      >
        <circle cx="64" cy="64" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        <circle
          cx="64"
          cy="64"
          r={RADIUS}
          fill="none"
          stroke={theme.stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1), stroke 0.6s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-4xl font-bold tabular-nums ${theme.text}`}>{score}</span>
        <span className="text-xs uppercase tracking-widest text-white/40">/ 100</span>
      </div>
    </div>
  );
}
