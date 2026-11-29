import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildOpenAiPackage } from "./services/build-openai.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const result = buildOpenAiPackage({ root: join(root, "plugin"), outDir: join(root, "dist"), zip: true });

console.log(`Built ${result.skillCount} skills into ${result.packageDir}`);
console.log(`Zip: ${result.zipPath}`);
