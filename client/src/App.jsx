import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ClaimForm from './components/ClaimForm';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import ErrorBanner from './components/ErrorBanner';
import { analyzeClaim } from './lib/api';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await analyzeClaim(text.trim());
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-aurora min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4">
        <Header />

        <main className="flex flex-1 flex-col gap-5 py-8">
          <ClaimForm value={text} onChange={setText} onSubmit={handleSubmit} loading={loading} />

          {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

          {loading && <Loader />}
          {!loading && result && <ResultCard result={result} />}
        </main>

        <Footer />
      </div>
    </div>
  );
}
