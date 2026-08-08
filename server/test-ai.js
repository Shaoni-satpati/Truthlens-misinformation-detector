require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is not set in server/.env');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  const result = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-flash-latest',
    contents: 'Say hello in 5 words.',
  });
  console.log('API key is working. Response:', result.text);
}

run().catch((err) => {
  console.error('API FAILED:', err.status ?? '', err.message);
  if (err.status === 429) {
    console.error('\n-> Quota exceeded. Your API key/project has 0 free-tier quota for this model.');
    console.error('   Fix: generate a fresh key at https://aistudio.google.com/apikey, or enable billing on the linked Cloud project.');
  } else if (err.status === 400 || err.status === 403) {
    console.error('\n-> The API key itself is invalid, restricted, or unauthorized for the Generative Language API.');
  }
  process.exit(1);
});
