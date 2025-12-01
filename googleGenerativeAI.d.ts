/**
 * Module type shim for the simple local googleGenerativeAI client used in the
 * demo. This lets TypeScript resolve `import client from './googleGenerativeAI'`
 * when a lightweight implementation is being used during development.
 */

declare const client: any;
export default client;
