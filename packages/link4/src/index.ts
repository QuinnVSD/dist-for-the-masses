// Step 4 of the build-config evolution — a frozen, self-contained snapshot.
export const n = 4;
export const title = "rootDir \".\" leaks the src segment";
export const note = "Output escapes src but lands at dist/src/index.d.ts — ugly, brittle types path.";
export const artifact = "dist/src/index.d.ts (leaked src segment)";

export function hello(): string {
  return "Hello, World!";
}
