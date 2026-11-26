// Your AI Therapist's Diagnosis — make.fun entry.
// Writes one funny single-line diagnosis from an AI therapist to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Diagnosis: you treat me as therapist, search engine, and diary. Prescription: one (1) friend. Side effect: eye contact.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
