require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { GoogleGenAI } = require('@google/genai');

const PORT = Number(process.env.PORT) || 5000;
const ALLOWED_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const MAX_CLAIM_LENGTH = 2000;

if (!process.env.GEMINI_API_KEY) {
  console.error('FATAL: GEMINI_API_KEY is not set. Add it to server/.env — see server/.env.example.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json({ limit: '10kb' }));

const analyzeLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a moment and try again.' },
});

const PROMPT_TEMPLATE = (text) => `
You are a strict misinformation-detection system. Analyze the text below and output a credibility assessment.

RULES:
- Output ONLY raw JSON. No markdown, no code fences, no explanation before or after.
- score: 0-100 integer. 0-30 = likely false, 31-60 = unverified/misleading, 61-100 = likely credible.
- Be consistent: similar claims should get similar scores.
- reasoning: exactly 3 short bullets, each under 15 words, explaining the score.
- redFlags: list specific issues found. Use an empty array [] if none found — do not invent flags.
- verdict: one of exactly these strings: "Likely False", "Misleading", "Unverified", "Likely True".

Output this exact JSON shape and nothing else:
{
  "score": <integer>,
  "verdict": "<one of the 4 strings above>",
  "reasoning": ["<bullet>", "<bullet>", "<bullet>"],
  "redFlags": ["<flag>"]
}

Text to analyze: "${text}"
`;

function isValidAnalysis(obj) {
  return (
    obj &&
    typeof obj.score === 'number' &&
    obj.score >= 0 && obj.score <= 100 &&
    typeof obj.verdict === 'string' &&
    Array.isArray(obj.reasoning) &&
    obj.reasoning.length > 0 &&
    Array.isArray(obj.redFlags)
  );
}

app.get('/health', (req, res) => res.json({ status: 'ok', model: MODEL }));
app.get('/', (req, res) => res.send('TruthLens API running'));

app.post('/analyze', analyzeLimiter, async (req, res) => {
  const { text } = req.body || {};

  if (typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({ error: 'No text provided' });
  }
  if (text.length > MAX_CLAIM_LENGTH) {
    return res.status(400).json({ error: `Text too long (max ${MAX_CLAIM_LENGTH} characters)` });
  }

  try {
    const result = await ai.models.generateContent({
      model: MODEL,
      contents: PROMPT_TEMPLATE(text),
      config: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    });

    let raw = result.text ?? '';
    raw = raw.replace(/```json|```/g, '').trim();

    const parsed = JSON.parse(raw);

    if (!isValidAnalysis(parsed)) {
      console.error('Analyze error: model returned malformed analysis shape');
      return res.status(502).json({ error: 'AI returned an unexpected response. Please try again.' });
    }

    res.json(parsed);
  } catch (err) {
    const status = err?.status ?? err?.error?.code;

    if (status === 429) {
      console.error('Analyze error: Gemini quota/rate limit exceeded —', err.message);
      return res.status(503).json({
        error: 'The AI service is temporarily rate-limited or out of quota. Please try again shortly.',
      });
    }
    if (status === 400 || status === 403) {
      console.error('Analyze error: Gemini API key invalid or unauthorized —', err.message);
      return res.status(502).json({ error: 'AI service is misconfigured. Check the server API key.' });
    }
    if (err instanceof SyntaxError) {
      console.error('Analyze error: failed to parse AI response as JSON —', err.message);
      return res.status(502).json({ error: 'AI returned an invalid response. Please try again.' });
    }

    console.error('Analyze error:', err.message);
    res.status(500).json({ error: 'Failed to analyze text' });
  }
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

const server = app.listen(PORT, () => {
  console.log(`TruthLens server running on port ${PORT} (model: ${MODEL})`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));
