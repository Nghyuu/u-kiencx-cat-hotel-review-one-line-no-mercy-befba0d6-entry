// Cat Hotel Review: One Line, No Mercy
// Entry program: writes a single one-line cat hotel review to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node stdlib only, deterministic.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths via import.meta.url, never process.cwd().
const HERE = path.dirname(fileURLToPath(import.meta.url));

// The review line: a one-star hotel review written by the cat guest.
// Housekeeping moved the chair; the cat's revenge is sitting on the manager.
const REVIEW =
  "★☆☆☆☆ Housekeeping moved my chair six inches, so the entire room is ruined — I am now sitting on the manager until further notice.";

// Writer logic: the output directory comes only from the environment.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

fs.mkdirSync(outDir, { recursive: true });

const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, REVIEW + "\n", "utf8");
try {
  fs.chmodSync(outFile, 0o644);
} catch {
  // Never fail the run over a file permission best-effort.
}

void HERE;
