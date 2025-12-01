/*
 * This file previously contained stray example code and an embedded API key.
 * Cleaned up to avoid leaking secrets and to act as a note for local types.
 * The project uses `import.meta.env.VITE_GEMINI_API_KEY` in development for
 * a Gemini API key (if configured). Do not commit your keys to the repo.
 *
 * To integrate with the real Google generative AI SDK, the app code expects a
 * default export named `client` from `src/googleGenerativeAI.ts` with the
 * following usage pattern:
 *
 *   const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
 *   const result = await model.generateContent('What is X?');
 *   const text = result.response.text();
 */
