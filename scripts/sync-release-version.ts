import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { syncReleaseVersion } from "./services/sync-release-version.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

syncReleaseVersion({ root, version: process.argv[2] });
