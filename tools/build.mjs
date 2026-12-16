// Compiles src/ into the LevelDB pack and builds vulpera-species.zip (module folder at the zip root).
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { execSync } from "node:child_process";
import fs from "node:fs";

fs.rmSync("packs", { recursive: true, force: true });
await compilePack("src/vulpera", "packs/vulpera", { log: true });
fs.rmSync("packs/vulpera/LOCK", { force: true });

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist/vulpera-species", { recursive: true });
for ( const p of ["module.json", "scripts", "packs"] ) fs.cpSync(p, `dist/vulpera-species/${p}`, { recursive: true });
fs.rmSync("vulpera-species.zip", { force: true });
execSync("cd dist && zip -qr ../vulpera-species.zip vulpera-species");
fs.rmSync("dist", { recursive: true, force: true });
console.log("Built vulpera-species.zip");
