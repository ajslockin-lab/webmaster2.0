/**
 * Lightweight local client used by the demo app.
 *
 * This file intentionally keeps behavior simple so the app can run without
 * requiring a configured backend or exposing an API key in the UI. It provides
 * a `client.getGenerativeModel(...).generateContent(...)` shape which matches
 * how `src/App.tsx` currently calls the API.
 *
 * To switch to the real Google Generative AI SDK or a server-side proxy, replace
 * this implementation with one that calls your backend or the official SDK.
 */

type GenModelOptions = { model?: string } | { model: string };

const client = {
  getGenerativeModel(opts: GenModelOptions = { model: 'gemini-1.5' }) {
    const modelName = (opts as any).model || 'gemini-1.5';

    return {
      async generateContent(input: any) {
        // App.tsx calls model.generateContent(question) where question is a string.
        // Some other examples use model.generateContent({ input }) objects.
        const text =
          typeof input === 'string'
            ? input
            : (input && (input.input || input.prompt || '')) || '';

        // Instead of contacting a remote API here, we return a mock-shaped
        // response so the UI will render an immediate reply during development.
        // If you want to call the real API, check the README or replace this
        // implementation with server-side code that calls Google/your provider.

        const mockReply = `(mocked reply from ${modelName}) — I received: "${String(
          text
        )}"`;

        return {
          // the App currently expects result.response.text() in some places
          response: {
            text: () => mockReply,
          },
          // other example shapes used around the repo
          output: [
            {
              content: [
                {
                  text: mockReply,
                },
              ],
            },
          ],
        };
      },
    };
  },
};

export default client;
