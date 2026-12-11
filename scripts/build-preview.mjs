/**
 * Builds the static preview (PREVIEW=1 next build → out/).
 *
 * A static export cannot contain server code, and the contact form's
 * /api/contact route is server code: Next refuses to export with it present.
 * So the route's folder is moved aside for the length of the build and always
 * put back afterwards, even if the build fails. In the preview the form then
 * shows its "could not be sent" message with the school's email and phone,
 * which is the honest answer for a copy with no server behind it.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const api = path.join(root, "src/app/api");
const parked = path.join(root, "src/app/_api-parked-for-preview");

if (fs.existsSync(parked)) {
  console.error(`${parked} exists from an earlier run; move it back to src/app/api first.`);
  process.exit(1);
}

let moved = false;
let status = 1;
try {
  if (fs.existsSync(api)) {
    fs.renameSync(api, parked);
    moved = true;
  }
  const result = spawnSync("npx", ["next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, PREVIEW: "1" },
  });
  status = result.status ?? 1;
} finally {
  if (moved) fs.renameSync(parked, api);
}
process.exit(status);
