// Step 5 of the build-config evolution — a frozen, self-contained snapshot.
export const n = 5;
export const title = "rootDir \"./src\" — clean 1:1";
export const note = "src/index.ts -> dist/index.d.ts. The types path is finally clean.";
export const artifact = "dist/index.d.ts (clean)";

export function hello(): string {
  return "Hello, World! 👋";
}
