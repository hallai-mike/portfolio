import { copyFileSync, mkdirSync } from "node:fs";
import { projects } from "../src/data/data.ts";

// GitHub Pages serves directories directly and has no SPA rewrite rule.
const routes = ["projects", "contact"];
for (const project of projects) {
  if (!project.stealth) routes.push(`projects/${project.id}`);
}
for (const route of routes) {
  mkdirSync(`build/${route}`, { recursive: true });
  copyFileSync("build/index.html", `build/${route}/index.html`);
}
