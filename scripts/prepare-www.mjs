// Copies the web app (the same files GitHub Pages serves) into www/ for the Android build.
import { cpSync, mkdirSync, rmSync } from "node:fs";
const files = ["index.html", "manifest.webmanifest", "sw.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "zxing.min.js", "privacypolicy.html"];
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of files) cpSync(f, "www/" + f);
console.log("www ready:", files.length, "files");
