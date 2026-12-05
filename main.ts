import { mkdirSync, writeFileSync } from "node:fs";

// Tightened tagline: "counts" is the concrete, checkable claim, and
// correcting itself in public carries the honesty angle without hype.
const tagline =
  "Nightshift counts the real x402 agent-payments economy on-chain, and corrects itself in public.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 100) {
    throw new Error(`Tagline must be 1-100 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Tagline must not contain a newline");
  }
  if (text.trim().length === 0) {
    throw new Error("Tagline must not be only whitespace");
  }
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 15) {
    throw new Error(`Tagline must be under 15 words, got ${words.length}`);
  }
}

validate(tagline);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
