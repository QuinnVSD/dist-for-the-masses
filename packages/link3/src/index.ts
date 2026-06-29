// Step 3 of the build-config evolution — a frozen, self-contained snapshot.
export const n = 3;
export const title = "emitDeclarationOnly — kill the .js";
export const note = "Types only now, but still polluting src right next to the source.";
export const artifact = "src/index.d.ts (co-located)";

export function hello(): string {
  return "Hello, World";
}
