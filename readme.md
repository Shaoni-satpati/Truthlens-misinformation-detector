# TruthLens

AI-powered misinformation checker. Paste a headline or claim, get a credibility score (0-100), verdict, and reasoning.

## Tech Stack
- Frontend: React 19 (Vite) + Tailwind CSS v4, with custom gradient/glow/animated-border CSS
- Backend: Node.js + Express 5
- AI: Gemini API via `@google/genai`

## Quick start (Windows)

Double-click **`run.bat`** in the project root. It will:
1. Check that Node.js is installed
2. Create `server/.env` from `server/.env.example` if missing
3. Install `server/` and `client/` dependencies if `node_modules` is missing
4. Launch the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) in separate windows
5. Open the app in your browser

Run it again any time — it skips steps that are already done.

## Manual setup

1. **Server**
   ```
   cd server
   npm install
   copy .env.example .env      # then edit .env and set GEMINI_API_KEY
   npm start
   ```
2. **Client**
   ```
   cd client
   npm install
   npm run dev
   ```

## Environment variables

`server/.env`
| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Gemini API key from https://aistudio.google.com/apikey |
| `PORT` | Backend port (default `5000`) |
| `GEMINI_MODEL` | Model id, default `gemini-flash-latest` |
| `CLIENT_ORIGIN` | Allowed CORS origin, default `http://localhost:5173` |

`client/.env`
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL, default `http://localhost:5000` |

## Troubleshooting: "Gemini API key isn't working"

Run `node server/test-ai.js` — it calls the API directly and prints the real error instead of a generic failure.

Common causes:
- **429 quota exceeded, limit: 0** — the key's Google Cloud project has zero free-tier quota for that specific model. Generate a fresh key at https://aistudio.google.com/apikey (this auto-grants free-tier quota to the underlying project), or enable billing on the linked project.
- **404 "no longer available to new users"** — some older model ids (e.g. `gemini-2.0-flash`, `gemini-2.5-flash`) have been retired for newer API keys/accounts even though they still show up in `models.list()`. Use a rolling alias like `gemini-flash-latest` instead of pinning an old dated model name — that's what this project defaults to.
- **400 / 403** — the key is invalid, deleted, or restricted (e.g. an HTTP-referrer-restricted key used from a server has no referrer header and will be rejected). Create an unrestricted server-side key.

## Features
- Paste any headline or claim
- Get a 0-100 credibility score with a color-coded animated gauge
- See AI reasoning and flagged red flags (emotional language, missing sources, etc.)
# Truthlens-misinformation-detector
