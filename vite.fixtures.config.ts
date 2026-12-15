import { defineConfig } from "vite";

// Config for `npm run fixtures` (ios/tools/gen-engine-fixtures.ts) and CI's golden-fixture gate.
//
// The generator imports only plain TypeScript: src/shared/{vector,smooth} and
// src/client/engine/{history,export} with their own imports. No JSX, no `preact`, no
// `import.meta`, no virtual or `cloudflare:` modules. So it needs neither of vite.config.ts's
// plugins. Leaving out cloudflare() means no workerd, no remote proxy session for the AI
// binding, and no Cloudflare credentials. Running the plain
// `npx vite-node ios/tools/gen-engine-fixtures.ts` still works and writes the same bytes;
// it just brings the Cloudflare plugin up for nothing.
export default defineConfig({});
