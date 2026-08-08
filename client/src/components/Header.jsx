export default function Header() {
  return (
    <header className="flex flex-col items-center gap-3 pb-2 pt-14 text-center sm:pt-20">
      <div className="glow-indigo flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl backdrop-blur-sm">
        🔎
      </div>
      <h1 className="gradient-text text-4xl font-extrabold tracking-tight sm:text-5xl">TruthLens</h1>
      <p className="max-w-md text-sm text-white/50 sm:text-base">
        Paste a headline or claim. Get an AI-powered credibility score in seconds.
      </p>
    </header>
  );
}
