const VERDICT_STYLES = {
  'Likely False': 'bg-rose-500/15 text-rose-300 ring-1 ring-inset ring-rose-500/40',
  'Misleading': 'bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/40',
  'Unverified': 'bg-slate-400/15 text-slate-300 ring-1 ring-inset ring-slate-400/40',
  'Likely True': 'bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/40',
};

export default function VerdictBadge({ verdict }) {
  const style = VERDICT_STYLES[verdict] || VERDICT_STYLES.Unverified;
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${style}`}>
      {verdict}
    </span>
  );
}
