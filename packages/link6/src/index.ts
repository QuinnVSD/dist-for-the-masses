// Step 6 of the build-config evolution — a frozen, self-contained snapshot.
export const n = 6;
export const title = "declarationMap + the boundary holds";
export const note = "Add .d.ts.map for go-to-def; dist isolates generated from authored. One-line .gitignore.";
export const artifact = "dist/index.d.ts + dist/index.d.ts.map (clean, mapped)";

export function hello(): string {
  return "Hello, World! 👋 [clean dist]";
}
