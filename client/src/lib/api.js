const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function analyzeClaim(text) {
  let res;
  try {
    res = await fetch(`${API_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
  } catch {
    throw new Error("Can't reach the TruthLens server. Is it running?");
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // fall through, res.ok check below will handle it
  }

  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }

  return data;
}
