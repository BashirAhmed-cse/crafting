/** Lets the scripts import the app's TypeScript content directly in Node. */
import { registerHooks } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
registerHooks({
  resolve(spec, ctx, next) {
    if (ctx.parentURL?.includes("/node_modules/")) return next(spec, ctx);
    let s = spec;
    if (s.startsWith("@/")) s = pathToFileURL(path.join(root, s.slice(2))).href;
    if (s.startsWith(".") && ctx.parentURL) s = new URL(s, ctx.parentURL).href;
    if (s.startsWith("file:") && !/\.\w+$/.test(s)) {
      const f = fileURLToPath(s);
      s = pathToFileURL(existsSync(`${f}.ts`) ? `${f}.ts` : path.join(f, "index.ts")).href;
    }
    return s.endsWith(".json") ? { url: s, format: "module", shortCircuit: true } : next(s, ctx);
  },
  load(url, ctx, next) {
    return url.endsWith(".json") ? { format: "module", shortCircuit: true, source: `export default ${readFileSync(fileURLToPath(url), "utf8")}` } : next(url, ctx);
  },
});
