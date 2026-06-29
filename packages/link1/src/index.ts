// Step 1 of the build-config evolution — a frozen, self-contained snapshot.
export const n = 1;
export const title = "The naive ideal — no build, no emit";
export const note = "Single program, types straight from src. Nothing is generated; src stays pure.";
export const artifact = "none (types served from src/index.ts)";

export function hello(): string {
  return "hello";
}
